import { Heart, MessageCircle, MoreHorizontal, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { postApi } from "../../api/postApi";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { getErrorMessage } from "../../utils/error";
import { formatCount, timeAgo } from "../../utils/format";
import { postFallback } from "../../utils/images";
import Avatar from "../ui/Avatar";

export default function PostCard({ post, onDelete }) {
  const { user } = useAuth();
  const toast = useToast();
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likesCount || post.likes?.length || 0);
  const [commentsCount, setCommentsCount] = useState(post.commentsCount || post.comments?.length || 0);
  const [commentOpen, setCommentOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [latestComment, setLatestComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const owner = post.user || post.userId;
  const ownerId = typeof owner === "object" ? owner?._id : owner;
  const myId = user?._id || user?.id;
  const ownPost = ownerId === myId;

  const toggleLike = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (liked) {
        await postApi.unlike(post._id);
        setLiked(false);
        setLikesCount((count) => Math.max(0, count - 1));
      } else {
        await postApi.like(post._id);
        setLiked(true);
        setLikesCount((count) => count + 1);
      }
    } catch (error) {
      const message = getErrorMessage(error);
      if (message.includes("already liked")) {
        setLiked(true);
        toast.info("You already liked this post.");
      } else {
        toast.error(message);
      }
    } finally {
      setBusy(false);
    }
  };

  const addComment = async (event) => {
    event.preventDefault();
    if (!comment.trim()) return;
    setBusy(true);
    try {
      await postApi.comment(post._id, { text: comment.trim(), userId: myId });
      setLatestComment(comment.trim());
      setComment("");
      setCommentsCount((count) => count + 1);
      toast.success("Comment posted.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not add your comment."));
    } finally {
      setBusy(false);
    }
  };

  const removePost = async () => {
    setBusy(true);
    try {
      await postApi.delete(post._id);
      toast.success("Post deleted.");
      onDelete?.(post._id);
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not delete this post."));
      setBusy(false);
    }
  };

  return (
    <article className="glass-panel animate-float-in overflow-hidden rounded-[2rem]">
      <header className="flex items-center gap-3 p-4 sm:p-5">
        <Link to={`/profile/${owner?.username || user?.username}`}>
          <Avatar src={owner?.profile} username={owner?.username || "sphere"} className="h-11 w-11" />
        </Link>
        <div className="min-w-0 flex-1">
          <Link
            to={`/profile/${owner?.username || user?.username}`}
            className="text-sm font-bold text-zinc-900 hover:text-violet-600 dark:text-white"
          >
            @{owner?.username || "socialsphere"}
          </Link>
          <p className="text-xs text-zinc-400">{timeAgo(post.createdAt)}</p>
        </div>
        {ownPost && (
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10"
            >
              <MoreHorizontal size={19} />
            </button>
            {menuOpen && (
              <button
                onClick={removePost}
                disabled={busy}
                className="absolute right-0 top-10 z-10 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-rose-500 shadow-xl dark:bg-zinc-900"
              >
                <Trash2 size={16} />
                Delete
              </button>
            )}
          </div>
        )}
      </header>
      <img
        src={post.image || postFallback}
        onError={(event) => {
          event.currentTarget.src = postFallback;
        }}
        alt={post.caption || "SocialSphere post"}
        className="aspect-square w-full object-cover"
      />
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-5">
          <button
            disabled={busy}
            onClick={toggleLike}
            aria-label={liked ? "Unlike post" : "Like post"}
            className={`flex items-center gap-2 text-sm font-semibold ${
              liked ? "text-rose-500" : "text-zinc-600 hover:text-rose-500 dark:text-zinc-300"
            }`}
          >
            <Heart size={24} className={liked ? "fill-current" : ""} />
            {formatCount(likesCount)}
          </button>
          <button
            onClick={() => setCommentOpen(!commentOpen)}
            className="flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-violet-500 dark:text-zinc-300"
          >
            <MessageCircle size={23} />
            {formatCount(commentsCount)}
          </button>
          <Send className="ml-auto text-zinc-400" size={21} />
        </div>
        {post.caption && (
          <p className="mt-4 text-sm leading-6 text-zinc-700 dark:text-zinc-200">
            <span className="mr-2 font-bold text-zinc-950 dark:text-white">@{owner?.username || "user"}</span>
            {post.caption}
          </p>
        )}
        {latestComment && (
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-300">
            <span className="mr-2 font-bold text-zinc-900 dark:text-white">@{user?.username}</span>
            {latestComment}
          </p>
        )}
        {commentOpen && (
          <form onSubmit={addComment} className="mt-4 flex gap-2">
            <input
              value={comment}
              maxLength={300}
              onChange={(event) => setComment(event.target.value)}
              placeholder="Add a comment..."
              className="min-w-0 flex-1 rounded-xl bg-zinc-100 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-violet-400 dark:bg-white/5 dark:text-white"
            />
            <button
              type="submit"
              disabled={busy || !comment.trim()}
              className="rounded-xl px-3 font-bold text-violet-600 disabled:opacity-40 dark:text-violet-300"
            >
              Post
            </button>
          </form>
        )}
      </div>
    </article>
  );
}
