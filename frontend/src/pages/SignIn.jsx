//import React from 'react'
import { Link } from "react-router-dom"
import OAuth from "../components/OAuth"
export default function SignIn() {
  return (
    <div className="p-3 max-w-lg mx-auto ">
      <h1 className="text-3xl text-center font-semibold my-7"> SignIn</h1>
      <form className="flex flex-col gap-4" action="">
        <input className="border border-slate-200 p-3 rounded-lg  " type="email" placeholder="email"/>
        <input className="border border-slate-200 p-3 rounded-lg  " type="password" placeholder="password" />
        <button className="bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-80 cursor-pointer">Sign In</button>
        <OAuth />
      </form>
      <div className="flex gap-2 mt-5">

      <p>Don't have an account ?</p>
      <Link to={"/sign-up"}>
      <span className="text-blue-700 font-medium">Sign Up</span>
      </Link>
      </div>

    </div>
  )
}
