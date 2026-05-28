import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { userApi } from "../../api/userApi";
import { getErrorMessage } from "../../utils/error";
import Avatar from "../ui/Avatar";
import Modal from "../ui/Modal";
import Spinner from "../ui/Spinner";

export default function ConnectionsModal({ open, onClose, type }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const response = type === "followers" ? await userApi.getFollowers() : await userApi.getFollowing();
        setItems(response.data[type] || []);
      } catch (requestError) {
        setError(getErrorMessage(requestError));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [open, type]);

  return (
    <Modal open={open} onClose={onClose} title={type === "followers" ? "Followers" : "Following"}>
      {loading && <div className="flex justify-center py-12"><Spinner /></div>}
      {error && <p className="rounded-xl bg-rose-500/10 p-4 text-sm text-rose-500">{error}</p>}
      {!loading && !error && (
        <div className="space-y-2">
          {items.length === 0 && <p className="py-12 text-center text-sm text-zinc-500">No connections here yet.</p>}
          {items.map((person) => (
            <Link
              to={`/profile/${person.username}`}
              key={person._id}
              className="flex items-center gap-3 rounded-2xl p-3 hover:bg-zinc-100 dark:hover:bg-white/5"
            >
              <Avatar src={person.profile} username={person.username} />
              <span className="font-semibold text-zinc-800 dark:text-white">@{person.username}</span>
            </Link>
          ))}
        </div>
      )}
    </Modal>
  );
}
