import { Outlet } from "react-router";
import Header from "../organisms/Header";
import Sidebar from "../organisms/Sidebar";
import RightSidebar from "../organisms/RightSidebar";
import { navigationItems } from "../data/Navigation";
import { useLocation } from "react-router";
import { useState } from "react";
import { contentCodeExample } from "../data/ContentCodeExample";

function MainLayout() {
  const [tabActive, setTabActive] = useState("overview");
  const { pathname } = useLocation();
  const currentPage = navigationItems.find((item) => item.path === pathname);
  const contentCode = contentCodeExample.find((item) => item.path === pathname);
  return (
    <>
      <div className="bg-slate-950">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1">
            <Outlet
              context={{
                tabActive,
                setTabActive,
                sections: currentPage?.sections ?? [],
                sectionCode: contentCode?.sectionCode ?? [],
              }}
            />
          </main>
          <RightSidebar
            sections={currentPage?.sections ?? []}
            concepts={currentPage?.concepts ?? []}
            tabActive={tabActive}
            setTabActive={setTabActive}
          />
        </div>
      </div>
    </>
  );
}

export default MainLayout;
