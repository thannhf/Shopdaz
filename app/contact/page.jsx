import { assets } from "@/public/data";
import React from "react";

function Contact() {
  return (
    <div className="max-padd-container py-28">
      <form className="flex flex-col items-center text-sm text-slate-800">
        <p className="text-xs bg-black/80 text-white font-medium px-3 py-1 rounded-full">
          Contact Us
        </p>
        <h1 className="text-4xl font-bold py-4 text-center">
          Lets Get In Touch.
        </h1>
        <p className="max-md:text-sm text-gray-500 pb-10 text-center">
          Or just reach out manually to us at{" "}
          <a href="#" className="text-secondary hover:underline">
            hello@vogues.com
          </a>
        </p>

        <div className="max-w-96 w-full px-4">
          <label htmlFor="name" className="font-medium">
            Full Name
          </label>
          <div className="flex items-center mt-2 mb-4 h-10 pl-3 border border-slate-300 bg-white rounded-full font-bold">
            <img src={assets.user} alt="" width={19} className="invert-50" />
            <input
              type="text"
              className="h-full px-2 w-full outline-none bg-transparent"
              placeholder="Enter your name"
            />
          </div>

          <label htmlFor="email-address" className="font-medium">
            Email Address
          </label>
          <div className="flex items-center mt-2 mb-4 h-10 pl-3 border border-slate-300 bg-white rounded-full font-bold">
            <img src={assets.mail} alt="" width={19} className="invert-50" />
            <input
              type="email"
              className="h-full px-2 w-full outline-none bg-transparent"
              placeholder="Enter your email"
            />
          </div>

          <label htmlFor="name" className="font-medium">
            Message
          </label>
          <textarea
            rows="4"
            className="w-full mt-2 p-2 border border-slate-300 bg-white rounded-lg resize-none"
          ></textarea>

          <button
            type="submit"
            className="flexCenter gap-1 mt-5 btn-destructive w-full font-bold!"
          >
            Submit Form
            <img src={assets.right} alt="" className="invert" />
          </button>
        </div>
      </form>
    </div>
  );
}

export default Contact;
