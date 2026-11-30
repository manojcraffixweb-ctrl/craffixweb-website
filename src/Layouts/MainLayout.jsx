import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import BackgroundEffects from "../components/common/BackgroundEffects/BackgroundEffects";
import Footer from "../components/Footer/Footer";

function MainLayout() {
  return (
    <>
      <BackgroundEffects />
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;