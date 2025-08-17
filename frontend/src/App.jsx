import Login from "./pages/login/Login";
import SignUp from "./pages/signup/SignUp";
import Home from "./pages/home/Home";
import { Toaster } from "sonner";
import { Navigate, Route, Routes } from "react-router";
import { useAuthContext } from "./context/AuthContext";
import Footer from "./pages/Footer/Footer";

function App() {
  const { authUser } = useAuthContext();

  return (
    <div className="p-4 h-screen flex flex-col items-center justify-center">
      <Toaster position="top-center" richColors />
      <Routes>
        <Route
          path="/"
          element={authUser ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/signup"
          element={authUser ? <Navigate to="/" /> : <SignUp />}
        />
        <Route
          path="/login"
          element={authUser ? <Navigate to="/" /> : <Login />}
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
