import { Bell, Heart, MessageCircle, Trash2, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import { notificationApi } from "../api/notificationApi";
import Avatar from "../components/ui/Avatar";
import EmptyState from "../components/ui/EmptyState";
import PageLoader from "../components/ui/PageLoader";
import { useToast } from "../hooks/useToast";
import { getErrorMessage } from "../utils/error";

function notificationIcon(text = "") {
  if (text.toLowerCase().includes("like")) return Heart;
  if (text.toLowerCase().includes("comment")) return MessageCircle;
  return UserPlus;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [read, setRead] = useState([]);
  const toast = useToast();

  useEffect(() => {
    const load = async () => {
      try {
        const response = await notificationApi.getAll();
        setNotifications(response.data.notifications || []);
      } catch (error) {
        toast.error(getErrorMessage(error, "Could not load notifications."));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [toast]);

  const markRead = async (notification) => {
    if (read.includes(notification._id)) return;
    try {
      await notificationApi.markAsRead(notification._id);
      setRead([...read, notification._id]);
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not mark this notification read."));
    }
  };

  const remove = async (id) => {
    try {
      await notificationApi.remove(id);
      setNotifications((items) => items.filter((item) => item._id !== id));
      toast.success("Notification removed.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not delete notification."));
    }
  };

  if (loading) return <PageLoader message="Checking notifications..." />;

  return (
    <section className="mx-auto max-w-2xl">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-violet-500">
        <Bell size={14} /> Activity
      </p>
      <h1 className="mb-8 mt-2 text-3xl font-black tracking-tight text-zinc-950 dark:text-white">Notifications</h1>
      {notifications.length === 0 ? (
        <EmptyState icon={Bell} title="All caught up" description="New likes, comments, and followers will show up here." />
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => {
            const Icon = notificationIcon(notification.text);
            const isRead = read.includes(notification._id);
            return (
              <article
                key={notification._id}
                onClick={() => markRead(notification)}
                className={`glass-panel flex cursor-pointer items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 ${
                  isRead ? "opacity-70" : "ring-1 ring-violet-400/20"
                }`}
              >
                <Avatar src={notification.sender?.profile} username={notification.sender?.username} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-zinc-700 dark:text-zinc-200">
                    <span className="font-bold text-zinc-950 dark:text-white">
                      @{notification.sender?.username || "someone"}
                    </span>{" "}
                    {notification.text}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-violet-500">
                    <Icon size={13} /> {isRead ? "Seen" : "New"}
                  </span>
                </div>
                {notification.post?.image && (
                  <img src={notification.post.image} alt="" className="h-12 w-12 rounded-xl object-cover" />
                )}
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    remove(notification._id);
                  }}
                  className="rounded-xl p-2 text-zinc-400 hover:bg-rose-500/10 hover:text-rose-500"
                  aria-label="Delete notification"
                >
                  <Trash2 size={17} />
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
