import { useState } from 'react';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';

export default function UpdateProfileInformation({
  mustVerifyEmail,
  status,
  userData,
  className = '',
}) {
  // userData: pass { name, email, email_verified_at }
  const [data, setData] = useState({
    name: userData?.name || '',
    email: userData?.email || '',
  });

  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [recentlySuccessful, setRecentlySuccessful] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();

    // Simple validation
    const newErrors = {};
    if (!data.name) newErrors.name = 'Name is required';
    if (!data.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(data.email)) newErrors.email = 'Invalid email';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setProcessing(true);

    // Simulate API call
    setTimeout(() => {
      console.log('Profile updated', data);
      setProcessing(false);
      setErrors({});
      setRecentlySuccessful(true);
      setTimeout(() => setRecentlySuccessful(false), 2000);
    }, 1000);
  };

  const resendVerification = () => {
    // Simulate sending email
    setEmailSent(true);
    setTimeout(() => setEmailSent(false), 3000);
    console.log('Verification email sent');
  };

  return (
    <section className={className}>
      <header>
        <h2 className="text-2xl font-bold text-[#4b2e17] mb-4">Profile Information</h2>
        <p className="mt-1 text-sm text-gray-600">
          Update your account's profile information and email address.
        </p>
      </header>

      <form onSubmit={submit} className="mt-6 space-y-6">
        <div>
          <InputLabel htmlFor="name" value="Name" />
          <TextInput
            id="name"
            className="mt-1 block w-full"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            required
            isFocused
            autoComplete="name"
          />
          {errors.name && <InputError message={errors.name} className="mt-2" />}
        </div>

        <div>
          <InputLabel htmlFor="email" value="Email" />
          <TextInput
            id="email"
            type="email"
            className="mt-1 block w-full"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            required
            autoComplete="username"
          />
          {errors.email && <InputError message={errors.email} className="mt-2" />}
        </div>

        {mustVerifyEmail && userData?.email_verified_at === null && (
          <div>
            <p className="mt-2 text-sm text-gray-800">
              Your email address is unverified.
              <button
                type="button"
                onClick={resendVerification}
                className="ml-1 rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Click here to re-send the verification email.
              </button>
            </p>

            {emailSent && (
              <div className="mt-2 text-sm font-medium text-green-600">
                A new verification link has been sent to your email address.
              </div>
            )}
          </div>
        )}

        <div className="w-full flex flex-col items-center mt-6 space-y-2">
          <PrimaryButton
            disabled={processing}
            className="bg-gradient-to-b from-green-500 to-green-700 text-white font-semibold px-6 py-2 rounded-md shadow-md hover:from-green-600 hover:to-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Save Changes
          </PrimaryButton>

          <Transition
            show={recentlySuccessful}
            enter="transition ease-in-out"
            enterFrom="opacity-0"
            leave="transition ease-in-out"
            leaveTo="opacity-0"
          >
            <p className="text-sm text-gray-600 text-center">Saved.</p>
          </Transition>
        </div>
      </form>
    </section>
  );
}
