import { useDispatch, useSelector } from "react-redux";
import {
  onLoadUsers,
  onAddNewUser,
  onUpdateUser,
  onDeleteUser,
  onSetActiveUser,
} from "../store/usersSlice";
import Api from "../apirest/apirest";
import Swal from "sweetalert2";

export const useUserStore = () => {
  const { users, activeUser } = useSelector((state) => state.user);
  const authState = useSelector((state) => state.auth);
  let user = authState?.user;

  if (!user) {
    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        user = JSON.parse(storedUser);
      }
    } catch (error) {
      console.error("Error parsing user from localStorage", error);
    }
  }
  const dispatch = useDispatch();

  const setActiveUser = (usr) => {
    dispatch(onSetActiveUser(usr));
  };

  const startSavingUser = async (usr) => {
    try {
      if (!usr?.guid) {
        throw new Error("No user information available");
      }

      if (usr.guid) {
        await Api.put(`/users/${usr.guid}`, { ...usr });
        dispatch(onUpdateUser(usr));
        return;
      }
      const { data } = await Api.post(`/user/`, { ...usr });
      dispatch(onAddNewUser({ ...usr, id: data.usr.id, user }));
    } catch (error) {
      console.log("Error at saving User ", error);
      Swal.fire("Error", error.response?.data?.msg, "error");
    }
  };

  const startDeletingUser = async () => {
    try {
      if (!user?.guid) {
        throw new Error("No user information available");
      }
      await Api.delete(`/users/${activeUser.id}?user=${user.guid}`);
      dispatch(onDeleteUser());
    } catch (error) {
      console.log(error);
      Swal.fire("Error at deleting ", error.response.data.msg, "error");
    }
  };

  const startLoadingUsers = async () => {
    try {
      const { data } = await Api.get(`/users/`);
      dispatch(onLoadUsers(data));
      console.log(data);
    } catch (error) {
      console.log("Error loading users");
      console.log(error);
    }
  };

  const startLoadingUser = async (usr) => {
    try {
      const { data } = await Api.get(`/users/${usr}`);
      dispatch(onSetActiveUser(data));
      // console.log(data);
    } catch (error) {
      console.log("Error loading users");
      console.log(error);
    }
  };

  return {
    // PROPERTIES
    activeUser,
    users,
    hasUserSelected: !!activeUser,

    // METHODS
    setActiveUser,
    startLoadingUsers,
    startLoadingUser,
    startSavingUser,
    startDeletingUser,
  };
};
