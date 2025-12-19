import { useLocation, Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaHome } from "react-icons/fa";
import { IoPerson, IoCreate } from "react-icons/io5";
import { AiFillFire } from "react-icons/ai";
import { IoIosSettings } from "react-icons/io";
import { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const [login, setLogin] = useState(false);
  const [user, setUser] = useState(null);

  // -------- FIX URL FOR AVATAR --------
  const fixUrl = (url) => {
    if (!url) return "/webicon3.png";
    if (url.startsWith("http://localhost:3001"))
      return url.replace("http://localhost:3001", API_URL);
    return url;
  };

  // -------- CHECK SESSION LOGIN --------
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await fetch(`${API_URL}/`, { credentials: "include" });
        const data = await res.json();

        if (res.ok && data.user) {
          setUser(data.user);
          setLogin(true);
        } else {
          setLogin(false);
          setUser(null);
        }
      } catch (err) {
        setLogin(false);
        setUser(null);
      }
    };

    checkLogin();
  }, [location]);

  // -------- LOGOUT --------
  const handleSignout = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/signout`, {
        method: "POST",
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setLogin(false);
        setUser(null);
        navigate("/login");
      } else {
        alert("Logout failed");
      }
    } catch (err) {
      alert("Logout error");
    }
  };

  return (
    <>
      {/* ---------------- MOBILE TOP NAV ---------------- */}
      <nav
        className="navbar navbar-dark bg-dark shadow-sm d-flex d-md-none"
        style={{
          height: "3.5rem",
          width: "100%",
          position: "fixed",
          top: 0,
          left: 0,
          padding: 0,
          zIndex: 1050,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "50px",
            padding: "0 0.9rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Link to="/about" className="d-flex align-items-center">
            <img
              src="/webicon3.png"
              alt="Logo"
              style={{ height: "2.5rem", width: "2.5rem" }}
            />
            <p className="fw-bold mb-0 ms-2" style={{ color: "#fff" }}>
              ThinkDeep
            </p>
          </Link>

          <div className="dropdown">
            <button
              className="btn btn-dark dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <ul className="dropdown-menu dropdown-menu-dark">
              <li>
                <Link className="dropdown-item" to="/settings">
                  <IoIosSettings size={20} className="me-2" />
                  Settings
                </Link>
              </li>

              <li><hr className="dropdown-divider" /></li>

              <li>
                <Link className="dropdown-item" to="/signup">
                  Create an Account
                </Link>
              </li>

              <li><hr className="dropdown-divider" /></li>

              {login ? (
                <li>
                  <button className="dropdown-item text-danger" onClick={handleSignout}>
                    Log out @{user?.username}
                  </button>
                </li>
              ) : (
                <li>
                  <Link className="dropdown-item" to="/login">
                    Login
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* ---------------- MOBILE BOTTOM NAV ---------------- */}
      <div
        className="d-flex d-md-none justify-content-center align-items-center mobilenav"
        style={{
          position: "fixed",
          bottom: 0,
          width: "100%",
          height: "3.5rem",
          borderTop: "0.5px solid #424344ff",
          zIndex: 1050,
          background: "#000",
        }}
      >
        <ul className="d-flex w-100 justify-content-around mb-0 nav">
          {[
            { to: "/", icon: <FaHome size={24} />, title: "home" },
            { to: "/share-thought", icon: <IoCreate size={24} />, title: "Create" },
            { to: "/thought-of-the-day", icon: <AiFillFire size={24} />, title: "Hot" },
            { to: "/profile", icon: <IoPerson size={24} />, title: "Profile" },
          ].map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`nav-link ${
                  currentPath === item.to ? "active" : ""
                }`}
                style={{
                  width: "3.5rem",
                  height: "100%",
                  borderRadius: 12,
                  color: currentPath === item.to ? "#fff" : "#aaa",
                  backgroundColor: currentPath === item.to ? "#1DA1F2" : "transparent",
                }}
              >
                {item.icon}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* ---------------- DESKTOP SIDEBAR ---------------- */}
      <div
        className="d-none d-md-flex flex-column flex-shrink-0"
        style={{
          width: "5rem",
          minHeight: "100vh",
          position: "fixed",
          borderRight: "0.5px solid #424344ff",
          zIndex: 1050,
        }}
      >
        <ul className="nav nav-pills flex-column text-center">
          <li className="nav-item mt-2">
            <Link to="/about">
              <img src="/webicon.png" alt="logo" width="55" height="55" />
            </Link>
          </li>

          <li>
            <Link
              to="/"
              className={`nav-link py-3 ${
                currentPath === "/" || currentPath === "/home" ? "active" : ""
              }`}
            >
              <FaHome size={24} />
            </Link>
          </li>

          <li>
            <Link
              to="/share-thought"
              className={`nav-link py-3 ${
                currentPath === "/share-thought" ? "active" : ""
              }`}
            >
              <IoCreate size={24} />
            </Link>
          </li>

          <li>
            <Link
              to="/thought-of-the-day"
              className={`nav-link py-3 ${
                currentPath === "/thought-of-the-day" ? "active" : ""
              }`}
            >
              <AiFillFire size={24} />
            </Link>
          </li>

          <li>
            <Link
              to="/profile"
              className={`nav-link py-3 ${
                currentPath === "/profile" ? "active" : ""
              }`}
            >
              <IoPerson size={24} />
            </Link>
          </li>
        </ul>

        {/* Avatar Dropup */}
        <div className="dropup mt-auto">
          <button
            className="d-flex justify-content-center p-3 bg-transparent border-0"
            data-bs-toggle="dropdown"
          >
            <img
              src={fixUrl(user?.avatar)}
              alt="avatar"
              width="40"
              height="40"
              className="rounded-circle"
            />
          </button>

          <ul className="dropdown-menu shadow text-small">
            <li>
              <Link className="dropdown-item" to="/settings/edit-profile">
                <IoIosSettings size={22} className="me-2" />
                Settings
              </Link>
            </li>

            <li><hr /></li>

            <li>
              <Link className="dropdown-item" to="/signup">
                Create an Account
              </Link>
            </li>

            <li><hr /></li>

            {login ? (
              <li>
                <button className="dropdown-item text-danger" onClick={handleSignout}>
                  Log out @{user?.username}
                </button>
              </li>
            ) : (
              <li>
                <Link className="dropdown-item" to="/login">
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
