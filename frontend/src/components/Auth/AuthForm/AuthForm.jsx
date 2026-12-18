
import { useState } from "react";
import { Link } from "react-router-dom";

function AuthForm({
  title,
  buttonText,
  onSubmit,
  linkText,
  linkLabel,
  linkTo,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(email, password);
  };

  return (
    <section className="auth">
      <h2 className="auth__title">{title}</h2>

      <form className="auth__form" onSubmit={handleSubmit}>
        <input
          type="email"
          className="auth__input"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          className="auth__input"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="auth__button">
          {buttonText}
        </button>
      </form>

      <p className="auth__caption">
        {linkText}{" "}
        <Link to={linkTo} className="auth__link">
          {linkLabel}
        </Link>
      </p>
    </section>
  );
}

export default AuthForm;
