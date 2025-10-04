import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import Books from "./pages/Books";
import Borrowed from "./pages/Borrowed";
import Branches from "./pages/Branches";
import Users from "./pages/Users";


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/books" element={<Books />} />
          <Route path="/borrowed" element={<Borrowed />} />
          <Route path="/users" element={<Users />} />
          <Route path="/branches" element={<Branches />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
