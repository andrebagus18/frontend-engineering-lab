import { BrowserRouter, Route, Routes } from "react-router";
import MainLayout from "./components/templates/MainLayout";
import HomePage from "./components/pages/HomePage";
import IntroductionPage from "./components/pages/IntroductingPage";
import ProjectOverviewPage from "./components/pages/ProjectOverviewPage";
import ProductCatalog from "./components/pages/ShoppingCartPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/introduction" element={<IntroductionPage />} />
            <Route path="/project-overview" element={<ProjectOverviewPage />} />
            <Route path="/shopping-cart" element={<ProductCatalog />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
