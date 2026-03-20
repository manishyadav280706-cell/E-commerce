import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { setToggle } from "../features/toggleSlice";

export default function RegisterForm() {

    const [regUser, setRegUser] = useState(() => JSON.parse(localStorage.getItem("reg user")) || [] );

    const dispatch = useDispatch();
    
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const isExists = regUser.some((e) => e.email === data.email);
    if(isExists){
        alert("User already exists ❌")
        return;
    }

    const updatedUsers = [...regUser, data];
    setRegUser(updatedUsers);
    localStorage.setItem("reg user", JSON.stringify(updatedUsers));
    alert("Successfully registered ✅");
    reset();

    dispatch(setToggle(true))

  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-lg shadow-md w-96"
    >
      <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

      {/* Name */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Name</label>
        <input
          type="text"
          {...register("name", { required: "Name is required" })}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
        />
        {errors.name && (
          <p className="text-red-500 text-sm">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Email</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Password</label>
        <input
          type="password"
          {...register("password", { required: "Password is required" })}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
      >
        Register
      </button>

      <p className="text-center mt-4 text-sm">
        Already have an account?{" "}
        <button
            onClick={() => dispatch(setToggle(true))}
            className="text-sky-400 hover:underline"
          >
            Login
          </button>
      </p>
    </form>
  );
}
