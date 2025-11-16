import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../Context/ThemeContext";

const Nav = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <nav
      className={`main-header navbar navbar-expand ${
        theme === "dark" ? "navbar-dark bg-dark" : "navbar-white navbar-light"
      }`}>
      {/* Left navbar links */}
      <ul className="navbar-nav">
        <li className="nav-item">
          <a
            className="nav-link"
            data-widget="pushmenu"
            href="#!"
            role="button">
            <i className="fas fa-bars"></i>
          </a>
        </li>

        <li className="nav-item d-none d-sm-inline-block">
          <Link to="/" className="nav-link">
            Home
          </Link>
        </li>
      </ul>
      <ul className="navbar-nav ml-auto">
        <li className="nav-item d-flex align-items-center mr-3">
          <button
            onClick={toggleTheme}
            className="btn btn-sm btn-outline-secondary"
            style={{
              borderRadius: "20px",
              padding: "5px 15px",
              background: theme === "dark" ? "#333" : "#fff",
              color: theme === "dark" ? "#fff" : "#000",
            }}>
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </li>

        {/* Notification Menu */}
        <li className="nav-item dropdown">
          <a
            className="nav-link"
            href="#!"
            role="button"
            data-toggle="dropdown"
            aria-expanded="false">
            <i className="far fa-bell"></i>
            <span className="badge badge-warning navbar-badge">15</span>
          </a>

          <div className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
            <span className="dropdown-item dropdown-header">
              15 Notifications
            </span>

            <div className="dropdown-divider"></div>

            <a href="#!" className="dropdown-item">
              <i className="fas fa-envelope mr-2"></i> 4 new messages
              <span className="float-right text-muted text-sm">3 mins</span>
            </a>

            <div className="dropdown-divider"></div>

            <a href="#!" className="dropdown-item">
              <i className="fas fa-users mr-2"></i> 8 friend requests
              <span className="float-right text-muted text-sm">12 hours</span>
            </a>

            <div className="dropdown-divider"></div>

            <a href="#!" className="dropdown-item">
              <i className="fas fa-file mr-2"></i> 3 new reports
              <span className="float-right text-muted text-sm">2 days</span>
            </a>

            <div className="dropdown-divider"></div>

            <a href="#!" className="dropdown-item dropdown-footer">
              See All Notifications
            </a>
          </div>
        </li>

        {/* User Dropdown */}
        <li className="nav-item dropdown user-menu">
          <a
            href="#!"
            className="nav-link dropdown-toggle"
            data-toggle="dropdown"
            role="button">
            <img
              src="dist/img/user2-160x160.jpg"
              className="user-image img-circle elevation-2"
              alt="User"
            />
            <span className="d-none d-md-inline">John Doe</span>
          </a>

          <ul className="dropdown-menu dropdown-menu-lg dropdown-menu-right">
            {/* USER HEADER */}
            <li className="user-header bg-primary">
              <img
                src="dist/img/user2-160x160.jpg"
                className="img-circle elevation-2"
                alt="User"
              />
              <p>John Doe</p>
            </li>

            {/* USER BODY */}
            <li className="user-body">
              <div className="row">
                <div className="col-4 text-center">
                  <a href="#!">Followers</a>
                </div>
                <div className="col-4 text-center">
                  <a href="#!">Sales</a>
                </div>
                <div className="col-4 text-center">
                  <a href="#!">Friends</a>
                </div>
              </div>
            </li>

            {/* USER FOOTER */}
            <li className="user-footer">
              <Link to="/profile" className="btn btn-default btn-flat">
                Profile
              </Link>
              <Link
                to="/logout"
                className="btn btn-default btn-flat float-right">
                Sign out
              </Link>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  );
};

export default Nav;
