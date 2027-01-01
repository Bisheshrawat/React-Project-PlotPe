//import React from 'react'
import { Link } from "react-router-dom";
import OAuth from "../components/OAuth";
import { useState } from "react";

export default function SignUp() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const response = await fetch(`${import.meta.env.VITE_BASE_ENDPOINT}/api/auth/signup`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(formData),});
      const data = await response.json();
      console.log(data);
    } catch (error){
      console.log(error);
    }
    
  };
  return (
    <div className="p-3 max-w-lg mx-auto ">
      <h1 className="text-3xl text-center font-semibold my-7"> Sign Up</h1>
      <form className="flex flex-col gap-4" action="" onSubmit={handleSubmit}>
        <input
          className="border border-slate-200 p-3 rounded-lg  "
          type="text"
          id="username"
          placeholder="username"
          value={formData.username}
          onChange={handleChange}
        />
        <input
          className="border border-slate-200 p-3 rounded-lg  "
          type="email"
          id="email"
          placeholder="email"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          className="border border-slate-200 p-3 rounded-lg  "
          type="password"
          id="password"
          placeholder="password"
          value={formData.password}
          onChange={handleChange}
        />
        <button className="bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-80 cursor-pointer">
          Sign In
        </button>
        <OAuth />
      </form>
      <div className="flex gap-2 mt-5">
        <p>Already have account ?</p>
        <Link to={"/sign-in"}>
          <span className="text-blue-700 font-medium">Log In</span>
        </Link>
      </div>
    </div>
  );
}
