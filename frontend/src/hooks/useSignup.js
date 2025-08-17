import React, { useState } from 'react'
import { Navigate } from 'react-router';
import { toast } from 'sonner';
import { useAuthContext } from '../context/AuthContext';
const useSignup = () => {

  const [loading, setLoading] = useState(false);
  const { setAuthUser } = useAuthContext();

  const signup = async ({ email, password, username, fullName, gender, profilePic, confirmPassword }) => {

    const success = handleInputError({ email, password, username, fullName, gender, profilePic, confirmPassword });
    if (!success) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password, confirmPassword, username, fullName, gender, profilePic }),
      });
      const data = await res.json();

      if (data.error) {
        throw new Error(data.error);
      }

      toast.success(data.message);
      localStorage.setItem("authUser", JSON.stringify(data.user));
      setAuthUser(data);

    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return { signup, loading }
}

export default useSignup;

function handleInputError({ email, password, username, fullName, gender, profilePic, confirmPassword }) {
  if (!email || !password || !username || !fullName || !gender || !profilePic || !confirmPassword) {
    toast.error("All fields are required");
    return false;
  }

  if (password !== confirmPassword) {
    toast.error("Password and confirm password should be same");
    return false;
  }

  if (password.length < 6) {
    toast.error("Password should be at least 6 characters");
    return false;
  }

  return true;
}

