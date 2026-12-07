
import "./../App.css";
import { useState } from "react";

function RegistrarUsuario({ onVolver }) {

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const registrar = async (e) => {
    e.preventDefault();
    setMensaje("");

    // Validar nombre
    if (!nombre.trim()) {
      setMensaje("Ingrese su nombre completo.");
      return;
    }

    // Validar contraseñas
    if (password.length < 8 || password.length > 15) {
      setMensaje("La contraseña debe tener entre 8 y 15 caracteres.");
      return;
    }

    if (password !== confirmarPassword) {
      setMensaje("Las contraseñas no coinciden.");
      return;
    }

    try {
      setCargando(true);

      console.log("Intentando registrar usuario...");

      const respuesta = await fetch(
        "http://127.0.0.1:5000/api/registro-usuario",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nombre: nombre.trim(),
            correo: correo.trim().toLowerCase(),
            password: password
          })
        }
      );

      const datos = await respuesta.json();

      console.log("Respuesta de Flask:", respuesta.status, datos);

      if (!respuesta.ok) {
        throw new Error(datos.mensaje || datos.error || "No se pudo registrar el usuario.");
      }

      // Guardar el token si Flask lo devuelve
      if (datos.access_token) {
        localStorage.setItem("token", datos.access_token);
      }

      setMensaje("¡Cuenta creada correctamente!");

      setNombre("");
      setCorreo("");
      setPassword("");
      setConfirmarPassword("");

    } catch (error) {
      setMensaje(error.message || "Error al conectar con el servidor.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="registro-contenedor">

      <div className="registro-caja">

        <h2>Crear cuenta de aprendiz</h2>

        <form onSubmit={registrar}>

          <div className="registro-grupo">
            <label>Nombre completo</label>
            <input
              type="text"
              placeholder="Ingrese su nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="registro-grupo">
            <label>Correo electrónico</label>
            <input
              type="email"
              placeholder="ejemplo@correo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>

          <div className="registro-grupo">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="Mínimo 8 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <div className="registro-grupo">
            <label>Confirmar contraseña</label>
            <input
              type="password"
              placeholder="Repita su contraseña"
              value={confirmarPassword}
              onChange={(e) => setConfirmarPassword(e.target.value)}
              required
            />
          </div>

          {mensaje && (
            <p className="registro-mensaje">
              {mensaje}
            </p>
          )}

          <button
            type="submit"
            className="registro-boton"
            disabled={cargando}
          >
            {cargando ? "Registrando..." : "Crear cuenta"}
          </button>

        </form>

        <button
          type="button"
          className="registro-volver"
          onClick={onVolver}
        >
          Volver a iniciar sesión
        </button>

      </div>

    </div>
  );
}

export default RegistrarUsuario;
