import React, { useState } from "react";
import { CgProfile } from "react-icons/cg";

const ProfileButton = () => {
  const [loading, setLoading] = useState(false);
  return (
    <div className="mt-auto">
      {!loading ? (
        <button className="flex items-center gap-2 btn btn-primary btn-soft w-full">
          <CgProfile className="w-6 h-6 text-white cursor-pointer" />
          Profile
        </button>
      ) : (
        <button className="flex items-center gap-2 btn btn-error btn-soft w-full">
          <span className="loading loading-spinner"></span>
        </button>
      )}
    </div>
  );
};

export default ProfileButton;
