import { Sparkles, UsersRound } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { feedApi } from "../api/feedApi";
import PostCard from "../components/post/PostCard";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import PageLoader from "../components/ui/PageLoader";
import { useToast } from "../hooks/useToast";
import { getErrorMessage } from "../utils/error";
import { useDispatch } from "react-redux";
import { openCreatePost } from "../store/uiSlice";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const dispatch = useDispatch();

  const loadFeed = useCallback(async () => {
    try {
      const response = await feedApi.home();
      setPosts(response.data.posts || []);
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not load your feed."));
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadFeed();
    window.addEventListener("socialsphere:post-created", loadFeed);
    return () => window.removeEventListener("socialsphere:post-created", loadFeed);
  }, [loadFeed]);

  if (loading) return <PageLoader message="Gathering your home feed..." />;

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(0,620px)_300px] xl:justify-center">
      <section className="space-y-5">
        <div className="flex items-center justify-between px-1">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-violet-500">
              <Sparkles size={14} /> Your orbit
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-zinc-950 dark:text-white">Home feed</h1>
          </div>
        </div>
        {posts.length === 0 ? (
          <EmptyState
            icon={UsersRound}
            title="Your feed is warming up"
            description="Follow creators to see their latest moments here, or set the vibe with your own first post."
            action={<Button onClick={() => dispatch(openCreatePost())}>Create a post</Button>}
          />
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} onDelete={(id) => setPosts((items) => items.filter((item) => item._id !== id))} />
          ))
        )}
      </section>
      <aside className="hidden xl:block">
        <div className="glass-panel sticky top-24 rounded-[2rem] p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-500">SocialSphere</p>
          <h2 className="mt-3 text-xl font-black text-zinc-950 dark:text-white">Create your circle</h2>
          <p className="mt-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            Search usernames above, follow people you love, and their posts will land right here.
          </p>
          <div className="mt-6 rounded-2xl bg-violet-500/8 p-4 text-sm font-semibold text-violet-700 dark:text-violet-300">
            Tip: explore fresh posts to discover new creators.
          </div>
        </div>
      </aside>
    </div>
  );
}
