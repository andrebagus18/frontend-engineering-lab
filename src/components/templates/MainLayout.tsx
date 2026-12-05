import { Outlet } from "react-router";
import Header from "../organisms/Header";
import Sidebar from "../organisms/Sidebar";
import RightSidebar from "../organisms/RightSidebar";

function MainLayout() {
  const introductionSections = [
    { id: "about-project", title: "About the Project" },
    { id: "learning-objectives", title: "Learning Objectives" },
    { id: "interactive-features", title: "Interactive Features" },
    { id: "getting-started", title: "Getting Started" },
  ];

  const introductionConcepts = [
    "React",
    "TypeScript",
    "Components",
    "Routing",
    "State Management",
  ];
  return (
    <>
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
        <RightSidebar
          sections={introductionSections}
          concepts={introductionConcepts}
        />
      </div>
    </>
  );
}

export default MainLayout;
