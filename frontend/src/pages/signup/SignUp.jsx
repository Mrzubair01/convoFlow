import React from "react";
import GenderCheckbox from "./GenderCheckbox";

const SignUp = () => {
  return (
    <div className="flex flex-col items-center justify-center min-w-96 mx-auto">
      <div
        className="w-full p-6 rounded-xl shadow-md 
      bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-0"
      >
        <h1 className="text-3xl font-semibold text-center text-cyan-200">
          Sign Up
          <span className="text-sky-500 "> ConvoFlow</span>
        </h1>

        <form>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Name</span>
            </label>
            <input
              type="text"
              placeholder="Name"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Username</span>
            </label>
            <input
              type="text"
              placeholder="Username"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Email</span>
            </label>
            <input
              type="email"
              placeholder="Email"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Password</span>
            </label>
            <input
              type="password"
              placeholder="Password"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Confirm Password</span>
            </label>
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Image Url</span>
            </label>
            <input
              type="url"
              placeholder="Image Url"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <GenderCheckbox />
          <a href="#" className="text-sm text-cyan-200  inline-block pl-2">
            Already have an account?{" "}
            <span className="hover:text-sky-500 duration-200 transition">
              Login
            </span>
          </a>
          <div>
            <button
              type="submit"
              className="btn btn-primary w-full mt-4 rounded-xl duration-200 transition"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
