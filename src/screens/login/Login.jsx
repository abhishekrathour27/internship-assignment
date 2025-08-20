import React from "react";
import CustomBtn from "../../custom/customBtn";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "./validation/loginSchema";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigation = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const submit = (data) => {
    const localStorageData = localStorage.getItem("signUp");

    if (!localStorageData) {
      toast.error("Data not found");
      return;
    }
    const signUpdata = JSON.parse(localStorageData);
    const matchData = signUpdata.find((item) => item.email === data.email && item.password === data.password);

    if (matchData) {
      localStorage.setItem("login", JSON.stringify(matchData));
      toast.success("Log in successfully");
      navigation('/myProfile')
    }
    else {
      toast.error('Login failed ! try again')
    }
  }




  return (
    <div className="flex items-center justify-center h-screen bg-white">
      {/* Card */}
      <div className="border border-gray-200 rounded-lg lg:h-[70vh] max-w-md bg-gray-50 flex flex-col p-6">
        <h1 className="text-3xl font-semibold text-center">Sign in to your PopX acoount</h1>
        <p className="text-gray-500 text-center text-sm mt-2">
          Lorem ipsum dolor sit amet.
        </p>
        <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit(submit)}>
          <div className="flex flex-col">
            <label htmlFor="email" className="text-purple-600 font-medium">
              Email address
            </label>
            <input
              {...register('email')}
              type="email"
              id="email"
              placeholder="Enter your email"
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col">
            <label htmlFor="password" className="text-purple-600 font-medium">
              Password
            </label>
            <input
              {...register('password')}
              type="password"
              id="password"
              placeholder="Enter your password"
              className="border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>

          <CustomBtn
            type="submit"
            className="bg-purple-600 text-white w-full py-2 rounded-lg font-medium hover:bg-purple-700 transition"
          >
            Login
          </CustomBtn>
        </form>

        <div className="flex gap-2 mt-4 text-sm text-gray-500">
          <p>Don't have an account?</p>
          <a onClick={() => navigation('/signup')}
            className="hover:underline text-purple-600 cursor-pointer">
            Create Account
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
