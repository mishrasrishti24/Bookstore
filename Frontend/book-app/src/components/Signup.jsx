
import React from "react";
import { Link, Navigate,useLocation ,useNavigate} from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
function Signup() {
  const location=useLocation()
  const from =location.state?.from?.pathname || "/"
const navigate=useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo={
      fullname:data.fullname,
      email:data.email,
      password:data.password

    }
   await  axios.post("http://localhost:4001/user/signup",userInfo)
    .then((res)=>{
      console.log(res.data)
      if(res.data){
        toast.success('Signup Succesfully');
        navigate(from,{replace:true});
      }
      localStorage.setItem("Users",JSON.stringify(res.data.user));
    }).catch((err)=>{
      if(err.response){
        console.log(err);
         toast.error("Error "+err.response.data.message);
      }
    })
    // TODO: API call for signup
  };

  return (
    <>
      <div className="flex h-screen items-center justify-center bg-gray-100">
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 relative">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Close Button */}
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3"
            >
              ✕
            </Link>

            <h3 className="font-bold text-2xl text-center text-gray-700">
              Create Account
            </h3>

            {/* Full Name */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-600">Name</label>
              <input
                type="text"
                placeholder="Enter your fullname"
                className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-pink-400"
                {...register("fullname", { required: "Name is required" })}
              />
              {errors.fullname && (
                <span className="text-sm text-red-500">
                  {errors.fullname.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-600">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-pink-400"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format",
                  },
                })}
              />
              {errors.email && (
                <span className="text-sm text-red-500">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-600">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-pink-400"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />
              {errors.password && (
                <span className="text-sm text-red-500">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex flex-col items-center space-y-3">
              <button
                type="submit"
                className="w-full bg-pink-500 text-white rounded-md px-3 py-2 hover:bg-pink-600 transition"
              >
                Signup
              </button>

              <button
                type="button"
                className="text-blue-500 underline"
                onClick={() =>
                  document.getElementById("my_modal_3").showModal()
                }
              >
                Already have an account? Login
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Login Modal */}
      <Login />
    </>
  );
}

export default Signup;
