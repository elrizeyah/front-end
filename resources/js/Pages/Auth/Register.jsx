import React, { useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function Register() {
  const [data, setData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  const handleChange = (field) => (e) => {
    setData({ ...data, [field]: e.target.value });
  };

  const getBackgroundColor = (value) => (value ? '#fff4e5ff' : '#ffffff');

  const createInputHandlers = (field) => ({
    onFocus: (e) => {
      e.target.style.borderColor = '#563d28';
      e.target.style.backgroundColor = '#fff4e5ff';
    },
    onBlur: (e) => {
      e.target.style.borderColor = '#D1D5DB';
      e.target.style.backgroundColor = getBackgroundColor(data[field]);
    },
    onMouseEnter: (e) => {
      if (document.activeElement !== e.target) {
        e.target.style.borderColor = '#563d28';
        e.target.style.backgroundColor = '#fff4e5ff';
      }
    },
    onMouseLeave: (e) => {
      if (document.activeElement !== e.target) {
        e.target.style.borderColor = '#D1D5DB';
        e.target.style.backgroundColor = getBackgroundColor(data[field]);
      }
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrors({});

    try {
      const response = await fetch('/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors || {});
      } else {
        // Success - redirect to login page
        window.location.href = '/login';
      }
    } catch (error) {
      console.error(error);
      setErrors({ general: 'Something went wrong. Please try again.' });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center relative"
      style={{ backgroundImage: 'url("/images/1.png")' }}
    >
      {/* Logo */}
      <div className="absolute top-6 left-8">
        <img
          src="/images/2.png"
          alt="888 Chocolates & More Logo"
          className="drop-shadow-lg"
          style={{ width: '200px' }}
        />
      </div>

      {/* Form Card */}
      <div
        className="bg-white bg-opacity-95 p-8 rounded-2xl shadow-lg w-full max-w-md text-center"
        style={{ marginTop: '3rem' }}
      >
        <h2 className="text-3xl font-bold mb-6 text-gray-800">SIGN UP</h2>

        {errors.general && (
          <div className="mb-4 text-red-600 text-sm">{errors.general}</div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="text-left">
            <InputLabel htmlFor="name" value="Username" />
            <TextInput
              id="name"
              name="name"
              value={data.name}
              onChange={handleChange('name')}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 transition-colors"
              {...createInputHandlers('name')}
              style={{ backgroundColor: getBackgroundColor(data.name) }}
            />
            <InputError message={errors.name} className="mt-2" />
          </div>

          {/* Email */}
          <div className="mt-4 text-left">
            <InputLabel htmlFor="email" value="Email" />
            <TextInput
              id="email"
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange('email')}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 transition-colors"
              {...createInputHandlers('email')}
              style={{ backgroundColor: getBackgroundColor(data.email) }}
            />
            <InputError message={errors.email} className="mt-2" />
          </div>

          {/* Password */}
          <div className="mt-4 text-left">
            <InputLabel htmlFor="password" value="Password" />
            <TextInput
              id="password"
              type="password"
              name="password"
              value={data.password}
              onChange={handleChange('password')}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 transition-colors"
              {...createInputHandlers('password')}
              style={{ backgroundColor: getBackgroundColor(data.password) }}
            />
            <InputError message={errors.password} className="mt-2" />
          </div>

          {/* Confirm Password */}
          <div className="mt-4 text-left">
            <InputLabel htmlFor="password_confirmation" value="Confirm Password" />
            <TextInput
              id="password_confirmation"
              type="password"
              name="password_confirmation"
              value={data.password_confirmation}
              onChange={handleChange('password_confirmation')}
              required
              className="mt-1 block w-full rounded-md border border-gray-300 transition-colors"
              {...createInputHandlers('password_confirmation')}
              style={{ backgroundColor: getBackgroundColor(data.password_confirmation) }}
            />
            <InputError message={errors.password_confirmation} className="mt-2" />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-6">
            <PrimaryButton
              disabled={processing}
              style={{
                fontSize: '15px',
                width: '120px',
                backgroundColor: '#422912ff',
                transition: 'background 0.3s',
                cursor: processing ? 'not-allowed' : 'pointer',
              }}
              onMouseEnter={(e) => {
                if (!processing) e.currentTarget.style.backgroundColor = '#2e1e0fff';
              }}
              onMouseLeave={(e) => {
                if (!processing) e.currentTarget.style.backgroundColor = '#422912ff';
              }}
            >
              SIGN UP
            </PrimaryButton>
          </div>

          {/* Sign In Link */}
          <p className="text-sm text-gray-600 mt-4">
            Already have an account?{' '}
            <a href="/login" className="text-blue-600 font-medium hover:underline">
              Log In
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
