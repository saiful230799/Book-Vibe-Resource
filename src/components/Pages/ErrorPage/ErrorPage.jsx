import React from "react";
import { Link } from "react-router";


const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-md text-center p-8">
    
        <h1 className="text-7xl font-bold text-black">404</h1>
        <h2 className="text-2xl font-semibold mt-4">
          Page not found
        </h2>
        <p className="text-base-content/70 mt-2">
          Oops! The page you are looking for doesn't exit or has been moved.Please check the URL or go back to the homepage.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn btn-primary">
            Go Home
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ErrorPage;