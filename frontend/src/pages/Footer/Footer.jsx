import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-gray-800 text-white py-4 absolute bottom-0">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          ConvoFlow &copy; {new Date().getFullYear()} Mohd Zubair. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
