import React from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import Login from "./Login";
import axios from "axios";
import toast from "react-hot-toast";

const Signup = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    //console.log(data);
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
    };
    await axios
      .post("http://localhost:4001/user/signup", userInfo)
      .then((res) => {
        //console.log(res);
        if (res.data) {
          //alert("Signup Successful");
          toast.success("Signup Successful!");
          navigate(from, { replace: true });
        }
        localStorage.setItem("Users", JSON.stringify(res.data.user));
      })
      .catch((err) => {
        if (err.response) {
          console.log(err);
          //alert("Error: " + err.response.data.message);
          toast.error("Error: " + err.response.data.message);
        }
      });
  };
  return (
    <>
      <div className="flex h-screen items-center justify-center ">
        <div className="w-95 shadow-2xl p-5 rounded-2xl dark:shadow-gray-500">
          <div className="">
            <form onSubmit={handleSubmit(onSubmit)} method="dialog">
              <Link
                to="/"
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                onClick={() => document.getElementById("my_modal_3").close()}
              >
                ✕
              </Link>

              <h3 className="font-bold text-lg">Signup</h3>
              <div className="mt-4 space-y-4">
                <div className="flex flex-col space-y-2">
                  <label className="label">Name</label>
                  <input
                    type="text"
                    className="input outline-none dark:bg-slate-900 dark:border-gray-500"
                    placeholder="Name"
                    {...register("fullname", { required: true })}
                  />
                  {errors.fullname && (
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
                    placeholder="Email"
                    {...register("email", { required: true })}
                  />
                  {errors.email && (
                    <span className="text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input outline-none dark:bg-slate-900 dark:border-gray-500"
                    placeholder="Password"
                    {...register("password", { required: true })}
                  />
                  {errors.password && (
                    <span className="text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>
                <div className="flex flex-row justify-between items-center ">
                  <button className="btn btn-neutral mt-4 bg-pink-500 border-0 hover:bg-pink-700 duration-200">
                    Signup
                  </button>
                  <p className="mt-2">
                    Already have account?{" "}
                    <button
                      className="underline text-blue-500 cursor-pointer"
                      onClick={() =>
                        document.getElementById("my_modal_3").showModal()
                      }
                    >
                      Login
                    </button>
                  </p>
                </div>
              </div>
            </form>
            <Login />
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
