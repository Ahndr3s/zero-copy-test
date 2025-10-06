import { LoginForm } from "../components/LoginForm";
import logo from "../../../assets/logo.png";

export const Home = () => {
  return (
    <>
      <div className="login-form">
        <img className="logo-img" src={logo} alt="" />
        <>
          <LoginForm />
        </>
      </div>
    </>
  );
};
