import React from "react";
import Cards from "./Cards";
import list from "../assets/list.json";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Course = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div className=" items-center justify-center text-center">
          <h1 className="text-2xl md:text-4xl pt-28">
            We're delighted to have you{" "}
            <span className="text-pink-500">Here! :)</span>
          </h1>
          <p className="mt-12">
            Discover a curated collection of premium paid books across fiction,
            non-fiction, self-help, business, and more. Each title is carefully
            selected to deliver quality content, expert insights, and an
            exceptional reading experience. Invest in knowledge, imagination,
            and stories that truly matter. High-quality content, instant access,
            and stories worth every page. Because the best books are worth
            paying for.
          </p>
          <Link to="/">
            <button className="mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300 cursor-pointer">
              Back
            </button>
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4">
          {list.map((item) => (
            <Cards key={item.id} itemDetails={item} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Course;
