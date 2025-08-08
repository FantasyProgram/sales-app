import React, { useState, useEffect } from 'react';
import { Button } from 'primereact/button';

export default function ThemeSwitcher({ initialDark = false, onThemeChange }) {
  const [isDark, setIsDark] = useState(initialDark);

  const switchTheme = (dark) => {
    const link = document.getElementById('theme-css');
    if (link) {
      link.href = dark
        ? 'https://unpkg.com/primereact/resources/themes/lara-dark-indigo/theme.css'
        : 'https://unpkg.com/primereact/resources/themes/lara-light-indigo/theme.css';
    }
    if (onThemeChange) {
      onThemeChange(dark);
    }
  };

  useEffect(() => {
    switchTheme(isDark);
  }, [isDark]);

  return (
    <Button
      onClick={() => setIsDark((prev) => !prev)}
      className="p-button-rounded p-button-text"
      style={{
        padding: '0.3rem',
        backgroundColor: isDark ? '#1e293b' : '#f1f5f9',
        border: '1px solid #ccc',
        borderRadius: '20px',
        width: '60px',
        height: '32px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '3px',
          left: isDark ? '30px' : '3px',
          width: '26px',
          height: '26px',
          borderRadius: '50%',
          backgroundColor: isDark ? '#facc15' : '#1e3a8a',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'left 0.3s ease',
        }}
      >
        {isDark ? (
          // Moon
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M21 12.79A9 9 0 0 1 12.21 3a7 7 0 1 0 8.79 9.79z" />
          </svg>
        ) : (
          // Sun
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.8 1.42-1.42zM1 13h3v-2H1v2zm10-9h-2v3h2V4zm7.24 1.05l-1.42 1.42 
              1.8 1.79 1.41-1.41-1.79-1.8zM20 11v2h3v-2h-3zm-9 9h2v-3h-2v3zm7.24-2.05l1.79 1.8 
              1.41-1.41-1.8-1.79-1.4 1.4zM4.22 17.66l1.79-1.8-1.42-1.41-1.79 1.8 1.42 1.41zM12 
              8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" />
          </svg>
        )}
      </div>
    </Button>
  );
}
