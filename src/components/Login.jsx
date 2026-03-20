import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { setToggle } from "../features/toggleSlice";
import { setUser } from "../features/authSlice";


export default function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const users = JSON.parse(localStorage.getItem("reg user")) || [];
    const user = users.find(
      (e) => e.email === data.email && e.password === data.password
    );
    if (!user) {
      alert("Invalid email or password ❌");
      return;
    }

    localStorage.setItem("log user", JSON.stringify(user));
    dispatch(setUser(user));

    alert("Login Successfull");

    navigate('/home');
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-lg shadow-md w-80"
    >
      <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

      {/* Email */}
      <div className="mb-4">
        <label className="block text-gray-700 mb-2">Email</label>
        <input
          type="email"
          {...register("email", { required: "Email is required" })}
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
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
          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
      >
        Login
      </button>

      <p className="text-center mt-4 text-sm">
        Don’t have an account?{" "}
        <button
          onClick={() => dispatch(setToggle(false))}
          className="text-sky-400 hover:underline"
        >
          Create one
        </button>
      </p>
    </form>
  );
}
