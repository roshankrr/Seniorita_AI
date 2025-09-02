import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom';
import { userContext } from '../context/UserContext';

const SignIn = () => {

  const [userData,setUserData]=useState({
    email:"",
    password:"",
  });
  const {serverurl}=useContext(userContext)

  const handleSubmit=async(e)=>{
    e.preventDefault();

    try {
      const response=await axios.post(`${serverurl}/signin`, userData,{withCredentials:true});
      if(response.status === 200){
        alert("Sign In Successful");
        setUserData({email:"",password:""}); // Reset form fields
      }
    } catch (error) {
      console.error("Error during sign in:", error);
      // Handle error appropriately, e.g., show a notification or alert
      
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('https://wallpapercave.com/wp/wp2133204.jpg')" }}>
      <div className="bg-opacity-80 rounded-lg shadow-lg p-8 max-w-md w-full backdrop-blur-sm bg-gray-100/50">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Sign In</h1>
        <form className="space-y-4">
          <div>
            <label className="block text-gray-600">Email</label>
            <input type="email" onChange={((e)=>setUserData({...userData,email:e.target.value}))} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400" />
          </div>
          <div>
            <label className="block text-gray-600">Password</label>
            <input type="password" onChange={((e)=>setUserData({...userData,password:e.target.value}))} className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400" />
          </div>
          <button type="submit" onClick={handleSubmit} className="w-full py-2 bg-indigo-500 text-white font-bold rounded-md hover:bg-indigo-600">Sign In</button>
        </form>
        <p className="mt-4 text-center text-gray-600">
          Don't have an account? <Link to="/signup" className="text-indigo-600 hover:text-indigo-700">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;

