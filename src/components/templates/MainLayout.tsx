import { Outlet } from "react-router";
import Header from "../organisms/Header";
import Sidebar from "../organisms/Sidebar";
import RightSidebar from "../organisms/RightSidebar";
import { navigationItems } from "../data/Navigation";
import { useLocation } from "react-router";

function MainLayout() {
  const { pathname } = useLocation();
  const currentPage = navigationItems.find((item) => item.path === pathname);
  return (
    <>
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1">
          <Outlet />
        </main>
        <RightSidebar
          sections={currentPage?.sections ?? []}
          concepts={currentPage?.concepts ?? []}
        />
      </div>
    </>
  );
}

export default MainLayout;
