import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./authSlice";
import { userSlice } from "./usersSlice";

export default configureStore({
  reducer: {
    auth: authSlice.reducer,
    //   product: productSlice.reducer,
    user: userSlice.reducer,
    //   order: orderSlice.reducer,
    //   productOnCart: cartSlice.reducer,
    //   category: categorySlice.reducer,
    //   interactivePanels: interactivePanelSlice.reducer,
    //   sale: saleSlice.reducer,
  },
});
