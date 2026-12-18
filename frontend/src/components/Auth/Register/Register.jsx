import AuthForm from "../AuthForm/AuthForm";

function Register({ onRegister }) {
  return (
    <AuthForm
      title="Regístrate"
      buttonText="Registrarse"
      onSubmit={onRegister}
      linkText="¿Ya eres miembro?"
      linkLabel="Inicia sesión aquí"
      linkTo="/signin"
    />
  );
}

export default Register;