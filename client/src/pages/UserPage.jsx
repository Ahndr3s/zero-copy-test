import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
import { MainForm } from "../components/MainForm";
import { useUserStore } from "../hooks/useUserStore";
import { useAuthStore } from "../hooks/useAuthStore";
import { useNavigate } from "react-router-dom";

export const UserPage = () => {
  const { activeUser, startLoadingUser } = useUserStore();
  const { startLogout } = useAuthStore();
  const navigate = useNavigate();
  const usr = JSON.parse(localStorage.getItem("user"));

  // NAVIGATES TO THE LOGIN PAGE
  const onLogout = () => {
    startLogout();
    navigate("/", {
      replace: true,
    });
    // handleShowNavbar();
  };

  useEffect(() => {
    if (usr?.guid) {
      startLoadingUser(usr.guid);
    }
  }, [usr?.guid]);

  return (
    <>
      <div className="header">
        <input
          type="button"
          value="logout"
          className="logout-btn"
          onClick={onLogout}
        />
      </div>
      <MainForm info={activeUser} />
    </>
  );
};
