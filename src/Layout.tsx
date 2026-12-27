import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import NavigationBar from "./Components/NavigationBar";
import CursorGlow from "./Components/CursorGlow";
import Footer from "./Components/Footer";
import contactInfoData from "./jsons/contactInfo.json";

function Layout() {
  const { pathname, hash } = useLocation();

  // A new page starts at the top. Hash links (/#about) are scrolled by Home.
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-ink-800">
      <CursorGlow />
      <NavigationBar />
      <Outlet />
      <Footer contactInfo={contactInfoData.contactInfo} />
    </div>
  );
}

export default Layout;
