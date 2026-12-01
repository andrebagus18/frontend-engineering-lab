import { Outlet } from "react-router";
import Header from "../organisms/Header";
import Sidebar from "../organisms/Sidebar";

function MainLayout() {
  return (
    <>
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default MainLayout;
