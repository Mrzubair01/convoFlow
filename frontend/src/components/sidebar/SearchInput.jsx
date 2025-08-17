import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { IoSearchSharp } from "react-icons/io5";
import useConversation from "../../zustand/useConversation";
import useGetConversation from "../../hooks/useGetConversation";
import { toast } from "sonner";
const SearchInput = () => {
  const [search, setSearch] = useState("");
  const { handleSubmit, register, reset } = useForm();
  const { setSelectedConversation } = useConversation();
  const { conversations } = useGetConversation();

  const searchHandler = () => {
    if (search.trim() === "") {
      return toast.error("Empty search not allowed");
    }
    if (search.length < 3) {
      return toast.error("Search should be at least 3 characters long");
    }
    const conversation = conversations.find((c) =>
      c.fullName.toLowerCase().includes(search.toLowerCase())
    );
    console.log(conversation);
    if (conversation) {
      setSelectedConversation(conversation);
      setSearch("");
      reset();
    } else {
      toast.error("No conversation found");
    }
  };
  return (
    <form
      onSubmit={handleSubmit(searchHandler)}
      className="flex items-center gap-2"
    >
      <input
        type="text"
        {...register("search")}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search…"
        className="input input-bordered rounded-3xl focus:outline-none"
      />
      <button type="submit" className="btn btn-circle bg-sky-500 text-white">
        <IoSearchSharp className="w-6 h-6 outline-none" />
      </button>
    </form>
  );
};

export default SearchInput;
