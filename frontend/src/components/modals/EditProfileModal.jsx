import { Camera } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { userApi } from "../../api/userApi";
import { useToast } from "../../hooks/useToast";
import { updateUser } from "../../store/authSlice";
import { getErrorMessage } from "../../utils/error";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

export default function EditProfileModal({ open, onClose, user, onUpdated }) {
  const dispatch = useDispatch();
  const toast = useToast();
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setUsername(user?.username || "");
    setBio(user?.bio || "");
    setPhoto(null);
  }, [user, open]);

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      let profile = user.profile;
      const response = await userApi.updateProfile({ username, bio });
      if (photo) {
        const data = new FormData();
        data.append("profile", photo);
        const pictureResponse = await userApi.updateProfilePicture(data);
        profile = pictureResponse.data.profile;
      }
      const nextUser = { ...response.data.user, username, bio, profile };
      dispatch(updateUser(nextUser));
      onUpdated(nextUser);
      toast.success("Profile updated.");
      onClose();
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update your profile."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Edit profile">
      <form onSubmit={submit} className="space-y-5">
        <div className="flex items-center gap-5">
          <Avatar src={user?.profile} username={user?.username} className="h-20 w-20" />
          <label className="flex items-center gap-2 rounded-xl bg-violet-500/10 px-4 py-2.5 text-sm font-bold text-violet-600 dark:text-violet-300">
            <Camera size={17} />
            Change photo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => setPhoto(event.target.files?.[0] || null)}
            />
          </label>
        </div>
        <label className="block text-sm font-semibold text-zinc-600 dark:text-zinc-300">
          Username
          <input
            required
            minLength={3}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            className="mt-2 w-full rounded-2xl border border-zinc-200 bg-transparent p-3.5 outline-none focus:border-violet-400 dark:border-white/10 dark:text-white"
          />
        </label>
        <label className="block text-sm font-semibold text-zinc-600 dark:text-zinc-300">
          Bio
          <textarea
            value={bio}
            maxLength={150}
            onChange={(event) => setBio(event.target.value)}
            className="mt-2 h-24 w-full resize-none rounded-2xl border border-zinc-200 bg-transparent p-3.5 outline-none focus:border-violet-400 dark:border-white/10 dark:text-white"
          />
          <span className="mt-1 block text-right text-xs font-normal text-zinc-400">{bio.length}/150</span>
        </label>
        <Button type="submit" loading={loading} className="w-full">
          Save changes
        </Button>
      </form>
    </Modal>
  );
}
