import React from "react";
import bannerFront from "../assets/Banner_front.png";

const Banner = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row mb-4 md:mb-0">
        <div className="w-full md:w-1/2 mt-12 md:mt-32 order-2 md:order-1">
          <div className="space-y-12">
            <h1 className="text-4xl font-bold">
              Hello, welcomes here to learn something
              <span className="text-pink-500"> new everyday!!!</span>
            </h1>
            <p className="text-xl">
              Discover stories that stay with you. From timeless classics and
              bestselling novels to hidden gems and fresh voices, our bookstore
              is a haven for curious minds and passionate readers.
            </p>
            <label className="input validator w-full mb-0 dark:bg-slate-900 dark:text-white dark:border-white">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </g>
              </svg>
              <input type="email" placeholder="Email" required />
            </label>
            <div className="validator-hint hidden">
              Enter valid email address
            </div>
          </div>
          <button className="btn btn-secondary mt-6">Get Started</button>
        </div>
        <div className="w-full md:w-1/2 order-1 flex justify-center items-center">
          <img
            src={bannerFront}
            className="w-110 h-110 mt-5 md:w-140 md:h-120"
            alt="Banner"
          />
        </div>
      </div>
    </>
  );
};

export default Banner;
