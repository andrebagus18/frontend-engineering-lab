import { Outlet } from "react-router";
import Header from "../organisms/Header";

function MainLayout() {
  return (
    <>
      <Header />
      <div className="flex">
        <main>
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default MainLayout;
