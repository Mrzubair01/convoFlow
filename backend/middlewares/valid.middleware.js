import { body } from "express-validator";

export const validField = [
  body('fullName', 'Full name is required').notEmpty(),
  body('username', 'Username is required').notEmpty(),
  body('email', 'A valid email is required').isEmail(),
  body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  body('gender', 'Gender should be male, female or other').notEmpty().isIn(['male', 'female', 'other']),
  body('profilePic', 'A valid URL is required for profile picture').isURL()
];

export const validLogin = [
  body('username', 'Username is required').notEmpty().isLowercase(),
  body('password', 'Password must be at least 6 characters').isLength({ min: 6 })
];