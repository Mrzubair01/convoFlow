import { validationResult } from "express-validator";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateTokenAndSetCookie from "../utils/generateToken.js";

export const signup = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword, username, gender, profilePic } = req.body;

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array() });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        error: "Password and confirm password should be same"
      });
    };

    const user = await User.findOne({ $or: [{ email: email.toLowerCase() }, { username: username.toLowerCase() }] });
    if (user) {
      return res.status(400).json({
        error: "This email or username is already registered"
      });
    };

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName: fullName,
      email: email.toLowerCase(),
      password: passwordHash,
      username: username.toLowerCase(),
      gender: gender.toLowerCase(),
      profilePic: profilePic
    })
    if (newUser) {
      generateTokenAndSetCookie(newUser._id, res);
      await newUser.save();
      res.status(201).json({
        message: "Account created successfully",
        user: {
          _id: newUser._id,
          fullName: newUser.fullName,
          email: newUser.email,
          username: newUser.username,
          gender: newUser.gender,
          profilePic: newUser.profilePic
        }
      });
    } else {
      res.status(500).json({
        error: "Internal Server Error while signing up user"
      });
    }

  } catch (error) {
    console.log("Error while signing up user", error.message);
    res.status(500).json({
      error: "Internal Server Error while signing up user"
    });
  };
};

export const login = async (req, res) => {
  try {
    const { username, password, } = req.body;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array() });
    };

    const user = await User.findOne({ $or: [{ username: username.toLowerCase() }, { email: username.toLowerCase() }] });
    if (!user) {
      return res.status(400).json({
        error: "username or password is incorrect"
      });
    }
    const isMatch = await bcrypt.compare(password, user?.password);
    if (!isMatch) {
      return res.status(400).json({
        error: "username or password is incorrect"
      });
    }

    generateTokenAndSetCookie(user._id, res);

    res.status(200).json({
      message: "Login successfully",
      user: {
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        profilePic: user.profilePic
      }
    });


  } catch (error) {
    console.log("Error while logging in user", error.message);
    res.status(500).json({
      error: "Internal Server Error while logging in user"
    });
  }
};

export const logout = async (req, res) => {
  try {
    if (!req.headers.cookie) {
      return res.status(400).json({
        error: "User is not logged in"
      });
    }
    res.cookie("jwt", "", { maxAge: 0 });
    res.status(200).json({
      message: "Logout successfully"
    })
  } catch (error) {
    console.log("Error while logging out user", error.message);
    res.status(500).json({
      error: "Internal Server Error while logging out user"
    });
  }
};