import Link from "next/link";
import Navbar from "../components/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-3xl font-bold">Recruiter Marketplace</h1>
        <p className="mt-2 text-lg">Sign up using your LinkedIn profile URL</p>

        <Link href="/recruiterSignup">
          <button className="mt-5 px-5 py-2 border rounded text-lg">
            Go to Sign Up
          </button>
        </Link>
      </div>
    </>
  );
}
