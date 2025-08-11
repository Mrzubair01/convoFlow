import User from "../models/user.model.js";

export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    const allUsers = await User.find({ _id: { $ne: loggedInUserId } }).select('-password');

    res.status(200).json({
      message: "Users fetched successfully",
      users: allUsers
    })
  } catch (error) {
    console.log("Error while getting users for sidebar", error);
    res.status(500).json({
      message: "Internal Server Error while getting users for sidebar"
    });
  }
}