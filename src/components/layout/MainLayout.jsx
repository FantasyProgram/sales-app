import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import SidebarMenu from '../utility/SidebarMenu';
import ThemeSwitcher from '../utility/ThemeSwitcher';
import { Button } from 'primereact/button';

export default function MainLayout() {
  const [isDark, setIsDark] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Apply theme to <html> so all pages update instantly
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <div className={`flex flex-column min-h-screen ${isDark ? 'bg-gray-900 text-white' : 'bg-white text-black'}`}>
      {/* Top Bar */}
      <header className="flex justify-content-between align-items-center px-4 py-2 bg-primary text-white shadow-2">
        {/* Hamburger button for mobile */}
        <div className="flex align-items-center gap-2">
          <Button
            icon="pi pi-bars"
            className="p-button-text p-button-rounded md:hidden"
            onClick={() => setSidebarOpen(true)}
          />
          <h2 className="m-0">🛠️ Admin Panel</h2>
        </div>

        <ThemeSwitcher isDark={isDark} onThemeChange={setIsDark} />
      </header>

      {/* Sidebar for mobile (slide-in) */}
      <div
        className={`fixed top-0 left-0 h-full w-18rem bg-surface-100 shadow-3 transform transition-transform duration-300 z-50
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:block
        ${isDark ? 'bg-gray-800' : 'bg-surface-100'}`}
      >
        <div className="flex justify-end md:hidden p-2">
          <Button
            icon="pi pi-times"
            className="p-button-text p-button-rounded"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
        <SidebarMenu />
      </div>

      {/* Content Area */}
      <main className="flex-1 p-4 overflow-auto md:ml-0">
        <Outlet context={{ isDark, setIsDark }} />
      </main>
    </div>
  );
}
