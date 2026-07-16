import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import NestedSiteShellContext from "../../context/SiteShellContext";

export default function SiteLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className={`site-shell ${isHome ? "site-shell--home" : "site-shell--inner"}`}>
      <Navbar />
      <main id="main-content" className="site-main">
        <NestedSiteShellContext.Provider value>
          <Outlet />
        </NestedSiteShellContext.Provider>
      </main>
      <Footer />
    </div>
  );
}
