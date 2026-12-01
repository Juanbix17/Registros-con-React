
function Login({ onLogin }) {
  return (
    <div className="login-container">
      <h2>Inicio de Sesión</h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onLogin();
        }}
      >
        <label>Correo Electrónico</label>
        <input type="email" required />

        <label>Contraseña</label>
        <input type="password" required />

        <button type="submit">
          Iniciar Sesión
        </button>
      </form>
    </div>
  );
}

export default Login;
