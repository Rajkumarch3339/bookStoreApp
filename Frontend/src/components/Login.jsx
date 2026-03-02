import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => console.log(data);
  return (
    <>
      <div className="dark:bg-slate-900">
        {/* You can open the modal using document.getElementById('ID').showModal() method */}
        <dialog id="my_modal_3" className="modal ">
          <div className="modal-box dark:bg-slate-900">
            <form onSubmit={handleSubmit(onSubmit)} method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <Link
                to="/"
                className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              >
                ✕
              </Link>
              <h3 className="font-bold text-lg dark:text-white">Login</h3>
              <div className="mt-4 space-y-4">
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
                    Login
                  </button>
                  <p className="mt-2">
                    Not registered?{" "}
                    <Link
                      to="/signup"
                      className="underline text-blue-500 cursor-pointer"
                    >
                      Signup
                    </Link>
                  </p>
                </div>
              </div>
            </form>
          </div>
        </dialog>
      </div>
    </>
  );
};

export default Login;
