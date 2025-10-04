import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function SignIn() {
  const { signin } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState(""); // username or email
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = signin(identifier.trim(), password);
    if (res.ok) {
      setError("");
      navigate("/dashboard");
    } else {
      setError(res.message || "Invalid credentials!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 via-white to-blue-100">
      <AuthCard>
        <div className="flex flex-col justify-center items-center w-1/2 bg-white p-8">
          <h1 className="text-3xl font-bold mb-4">Welcome Back !!</h1>
          <p className="text-gray-500 mb-6">Please enter your credentials to log in</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-3/4">
            <input value={identifier} onChange={(e) => setIdentifier(e.target.value)} placeholder="Username or Email" className="border p-3 rounded" />
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="border p-3 rounded" />
            {error && <div className="text-red-500 text-sm">{error}</div>}
            <button type="submit" className="mt-3 bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition">
              SIGN IN
            </button>
          </form>

          <p className="mt-2 text-gray-500 cursor-pointer">Forgot password?</p>
        </div>

        <div className="flex flex-col justify-center items-center w-1/2 bg-blue-600 text-white p-8">
          <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="logo" className="w-20 h-20 mb-4" />
          <h1 className="text-3xl font-bold">BookStore</h1>
          <p className="mt-2">Library</p>
          <p className="mt-6">New to our platform? Sign Up now.</p>
          <Link to="/signup">
            <button className="mt-4 bg-white text-black px-6 py-2 rounded-full font-semibold hover:scale-105 transition">
              SIGN UP
            </button>
          </Link>
        </div>
      </AuthCard>
    </div>
  );
}
