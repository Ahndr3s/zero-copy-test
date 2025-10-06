import { useDispatch, useSelector } from "react-redux";
import Api from "../apirest/apirest";
import {
  clearErrorMessage,
  onChecking,
  onLogin,
  onLogout,
} from "../store/authSlice";

export const useAuthStore = () => {
  const { status, user, errorMessage } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const startLogin = async ({ email, password }) => {
    dispatch(onChecking());
    try {
      const { data } = await Api.post("/auth", { email, password });
      // localStorage.setItem('user', data.email)
      localStorage.setItem(
        "user",
        JSON.stringify({ guid: data.guid, email: data.email, name: data.name })
      );
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-init-date", new Date().getTime());
      // login(data)
      dispatch(onLogin({ name: data.name, guid: data.guid }));
      return true;
    } catch (error) {
      dispatch(onLogout("INCORRECT CREDENTIALS"));
      setTimeout(() => {
        dispatch(clearErrorMessage());
      }, 10);
      return false;
    }
  };

  // const checkAuthToken = async({name, uuid}) => {
  const checkAuthToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) return dispatch(onLogout());

    try {
      // const { data } = await Api.get("/auth/renew", { name, guid });
      const { data } = await Api.get("/auth/renew");
      // const user = { id: "ABC", email: data.email, name: data.name };
      // console.log('guardando user')
      // localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", data.token);
      localStorage.setItem("token-init-date", new Date().getTime());
      const usr = localStorage.getItem("user");

      // console.log('renovando al user: '+data.name+' uuid: '+data.uuid)
      dispatch(onLogin(JSON.parse(usr)));
    } catch (error) {
      localStorage.clear();
      dispatch(onLogout());
    }
  };

  const startLogout = () => {
    localStorage.clear();
    dispatch(onLogout());
  };

  return {
    // PROPERTIES
    errorMessage,
    status,
    user,

    // METHODS
    startLogin,
    startLogout,
    checkAuthToken,
  };
};
