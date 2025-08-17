import mongoose from "mongoose";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import User from "../models/user.model.js";
import { getReceiverSocketId, io } from "../socket/socket.service.js";
export const sendMessage = async (req, res) => {
  try {
    const { id: receiverId } = req.params;
    const { message } = req.body;
    const senderId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(receiverId)) {
      return res.status(400).json({
        error: "Invalid receiver id"
      });
    }

    const receiverExists = await User.exists({ _id: receiverId });

    if (!receiverExists) {
      return res.status(400).json({
        error: "Receiver not found"
      })
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverId] }
    });


    if (!conversation) {
      conversation = new Conversation({
        participants: [senderId, receiverId],
      })
    };

    const newMessage = new Message({
      senderId,
      receiverId,
      message
    });

    if (newMessage) {
      conversation.messages.push(newMessage._id);
    }

    await Promise.all([conversation.save(), newMessage.save()]);

    const receiverSocketId = getReceiverSocketId(receiverId);

    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.status(201).json(newMessage);

  } catch (error) {
    console.log("Error while sending message", error.message);
    res.status(500).json({
      error: "Internal Server Error while sending message"
    });
  }

};

export const getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const senderId = req.user._id;

    if (!mongoose.Types.ObjectId.isValid(userToChatId)) {
      return res.status(400).json({
        error: "Invalid receiver id"
      });
    }

    const conversation = await Conversation.findOne({
      participants: { $all: [senderId, userToChatId] }
    }).populate({
      path: "messages",
      options: { limit: 10 }
    });

    // console.log(conversation)
    // let temp = [];
    // conversation.messages.forEach((message) => {
    //   temp.push(message.message)
    // })

    if (!conversation) {
      return res.status(200).json([]);
    }
    const messages = conversation.messages;
    res.status(200).json(messages);

  } catch (error) {
    console.log("Error while getting message", error.message);
    res.status(500).json({
      error: "Internal Server Error while getting message"
    });
  }
}