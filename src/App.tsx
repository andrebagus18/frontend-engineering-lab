import { BrowserRouter, Route, Routes } from "react-router";
import MainLayout from "./components/templates/MainLayout";
import HomePage from "./components/pages/HomePage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
