import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "../Home";
import { UserPage } from "../UserPage";

export const PublicPages = () => {
  return (
    <>
      <Routes>
        <Route path="home" element={<Home />} />
        <Route path="/" element={<Navigate to={"home"} />} />
        <Route path="userPage" element={<UserPage />} />
      </Routes>
    </>
  );
};
