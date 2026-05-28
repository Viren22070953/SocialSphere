import { Outlet, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { authApi } from "../../api/authApi";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { clearUser } from "../../store/authSlice";
import { openCreatePost } from "../../store/uiSlice";
import CreatePostModal from "../modals/CreatePostModal";
import MobileNav from "./MobileNav";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      dispatch(clearUser());
      toast.success("See you soon. Your orbit is saved.");
      navigate("/login");
    }
  };

  return (
    <>
      <Sidebar user={user} onCreate={() => dispatch(openCreatePost())} onLogout={logout} />
      <main className="min-h-screen px-4 pb-28 sm:px-7 lg:ml-[17.5rem] lg:px-9 lg:pb-8">
        <Topbar user={user} />
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
      <MobileNav onCreate={() => dispatch(openCreatePost())} />
      <CreatePostModal />
    </>
  );
}
