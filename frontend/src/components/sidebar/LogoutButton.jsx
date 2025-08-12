import { BiLogOut } from "react-icons/bi";

const LogoutButton = () => {
  return (
    <div className="mt-auto">
      <button className="flex items-center gap-2 btn btn-error btn-soft w-full">
        <BiLogOut className="w-6 h-6 text-white cursor-pointer" />
        Logout
      </button>
    </div>
  );
};
export default LogoutButton;
