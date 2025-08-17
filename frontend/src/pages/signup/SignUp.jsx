import React, { useState } from "react";
import GenderCheckbox from "./GenderCheckbox";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import useSignup from "../../hooks/useSignup";

const SignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  const { signup, loading } = useSignup();
  const [gender, setGender] = useState("");
  const handleCheckboxChange = (gender) => {
    setGender(gender);
    setValue("gender", gender);
  };
  const submitHandler = async (data) => {
    await signup(data);
  };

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

        <form onSubmit={handleSubmit(submitHandler)}>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Full Name</span>
            </label>
            <input
              {...register("fullName")}
              type="text"
              placeholder="Full Name"
              autoComplete="Name"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Username</span>
            </label>
            <input
              {...register("username")}
              type="text"
              placeholder="Username"
              autoComplete="Username"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Email</span>
            </label>
            <input
              {...register("email")}
              type="email"
              placeholder="Email"
              autoComplete="Email"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Password</span>
            </label>
            <input
              {...register("password")}
              type="password"
              placeholder="Password"
              autoComplete="Password"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Confirm Password</span>
            </label>
            <input
              {...register("confirmPassword")}
              type="password"
              autoComplete="Confirm Password"
              placeholder="Confirm Password"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <div>
            <label className="label p-2">
              <span className="text-base label-text ">Image Url</span>
            </label>
            <input
              {...register("profilePic")}
              type="url"
              placeholder="Image Url"
              autoComplete="Image Url"
              className="w-full input input-bordered h-10 rounded-xl focus:outline-none"
            />
          </div>
          <GenderCheckbox
            onCheckboxChange={handleCheckboxChange}
            selectedGender={gender}
          />
          <input {...register("gender")} type="hidden" value={gender} />

          <Link
            to="/login"
            className="text-sm text-cyan-200  inline-block pl-2"
          >
            Already have an account?{" "}
            <span className="hover:text-sky-500 duration-200 transition">
              Login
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
                "Sign Up"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
