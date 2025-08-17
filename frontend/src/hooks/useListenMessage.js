import React, { useEffect } from 'react'
import { useSocketContext } from '../context/Socket.Context'
import useConversation from '../zustand/useConversation'
import notificationSound from "../assets/sounds/message_notification.mp3";
const useListenMessage = () => {
  const { socket } = useSocketContext();
  const { messages, setMessages } = useConversation();


  useEffect(() => {
    if (socket) {
      socket.on('newMessage', (newMessage) => {
        newMessage.shouldShake = true;
        const sound = new Audio(notificationSound);
        sound.play();
        setMessages([...messages, newMessage]);
      });
    }

    return () => {
      if (socket) {
        socket.off('newMessage');
      }
    }
  }, [socket, messages, setMessages]);
}

export default useListenMessage
