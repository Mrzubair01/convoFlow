import React, { useState } from 'react'
import useConversation from '../zustand/useConversation';
import { toast } from 'sonner';

const useSendMessage = () => {
  const [loading, setLoading] = useState(false);
  const { messages, setMessages, selectedConversation } = useConversation();

  const sendMessage = async (message) => {
    setLoading(true);
    try {
      const success = handleInputError({ message, });
      if (!success) return;
      const res = await fetch(`/api/message/send/${selectedConversation._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setMessages([...messages, data]);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return { sendMessage, loading };
}

export default useSendMessage


function handleInputError({ message, }) {
  const temp = message.trim();
  if (temp === "") {
    toast.error("Empty message not allowed");
    return false;
  }

  return true;
}