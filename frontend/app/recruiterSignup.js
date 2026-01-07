"use client";
import Navbar from "../components/navbar";

export default function RecruiterSignup() {
  async function handleSignup() {
    const linkedin_url = document.getElementById("linkedinURL").value;
    const email = document.getElementById("recruiterEmail").value;

    const res = await fetch("http://localhost:8000/signupRecruiter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkedin_url, email })
    });

    const data = await res.json();
    alert(data.message);
  }

  return (
    <>
      <Navbar />
      <div className="p-6 flex flex-col items-center">
        <h2 className="text-2xl font-bold">Recruiter Sign Up</h2>

        <label className="block mt-4">LinkedIn Profile URL:</label>
        <input id="linkedinURL" type="text" className="w-80 p-2 border rounded"/>

        <label className="block mt-4">Email:</label>
        <input id="recruiterEmail" type="email" className="w-80 p-2 border rounded"/>

        <button onClick={handleSignup} className="mt-6 px-4 py-2 border rounded">
          Create Account
        </button>
      </div>
    </>
  );
}
