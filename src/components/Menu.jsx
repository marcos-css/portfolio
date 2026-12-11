import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";

const Menu = ({ navigationItems }) => {
  const [showMenu, setShowMenu] = useState(false);
  const location = useLocation();

  return (
    <>
      <label htmlFor="check" className="menu-button-toggle md:hidden">
        <input
          id="check"
          type="checkbox"
          checked={showMenu}
          onChange={() => setShowMenu(!showMenu)}
        />
        <span className="top"></span>
        <span className="middle"></span>
        <span className="bottom"></span>
      </label>

      <div
        className={`menu-wrapper  ${showMenu ? "show" : ""}`}
        onClick={() => setShowMenu(false)}
      >
        <div
          className={`menu-content ${showMenu ? "show" : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          {navigationItems.map(({ path, label }) => (
            <div
              key={path}
              className={`containerLink ${
                location.pathname === path ? "containerLinkActive" : ""
              }`}
            >
              <Link to={path} onClick={() => setShowMenu(false)} viewTransition>
                {label}
              </Link>
              <span className="activeDecoration"></span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Menu;
