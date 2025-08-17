import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router";
import useLogin from "../../hooks/useLogin";

const Login = () => {
  const { login, loading } = useLogin();
  const { register, handleSubmit } = useForm();
  const submitLoginHandler = async (data) => {
    await login(data);
  };

  return (
    <div className="flex flex-col items-center justify-center min-w-96 mx-auto">
      <div
        className="w-full p-6 rounded-xl shadow-md 
      bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-0"
      >
        <h1 className="text-3xl font-semibold text-center text-cyan-200">
          Login
          <span className="text-sky-500 "> ConvoFlow</span>
        </h1>

        <form onSubmit={handleSubmit(submitLoginHandler)}>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Username</span>
            </label>
            <input
              type="text"
              {...register("username")}
              placeholder="Username or Email"
              autoComplete="off"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Password</span>
            </label>
            <input
              type="password"
              {...register("password")}
              placeholder="Password"
              autoComplete="off"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <Link
            to="/signup"
            className="text-sm text-cyan-200 mt-2 inline-block pl-2"
          >
            Don't have an account?{" "}
            <span className="hover:text-sky-500 duration-200 transition">
              Sign up
            </span>
          </Link>
          <div>
            <button
              type="submit"
              className="btn btn-primary w-full mt-4 rounded-xl duration-200 transition"
              disabled={loading}
            >
              {loading ? (
                <span className="loading loading-spinner"></span>
              ) : (
                "Login"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
