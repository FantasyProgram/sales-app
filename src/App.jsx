import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout
import MainLayout from './components/layout/MainLayout';

// Pages
import DashboardPage from './pages/DashboardPage';
import ProductRegistrationPage from './pages/ProductRegistrationPage';
import LoginPage from './pages/LoginPage';
import AccountRegistrationPage from './pages/AccountRegistrationPage';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/account/register" element={<AccountRegistrationPage />} />

        {/* Protected/Admin routes inside MainLayout */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="product/register" element={<ProductRegistrationPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
