import React from 'react';

function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl md:text-5xl">
          Home
        </h1>
        <p className="mt-4 text-gray-600 max-w-md mx-auto">
          Welcome to the home page.
        </p>
      </div>
    </div>
  );
}

export default Home;
