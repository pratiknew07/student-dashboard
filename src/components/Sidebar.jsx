import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaUser, FaBook, FaChartBar, FaCog } from "react-icons/fa";

const Sidebar = () => {
  const menu = [
    { name: "Overview", to: "/overview", icon: <FaHome /> },
    { name: "Students", to: "/students", icon: <FaUser /> },
    { name: "Subjects", to: "/subjects", icon: <FaBook /> },
    { name: "Reports", to: "/reports", icon: <FaChartBar /> },
    { name: "Settings", to: "/settings", icon: <FaCog /> },
  ];

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">📊 Dashboard</h2>
      <nav>
        {menu.map((item) => (
          <NavLink
            to={item.to}
            key={item.name}
            className={({ isActive }) =>
              "nav-item" + (isActive ? " active" : "")
            }
          >
            <span>{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
