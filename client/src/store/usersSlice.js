import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "user",
  initialState: {
    isLoadingUsers: true,
    users: [],
    activeUser: {},
    createUser: false,
    deleteUser: false,
  },
  reducers: {
    onSetActiveUser: (state, { payload }) => {
      state.activeUser = payload || {};
    },
    toggleCreateUserMode: (state) => {
      // console.log("Previous createBanner:", state.createBanner); // Debug
      state.createUser = !state.createUser;
      // console.log("Updated createBanner:", state.createBanner);
    },
    toggleDeletingUserMode: (state) => {
      // console.log("Previous DeletingBannerMode:", state.deleteBanner); // Debug
      state.deleteUser = !state.deleteUser;
      // console.log("Updated DeletingBannerMode:", state.deleteBanner);
    },
    onAddNewUser: (state, { payload }) => {
      state.users.push(payload);
      state.activeUser = {};
    },
    onUpdateUser: (state, { payload }) => {
      state.users = state.users.map((user) => {
        if (user.id === payload.id) {
          return payload;
        }
        return user;
      });
    },
    onDeleteUser: (state) => {
      if (state.activeUser) {
        state.users = state.users.filter(
          (user) => user.id !== state.activeUser.id
        );
        // console.log(state.banners[0])
        state.activeUser = {};
      }
    },
    onLoadUsers: (state, { payload = [] }) => {
      state.isLoadingUsers = false;
      payload.forEach((user) => {
        const exists = state.users.some((dbUser) => dbUser.id === user.id);
        if (!exists) {
          state.users.push(user);
        }
      });
    },
    onLogoutUsers: (state) => {
      (state.isLoadingUsers = true),
        (state.users = []),
        (state.activeUser = {});
    },
  },
});

export const {
  onSetActiveUser,
  onAddNewUser,
  onUpdateUser,
  onDeleteUser,
  onLoadUsers,
  onLogoutUsers,
  toggleCreateUserMode,
  toggleDeletingUserMode,
} = userSlice.actions;
