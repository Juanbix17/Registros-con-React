
import { useState } from "react";

function Login({ onLogin, onRegistro }) {

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setMensaje("");

    try {
      setCargando(true);

      const respuesta = await fetch(
        "http://127.0.0.1:5000/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            correo: correo.trim().toLowerCase(),
            password: password
          })
        }
      );

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(datos.error || "Error al iniciar sesión");
      }

      // Guardar el token JWT
      localStorage.setItem("token", datos.token);

      // Guardar los datos del usuario
      localStorage.setItem("usuario", JSON.stringify(datos.usuario));

      // Ingresar a la aplicación
      onLogin(datos.usuario);

    } catch (error) {
      setMensaje(error.message || "Error al conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">

      <h2>Inicio de Sesión</h2>

      <form onSubmit={iniciarSesion}>

        <label>Correo Electrónico</label>
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />

        <label>Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {mensaje && (
          <p className="login-mensaje">{mensaje}</p>
        )}

        <button type="submit" disabled={cargando}>
          {cargando ? "Ingresando..." : "Iniciar Sesión"}
        </button>

      </form>

      <div className="login-registro">

        <p>¿Todavía no tienes una cuenta?</p>

        <button
          type="button"
          onClick={onRegistro}
        >
          Crear cuenta de aprendiz
        </button>

      </div>

    </div>
  );
}

export default Login;
