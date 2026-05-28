import { ArrowRight, Camera, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi";
import Button from "../../components/ui/Button";
import { useToast } from "../../hooks/useToast";
import { setUser } from "../../store/authSlice";
import { getErrorMessage } from "../../utils/error";

export default function RegisterPage() {
  const [form, setForm] = useState({ username: "", email: "", password: "", bio: "" });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      if (photo) data.append("profile", photo);
      const response = await authApi.register(data);
      dispatch(setUser(response.data.user));
      toast.success("Welcome to SocialSphere.");
      navigate("/");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not create your account."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-white">Join the sphere</h1>
      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Start posting in less than a minute.</p>
      <form onSubmit={submit} className="mt-7 space-y-3.5">
        <Field icon={UserRound} name="username" placeholder="Username" minLength={3} value={form.username} onChange={change} />
        <Field icon={Mail} name="email" type="email" placeholder="Email" value={form.email} onChange={change} />
        <Field icon={LockKeyhole} name="password" type="password" placeholder="Password (6+ characters)" minLength={6} value={form.password} onChange={change} />
        <textarea
          name="bio"
          maxLength={150}
          value={form.bio}
          onChange={change}
          placeholder="Short bio (optional)"
          className="h-20 w-full resize-none rounded-2xl border border-zinc-200 bg-transparent p-4 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:text-white"
        />
        <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-zinc-200 p-4 text-sm text-zinc-500 dark:border-white/10">
          <span className="flex items-center gap-2">
            <Camera size={18} />
            {photo?.name || "Add profile picture"}
          </span>
          <span className="font-bold text-violet-600 dark:text-violet-300">Browse</span>
          <input type="file" accept="image/*" onChange={(event) => setPhoto(event.target.files?.[0] || null)} className="hidden" />
        </label>
        <Button type="submit" loading={loading} className="w-full">
          Create account <ArrowRight size={17} />
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link to="/login" className="font-bold text-violet-600 dark:text-violet-300">Log in</Link>
      </p>
    </>
  );
}

function Field({ icon: Icon, ...props }) {
  return (
    <label className="relative block">
      <Icon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
      <input
        required
        className="w-full rounded-2xl border border-zinc-200 bg-transparent py-3.5 pl-11 pr-4 text-sm outline-none focus:border-violet-400 dark:border-white/10 dark:text-white"
        {...props}
      />
    </label>
  );
}
