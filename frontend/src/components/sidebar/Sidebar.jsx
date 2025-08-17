import React from "react";
import SearchInput from "./SearchInput";
import LogoutButton from "./LogoutButton";
import Conversations from "./Conversations";
import ProfileButton from "./ProfileButton";
const Sidebar = () => {
  return (
    <div className="border-r border-slate-500 p-4 flex flex-col">
      <SearchInput />
      <div className="divider px-3"></div>
      <Conversations />
      <div className="mt-auto flex flex-col gap-2">
        <ProfileButton />
        <LogoutButton />
      </div>
    </div>
  );
};

export default Sidebar;
