import React, { useState } from 'react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateEmail = (value) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(value);
  };

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (validate()) {
      console.log('Form submitted:', { email, password });
      setSubmitted(false);
      setEmail('');
      setPassword('');
      setErrors({});
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-100 font-sans px-4 py-8 sm:px-6 md:py-12">
      <form
        className="bg-white w-full max-w-[360px] p-4 rounded-lg shadow-md sm:p-6 md:p-8 sm:rounded-xl"
        onSubmit={handleSubmit}
      >
        <h1 className="mb-4 text-2xl text-gray-800 sm:mb-6 sm:text-3xl md:text-4xl">
          Sign in
        </h1>

        <div className="mb-4 sm:mb-5">
          <label
            htmlFor="email"
            className="block mb-1.5 text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={`w-full min-h-[44px] px-3 py-2.5 text-base border rounded box-border sm:min-h-0 ${
              errors.email
                ? 'border-red-600 focus:ring-red-500'
                : 'border-gray-300 focus:ring-blue-500'
            } focus:outline-none focus:ring-2`}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <span className="mt-1 block text-xs text-red-600" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="mb-4 sm:mb-5">
          <label
            htmlFor="password"
            className="block mb-1.5 text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={`w-full min-h-[44px] px-3 py-2.5 text-base border rounded box-border sm:min-h-0 ${
              errors.password
                ? 'border-red-600 focus:ring-red-500'
                : 'border-gray-300 focus:ring-blue-500'
            } focus:outline-none focus:ring-2`}
            aria-invalid={!!errors.password}
          />
          {errors.password && (
            <span className="mt-1 block text-xs text-red-600" role="alert">
              {errors.password}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] py-3 mt-2 text-base font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer sm:min-h-0 active:bg-blue-800"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default Login;
