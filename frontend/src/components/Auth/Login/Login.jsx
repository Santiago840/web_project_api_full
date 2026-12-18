import AuthForm from "../AuthForm/AuthForm";

function Login({ onLogin }) {
  return (
    <AuthForm
      title="Iniciar sesión"
      buttonText="Iniciar sesión"
      onSubmit={onLogin}
      linkText="¿Aún no eres miembro?"
      linkLabel="Regístrate aquí"
      linkTo="/signup"
    />
  );
}

export default Login;