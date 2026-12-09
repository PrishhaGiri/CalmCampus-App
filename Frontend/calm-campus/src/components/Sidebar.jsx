
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { clearSession } from "../services/auth";

// Sidebar Navigation Items

const menuItems = [
  {
    label: "Check-In",
    icon: "♡",
    path: "/checkin",
  },
  {
    label: "Explore Hobbies",
    icon: "✿",
    path: "/hobbies",
  },
 {
  label: "Kindness Ripple",
  icon: "❀",
  path: "/kindness-ripple",
},
  {
    label: "My Profile",
    icon: "♙",
    path: "/profile",
  },
];

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();

  // Exit and Clear User Session

  const handleExit = () => {
    if (
      window.confirm(
        "Are you sure you want to exit CalmCampus?"
      )
    ) {
      clearSession();

      navigate("/login", {
        replace: true,
      });
    }
  };

  return (
    <>
      {/* Mobile Menu Button */}

      <button
        type="button"
        className="cc-mobile-menu-btn"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={mobileOpen}
      >
        ☰
      </button>

      {/* Mobile Sidebar Overlay */}

      {mobileOpen && (
        <button
          type="button"
          className="cc-sidebar-overlay"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
        />
      )}

      {/* Main Sidebar */}

      <aside
        className={[
          "cc-sidebar",
          collapsed ? "cc-sidebar-collapsed" : "",
          mobileOpen ? "cc-sidebar-mobile-open" : "",
        ].join(" ")}
      >

        {/* Sidebar Header */}

        <div className="cc-sidebar-header">

          {/* CalmCampus Logo */}

          {!collapsed && (
            <button
              type="button"
              className="cc-sidebar-logo"
              onClick={() => {
                navigate("/checkin");
                setMobileOpen(false);
              }}
            >
              <Logo />
            </button>
          )}

          {/* Collapse and Expand Sidebar */}

          <button
            type="button"
            className="cc-sidebar-toggle"
            onClick={() =>
              setCollapsed((previous) => !previous)
            }
            aria-label={
              collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
            }
            aria-expanded={!collapsed}
          >
            ☰
          </button>

          {/* Close Mobile Menu */}

          <button
            type="button"
            className="cc-sidebar-mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>

        </div>

        {/* Sidebar Navigation */}

        <nav
          className="cc-sidebar-nav"
          aria-label="Main navigation"
        >

          {menuItems.map((item) =>
            item.path ? (

              /* Available Pages */

              <NavLink
                key={item.label}
                to={item.path}
                title={
                  collapsed ? item.label : undefined
                }
                aria-label={item.label}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `cc-sidebar-link ${
                    isActive ? "active" : ""
                  }`
                }
              >

                <span
                  className="cc-sidebar-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>

                {!collapsed && (
                  <span>{item.label}</span>
                )}

              </NavLink>

            ) : (

              /* Upcoming Pages */

              <div
                key={item.label}
                className="cc-sidebar-link cc-sidebar-coming"
                title={`${item.label} — Coming soon`}
                aria-label={`${item.label} — Coming soon`}
                aria-disabled="true"
              >

                <span
                  className="cc-sidebar-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </span>

                {!collapsed && (
                  <span>{item.label}</span>
                )}

              </div>

            )
          )}

        </nav>

        {/* Bottom Exit Button */}

        <div className="cc-sidebar-bottom">

          <button
            type="button"
            className="cc-sidebar-exit"
            onClick={handleExit}
            title="Exit"
            aria-label="Exit CalmCampus"
          >

            <span
              className="cc-sidebar-icon"
              aria-hidden="true"
            >
              ↗
            </span>

            {!collapsed && <span>Exit</span>}

          </button>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;

