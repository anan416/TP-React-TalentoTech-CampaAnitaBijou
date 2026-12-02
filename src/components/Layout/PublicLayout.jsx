import { Outlet } from "react-router-dom";
import { Header } from "../Header/Header";

export const PublicLayout = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
};