import React, { useState } from 'react';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrors({});
    setStatus('');

    try {
      const response = await fetch('/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors || {});
      } else {
        setStatus(result.message || 'Password reset link sent successfully!');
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
      style={{ background: 'linear-gradient(to bottom, #f5e7d9, #cfa981)' }}
    >
      {/* Logo */}
      <div className="absolute top-6 left-8">
        <img
          src="/images/2.png"
          alt="888 Chocolates & More Logo"
          className="drop-shadow-lg"
          style={{ width: '150px' }}
        />
      </div>

      {/* Form Card */}
      <div
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center"
        style={{ marginTop: '3rem' }}
      >
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Forgot Password?
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Please enter your verified email address from your account.
        </p>

        {status && (
          <div className="mb-4 text-sm font-medium text-green-600">{status}</div>
        )}

        <form onSubmit={handleSubmit}>
          <TextInput
            id="email"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2"
            required
            isFocused={true}
          />
          <InputError message={errors.email} className="mt-2" />

          <div className="mt-4 flex flex-col items-center">
            <PrimaryButton
              disabled={processing}
              style={{
                width: '150px',
                backgroundColor: '#422912ff',
                fontSize: '15px',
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
              Reset Password
            </PrimaryButton>

            <a
              href="/login"
              className="text-sm text-blue-600 font-medium hover:underline mt-3"
            >
              Back to Login
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
