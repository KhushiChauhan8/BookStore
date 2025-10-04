import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function SignUp() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    contact: "",
    email: "",
    username: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username && !form.email) {
      setError("Please provide username or email.");
      return;
    }
    if (!form.password || form.password.length < 4) {
      setError("Password required (min 4 characters).");
      return;
    }

    signup(form);
    setError("");
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-100 via-white to-blue-100">
      <AuthCard>
        <div className="flex flex-col justify-center items-center w-1/2 bg-blue-600 text-white p-8">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="logo"
            className="w-20 h-20 mb-4"
          />
          <h1 className="text-3xl font-bold">BookStore</h1>
          <p className="mt-2">Library</p>
          <p className="mt-6">Already have an account? Sign In now.</p>
          <Link to="/signin">
            <button className="mt-4 bg-white text-black px-6 py-2 rounded-full font-semibold transition-transform duration-300 hover:scale-105 hover:shadow-lg">
              SIGN IN
            </button>
          </Link>
        </div>

        <div className="flex flex-col justify-center items-center w-1/2 bg-white p-8">
          <h1 className="text-3xl font-bold mb-2">Sign Up</h1>
          <p className="text-gray-500 mb-6">Please provide your information to sign up.</p>

          {error && <div className="text-red-500 mb-2">{error}</div>}

          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3 w-3/4">
            <input name="firstName" onChange={handleChange} placeholder="First Name" className="border p-3 rounded" />
            <input name="lastName" onChange={handleChange} placeholder="Last Name" className="border p-3 rounded" />
            <input name="contact" onChange={handleChange} placeholder="Contact No" className="border p-3 rounded" />
            <input name="email" onChange={handleChange} placeholder="Email" className="border p-3 rounded" />
            <input name="username" onChange={handleChange} placeholder="Username" className="border p-3 rounded" />
            <input name="password" onChange={handleChange} placeholder="Password" type="password" className="border p-3 rounded" />
            <button type="submit" className="col-span-2 mt-3 bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
              SIGN UP
            </button>
          </form>
        </div>
      </AuthCard>
    </div>
  );
}
