import React, { useState } from "react";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrors({});
    setStatus("");

    try {
      const response = await fetch("/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          password_confirmation: passwordConfirmation,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrors(result.errors || {});
      } else {
        setStatus(result.message || "Password successfully reset!");
      }
    } catch (error) {
      console.error(error);
      setErrors({ general: "Something went wrong. Try again." });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center relative"
      style={{ background: "linear-gradient(to bottom, #f6ebda, #8a583a)" }}
    >
      {/* LOGO TOP LEFT */}
      <div className="absolute top-6 left-8">
        <img
          src="/images/2.png"
          alt="Logo"
          style={{ width: "150px" }}
          className="drop-shadow-lg"
        />
      </div>

      {/* FORM CARD */}
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md text-center">

        <h1 className="text-3xl font-bold mb-1">Create New Password</h1>
        <p className="text-gray-500 text-sm mb-8">
          Please enter your new password.
        </p>

        {status && (
          <div className="mb-2 text-sm text-green-600 font-medium">
            {status}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* EMAIL */}
          <div className="text-left mb-5">
            <InputLabel htmlFor="email" value="Email" />

            <TextInput
              id="email"
              type="email"
              value={email}
              className="mt-1 block w-full"
              onChange={(e) => setEmail(e.target.value)}
            />

            <InputError message={errors.email} className="mt-2" />
          </div>

          {/* PASSWORD */}
          <div className="text-left mb-5">
            <InputLabel htmlFor="password" value="Password" />

            <TextInput
              id="password"
              type="password"
              value={password}
              className="mt-1 block w-full"
              onChange={(e) => setPassword(e.target.value)}
            />

            <InputError message={errors.password} className="mt-2" />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="text-left mb-5">
            <InputLabel
              htmlFor="password_confirmation"
              value="Confirm Password"
            />

            <TextInput
              id="password_confirmation"
              type="password"
              value={passwordConfirmation}
              className="mt-1 block w-full"
              onChange={(e) => setPasswordConfirmation(e.target.value)}
            />

            <InputError
              message={errors.password_confirmation}
              className="mt-2"
            />
          </div>

          {/* BUTTON */}
          <PrimaryButton
            disabled={processing}
            className="w-full justify-center py-2"
            style={{
              backgroundColor: "#422912ff",
              fontSize: "15px",
              transition: "0.3s",
              cursor: processing ? "not-allowed" : "pointer",
            }}
            onMouseEnter={(e) => {
              if (!processing)
                e.currentTarget.style.backgroundColor = "#2e1e0fff";
            }}
            onMouseLeave={(e) => {
              if (!processing)
                e.currentTarget.style.backgroundColor = "#422912ff";
            }}
          >
            Change Password
          </PrimaryButton>

          <a
            href="/login"
            className="text-xs block mt-4 text-blue-700 font-medium hover:underline"
          >
            Back to Login
          </a>
        </form>
      </div>
    </div>
  );
}
