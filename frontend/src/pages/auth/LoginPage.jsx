import { ArrowRight, LockKeyhole, UserRound } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi";
import { useToast } from "../../hooks/useToast";
import { setUser } from "../../store/authSlice";
import { getErrorMessage } from "../../utils/error";
import Button from "../../components/ui/Button";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const response = await authApi.login({ username: identifier, email: identifier, password });
      dispatch(setUser(response.data.user));
      toast.success(`Welcome back, @${response.data.user.username}.`);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not log you in."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-white">Welcome back</h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Enter your orbit and see what is new.</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <Field icon={UserRound} placeholder="Username or email" value={identifier} setValue={setIdentifier} />
        <Field icon={LockKeyhole} placeholder="Password" type="password" value={password} setValue={setPassword} />
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm font-semibold text-violet-600 hover:text-fuchsia-500 dark:text-violet-300">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" loading={loading} className="w-full">
          Log in <ArrowRight size={17} />
        </Button>
      </form>
      <p className="mt-7 text-center text-sm text-zinc-500">
        New to SocialSphere?{" "}
        <Link to="/register" className="font-bold text-violet-600 dark:text-violet-300">
          Create account
        </Link>
      </p>
    </>
  );
}

function Field({ icon: Icon, setValue, ...props }) {
  return (
    <label className="relative block">
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
      <input
        required
        onChange={(event) => setValue(event.target.value)}
        className="w-full rounded-2xl border border-zinc-200 bg-transparent py-3.5 pl-11 pr-4 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:text-white"
        {...props}
      />
    </label>
  );
}
