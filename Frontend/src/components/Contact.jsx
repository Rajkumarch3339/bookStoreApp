import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <>
      <Navbar />
      <div className="h-screen flex items-center justify-center container">
        <div className="w-95 p-5">
          <div className="">
            <form onSubmit={handleSubmit(onSubmit)}>
              <h3 className="font-bold text-3xl">Contact Us</h3>
              <div className="mt-4 space-y-4">
                <div className="flex flex-col space-y-2">
                  <label className="label">Name</label>
                  <input
                    type="text"
                    className="input outline-none dark:bg-slate-900 dark:border-gray-500"
                    placeholder="Enter your name"
                    {...register("name", { required: true })}
                  />
                  {errors.name && (
                    <span className="text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="label">Email</label>
                  <input
                    type="email"
                    className="input outline-none dark:bg-slate-900 dark:border-gray-500"
                    placeholder="Email address"
                    {...register("email", { required: true })}
                  />
                  {errors.email && (
                    <span className="text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="label">Message</label>
                  <textarea
                    className="textarea input outline-none dark:bg-slate-900 dark:border-gray-500"
                    placeholder="Type your message"
                    {...register("message", { required: true })}
                  ></textarea>
                  {errors.message && (
                    <span className="text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>
                <div className="flex flex-row justify-between items-center ">
                  <button className="btn btn-neutral mt-4 bg-blue-500 border-0 hover:bg-blue-700 duration-200">
                    Submit
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
