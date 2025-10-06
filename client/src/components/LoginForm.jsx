import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "../hooks/useForm";
import { useAuthStore } from "../hooks/useAuthStore";
import Swal from "sweetalert2";

// LOGIN FORM FIELDS DEFINITION
const loginFormFields = {
  loginEmail: "",
  loginPassword: "",
};

export const LoginForm = () => {
  const navigate = useNavigate();
  const { startLogin, errorMessage } = useAuthStore();

  // GETS LOGIN FORM FIELDS VALUES
  const {
    loginEmail,
    loginPassword,
    onInputChange: onLoginInputChange,
  } = useForm(loginFormFields);

  // TRIGGERS LOGIN REQUEST AND NAVIGATES TO HOME PAGE
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const success = await startLogin({
      email: loginEmail,
      password: loginPassword,
    });
    if (success)
      navigate("/userPage", {
        replace: true,
      });
  };

  useEffect(() => {
    if (errorMessage !== undefined) {
      Swal.fire("Error al autenticar", errorMessage, "error");
    }
  }, [errorMessage]);

  return (
    <form className="simple-form" onSubmit={handleLoginSubmit}>
      <input
        type="email"
        name="loginEmail"
        placeholder="correo"
        value={loginEmail}
        onChange={onLoginInputChange}
      />
      <input
        type="password"
        name="loginPassword"
        placeholder="password"
        value={loginPassword}
        onChange={onLoginInputChange}
      />

      <input className="serv-btn" type="submit" value="Enviar" />
    </form>
  );
};
