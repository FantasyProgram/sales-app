import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    // 🔐 Add real auth logic here
    if (username && password) {
      console.log('Logging in:', username);
      navigate('/'); // Redirect to dashboard or home
    }
  };

  return (
    <div className="flex justify-content-center align-items-center min-h-screen bg-gray-100 p-4">
      <Card title="Login" className="w-full md:w-25rem shadow-4">
        <div className="p-fluid">
          <div className="field">
            <label htmlFor="username">Username</label>
            <InputText id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>

          <div className="field">
            <label htmlFor="password">Password</label>
            <Password id="password" value={password} onChange={(e) => setPassword(e.target.value)} toggleMask />
          </div>

          <Button label="Login" icon="pi pi-sign-in" className="mt-3" onClick={handleLogin} />

          <div className="mt-3 text-center">
            <span>Don't have an account? </span>
            <Link to="/account/register">Register here</Link>
          </div>
        </div>
      </Card>
    </div>
  );
}
