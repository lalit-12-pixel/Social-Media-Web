import "bootstrap/dist/css/bootstrap.min.css";
import "./appp.css";
import "./component/nav.css";
import "./component/post.css";
import Footer from "./component/footer.jsx";
import Sidebar from "./component/sidebar.jsx";
import { Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import OpenLoader from "./component/openloader.jsx";
import { Analytics } from "@vercel/analytics/react";
import { useFirebase } from "./context/postlist.jsx";

function App() {
  const location = useLocation();
  const firebase = useFirebase();
  const [open, setOpen] = useState(true);
  const shouldHideFooter = location.pathname.startsWith("/settings");
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (open) {
    return <OpenLoader />;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
      }}
    >
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar />

        <div
          className="main-content"
          style={{
            width: "100%",
            marginLeft: "5rem",
            padding: "0.5rem",
          }}
        >
          <Outlet />
        </div>
      </div>

      {!shouldHideFooter && (
        <div className="footer">
          <Footer />
        </div>
      )}
      <Analytics />
    </div>
  );
}

export default App;
