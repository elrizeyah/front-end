import { useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';

export default function ConfirmPassword({ onConfirm }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const submit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!password) {
      setError('Password is required');
      return;
    }

    setProcessing(true);
    setError('');

    // Simulate password confirmation API call
    setTimeout(() => {
      console.log('Password confirmed:', password);
      setProcessing(false);
      setPassword('');
      if (onConfirm) onConfirm(password);
    }, 1000);
  };

  return (
    <GuestLayout>
      <div className="mb-4 text-sm text-gray-600">
        This is a secure area of the application. Please confirm your password before continuing.
      </div>

      <form onSubmit={submit}>
        <div className="mt-4">
          <InputLabel htmlFor="password" value="Password" />

          <TextInput
            id="password"
            type="password"
            name="password"
            value={password}
            className="mt-1 block w-full"
            isFocused={true}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />

          {error && <InputError message={error} className="mt-2" />}
        </div>

        <div className="mt-4 flex items-center justify-end">
          <PrimaryButton className="ms-4" disabled={processing}>
            {processing ? 'Confirming...' : 'Confirm'}
          </PrimaryButton>
        </div>
      </form>
    </GuestLayout>
  );
}
