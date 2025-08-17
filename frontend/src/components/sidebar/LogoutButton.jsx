import { BiLogOut } from "react-icons/bi";
import useLogout from "../../hooks/useLogout";

const LogoutButton = () => {
  const { loading, logout } = useLogout();

  return (
    <div className="mt-auto">
      {!loading ? (
        <button
          className="flex items-center gap-2 btn btn-error btn-soft w-full"
          onClick={logout}
        >
          <BiLogOut className="w-6 h-6 text-white cursor-pointer" />
          Logout
        </button>
      ) : (
        <button className="flex items-center gap-2 btn btn-error btn-soft w-full">
          <span className="loading loading-spinner"></span>
        </button>
      )}
    </div>
  );
};
export default LogoutButton;
