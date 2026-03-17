 
import { Outlet } from "react-router-dom";
import Navbar from "./components.jsx/Navbar";
import Footer from "./components.jsx/Footer";
import Hero from "./components.jsx/Hero";
import Hero2 from "./Hero2";
import Girder from "./components.jsx/Girder";
import Button from "./components.jsx/Button";
import Button2 from "./components.jsx/Button2";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="flex gap-4">
        <Button />
      </div>
      <Button2 />
      <Outlet />
      <Footer />
    </>
  );
};

export default App;
