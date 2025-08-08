import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "primereact/sidebar";
import { Button } from "primereact/button";

export default function SidebarMenu() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  const items = [
    { label: "Home", icon: "pi pi-home", path: "/" },
    { label: "Dashboard", icon: "pi pi-chart-line", path: "/dashboard" },
    { label: "Register Product", icon: "pi pi-plus", path: "product/register" },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setVisible(false);
  };

  return (
    <>
      {/* Mobile-friendly toggle button */}
      <Button
        icon="pi pi-bars"
        className="p-button-rounded p-button-text p-button-lg"
        onClick={() => setVisible(true)}
        style={{
          position: "fixed",
          top: "1rem",
          left: "1rem",
          zIndex: 1100,
        }}
      />

      {/* Responsive Sidebar */}
      <Sidebar
        visible={visible}
        onHide={() => setVisible(false)}
        showCloseIcon
        position="left"
        style={{
          width: window.innerWidth < 768 ? "100%" : "260px", // Full screen on mobile
        }}
      >
        <h3 className="mb-4">Menu</h3>
        <ul className="list-none p-0 m-0">
          {items.map((item, i) => (
            <li
              key={i}
              className="flex align-items-center gap-3 p-3 hover:surface-hover cursor-pointer border-round"
              style={{
                fontSize: "1.2rem", // Bigger tap targets for mobile
              }}
              onClick={() => handleNavigate(item.path)}
            >
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </Sidebar>
    </>
  );
}
