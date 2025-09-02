import React, { useState,useContext } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {userContext} from "../context/UserContext.jsx";
import axios from "axios";
const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [userData,setUserData]=useState({
    name:"",
    email:"",
    password:"",
  })

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const { serverurl } = useContext(userContext);

  const handleSubmit=async(e)=>{
    e.preventDefault();
    try {
      const response= axios.post(`${serverurl}/signup`,userData,{withCredentials:true});
      if(response.status === 201){
        alert("User Created Successfully");
        setUserData({name:"",email:"",password:""}); // Reset form fields
      }
      
    } catch (error) {
      console.error("Error during sign up:", error);
      // Handle error appropriately, e.g., show a notification or alert
    }
    
  }


  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: "url('https://wallpapercave.com/wp/wp2133204.jpg')",
      }}
    >
      <div className="bg-opacity-80 rounded-lg shadow-lg p-8 max-w-md w-full backdrop-blur-sm bg-gray-100/50">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Sign Up
        </h1>
        <form className="space-y-4">
          <div>
            <label className="block text-gray-600">Name</label>
            <input
              type="text"
              onChange={((e)=>setUserData({...userData,name:e.target.value}))}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div>
            <label className="block text-gray-600">Email</label>
            <input
              type="email"
              onChange={((e)=>setUserData({...userData,email:e.target.value}))}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
          <div className="relative">
            <label className="block text-gray-600">Password</label>
            <div className="relative items-center justify-center">
              <input
                type={showPassword ? "text" : "password"}
                onChange={((e)=>setUserData({...userData,password:e.target.value}))}
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <button
                type="button"
                className="absolute top-0 right-0 p-3 text-gray-600 hover:text-gray-900"
                onClick={toggleShowPassword}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full py-2 bg-indigo-500 text-white font-bold rounded-md hover:bg-indigo-600"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/signin" className="text-indigo-600 hover:text-indigo-700">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
