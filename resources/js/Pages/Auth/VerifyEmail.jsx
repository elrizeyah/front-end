import { useState } from 'react';
import PrimaryButton from '@/Components/PrimaryButton';
import GuestLayout from '@/Layouts/GuestLayout';

export default function VerifyEmail({ status, onResend, onLogout }) {
  const [processing, setProcessing] = useState(false);
  const [linkSent, setLinkSent] = useState(status === 'verification-link-sent');

  const submit = (e) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate sending verification email
    setTimeout(() => {
      console.log('Verification email sent');
      setProcessing(false);
      setLinkSent(true);
      if (onResend) onResend();
    }, 1000);
  };

  return (
    <GuestLayout>
      <div className="mb-4 text-sm text-gray-600">
        Thanks for signing up! Before getting started, could you verify your
        email address by clicking on the link we just emailed to you? If you
        didn't receive the email, we will gladly send you another.
      </div>

      {linkSent && (
        <div className="mb-4 text-sm font-medium text-green-600">
          A new verification link has been sent to the email address you provided
          during registration.
        </div>
      )}

      <form onSubmit={submit}>
        <div className="mt-4 flex items-center justify-between">
          <PrimaryButton disabled={processing}>
            {processing ? 'Sending...' : 'Resend Verification Email'}
          </PrimaryButton>

          <button
            type="button"
            onClick={onLogout}
            className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Log Out
          </button>
        </div>
      </form>
    </GuestLayout>
  );
}
