import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Message } from 'primereact/message';

export default function AccountRegisterForm() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.username.trim()) newErrors.username = 'Username is required';
    if (!form.email.includes('@')) newErrors.email = 'Valid email is required';
    if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      // Simulate API call here
      console.log('Registered:', form);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div className="p-4 max-w-sm mx-auto">
      <h2 className="text-xl font-semibold mb-4">Register</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <span className="p-float-label">
          <InputText id="username" name="username" value={form.username} onChange={handleChange} />
          <label htmlFor="username">Username</label>
        </span>
        {errors.username && <Message severity="error" text={errors.username} />}

        <span className="p-float-label">
          <InputText id="email" name="email" value={form.email} onChange={handleChange} />
          <label htmlFor="email">Email</label>
        </span>
        {errors.email && <Message severity="error" text={errors.email} />}

        <span className="p-float-label">
          <Password
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            toggleMask
            feedback={false}
          />
          <label htmlFor="password">Password</label>
        </span>
        {errors.password && <Message severity="error" text={errors.password} />}

        <Button type="submit" label="Register" className="mt-2" />

        {submitted && <Message severity="success" text="Registration successful!" />}
      </form>
    </div>
  );
}
