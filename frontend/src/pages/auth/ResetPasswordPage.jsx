import { LockKeyhole } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { authApi } from "../../api/authApi";
import Button from "../../components/ui/Button";
import { useToast } from "../../hooks/useToast";
import { getErrorMessage } from "../../utils/error";

export default function ResetPasswordPage() {
  const { token: routeToken } = useParams();
  const [searchParams] = useSearchParams();
  const token = routeToken || searchParams.get("token");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  const submit = async (event) => {
    event.preventDefault();
    if (!token) {
      toast.error("This reset link is missing its token.");
      return;
    }
    setLoading(true);
    try {
      await authApi.resetPassword(token, password);
      toast.success("Password reset. You can log in now.");
      navigate("/login");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not reset your password."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-white">New password</h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Choose a password with at least six characters.</p>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <label className="relative block">
          <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          <input
            required
            minLength={6}
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="New password"
            className="w-full rounded-2xl border border-zinc-200 bg-transparent py-3.5 pl-11 pr-4 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:text-white"
          />
        </label>
        <Button type="submit" loading={loading} className="w-full">Set new password</Button>
      </form>
      <Link to="/login" className="mt-7 block text-center text-sm font-bold text-violet-600 dark:text-violet-300">
        Return to login
      </Link>
    </>
  );
}
