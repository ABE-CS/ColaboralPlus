import os
from flask import Flask, jsonify, render_template, request, redirect
import mysql.connector
from dotenv import load_dotenv
from werkzeug.security import generate_password_hash

load_dotenv()

app = Flask(__name__, static_url_path="")


def get_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        port=int(os.getenv("DB_PORT", "3306")),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME")
    )


@app.route("/")
@app.route("/")
def home():
    return render_template("index.html")


@app.route("/calculadora.html")
def calculator():
    return render_template("calculadora.html")


@app.route("/ayuda.html")
def help_page():
    return render_template("ayuda.html")


@app.route("/legislacion.html")
def legislation():
    return render_template("legislacion.html")


@app.route("/objetivo.html")
def objective():
    return render_template("objetivo.html")


@app.route("/prestaciones.html")
def benefits():
    return render_template("prestaciones.html")

@app.route("/test-db")
def test_database():
    connection = None

    try:
        connection = get_connection()
        return jsonify(
            status="success",
            message="Conexión exitosa con colaboral_plus"
        )
    except mysql.connector.Error as error:
        return jsonify(
            status="error",
            message=str(error)
        ), 500
    finally:
        if connection and connection.is_connected():
            connection.close()


@app.route("/api/usuarios")
def get_users():
    connection = None
    cursor = None

    try:
        connection = get_connection()
        cursor = connection.cursor(dictionary=True)

        cursor.execute("""
            SELECT id_usuario, nombres, apellidos, correo,
                   rol, estado, fecha_registro
            FROM usuarios
        """)

        users = cursor.fetchall()
        return jsonify(users)

    except mysql.connector.Error as error:
        return jsonify(
            status="error",
            message=str(error)
        ), 500

    finally:
        if cursor:
            cursor.close()

        if connection and connection.is_connected():
            connection.close()

@app.route("/registro", methods=["GET", "POST"])
def registro():
    if request.method == "GET":
        return render_template("registro.html")

    conexion = None
    cursor = None

    try:
        nombres = request.form["nombres"]
        apellidos = request.form["apellidos"]
        tipo_documento = request.form["tipo_documento"]
        numero_documento = request.form["numero_documento"]
        correo = request.form["correo"]
        contrasena = request.form["contrasena"]

        contrasena_hash = generate_password_hash(contrasena)

        conexion = get_connection()
        cursor = conexion.cursor()

        consulta = """
            INSERT INTO usuarios
            (
                nombres,
                apellidos,
                tipo_documento,
                numero_documento,
                correo,
                contrasena_hash
            )
            VALUES (%s, %s, %s, %s, %s, %s)
        """

        valores = (
            nombres,
            apellidos,
            tipo_documento,
            numero_documento,
            correo,
            contrasena_hash
        )

        cursor.execute(consulta, valores)
        conexion.commit()

        return redirect("/calculadora.html")

    except mysql.connector.IntegrityError:
        return "El documento o el correo ya están registrados.", 400

    except mysql.connector.Error as error:
        return f"Error al guardar el usuario: {error}", 500

    finally:
        if cursor is not None:
            cursor.close()

        if conexion is not None and conexion.is_connected():
            conexion.close()

@app.route("/index.html")
def abrir_index():
    return redirect("/")

if __name__ == "__main__":
    app.run(debug=True)