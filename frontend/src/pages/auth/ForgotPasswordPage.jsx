import { Mail } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { authApi } from "../../api/authApi";
import Button from "../../components/ui/Button";
import { useToast } from "../../hooks/useToast";
import { getErrorMessage } from "../../utils/error";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await authApi.forgotPassword(email);
      setSent(true);
      toast.success("Reset instructions requested.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not send reset instructions."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-white">Reset password</h1>
      <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
        Enter your email and we will send a reset link.
      </p>
      {sent ? (
        <div className="mt-8 rounded-2xl bg-emerald-500/10 p-5 text-sm leading-6 text-emerald-700 dark:text-emerald-300">
          Check your inbox for a reset link. It is valid for 10 minutes.
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-5">
          <label className="relative block">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Email address"
              className="w-full rounded-2xl border border-zinc-200 bg-transparent py-3.5 pl-11 pr-4 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:text-white"
            />
          </label>
          <Button type="submit" loading={loading} className="w-full">Send reset link</Button>
        </form>
      )}
      <Link to="/login" className="mt-7 block text-center text-sm font-bold text-violet-600 dark:text-violet-300">
        Back to login
      </Link>
    </>
  );
}
