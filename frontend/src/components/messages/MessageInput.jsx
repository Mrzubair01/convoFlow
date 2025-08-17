import React from "react";
import { BsSend } from "react-icons/bs";
import useSendMessage from "../../hooks/useSendMessage";
import { useForm } from "react-hook-form";
const MessageInput = () => {
  const { sendMessage, loading } = useSendMessage();
  const { register, handleSubmit, reset } = useForm();
  const sendSubmitHandler = async (message) => {
    reset();
    await sendMessage(message.message);
  };
  return (
    <form className="px-4 my-3" onSubmit={handleSubmit(sendSubmitHandler)}>
      <div className="w-full relative">
        <input
          type="text"
          {...register("message")}
          className="border text-sm rounded-lg block w-full p-2.5  bg-gray-700 border-gray-600 text-white "
          placeholder="Send a message"
        />
        <button
          type="submit"
          className="absolute inset-y-0 end-0 flex items-center pe-3 hover:cursor-pointer hover:text-sky-400 duration-200 transition"
        >
          {loading ? (
            <span className="loading loading-spinner"></span>
          ) : (
            <BsSend className="w-4 h-4" />
          )}
        </button>
      </div>
    </form>
  );
};

export default MessageInput;
