import DefaultPage from "components/default-page";
import Home from "pages/Home/home";
import { BrowserRouter, Routes, Route } from "react-router";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DefaultPage />}>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<h1>404</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}