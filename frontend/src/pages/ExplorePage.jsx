import { Compass } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { feedApi } from "../api/feedApi";
import PostGrid from "../components/post/PostGrid";
import EmptyState from "../components/ui/EmptyState";
import PageLoader from "../components/ui/PageLoader";
import { useToast } from "../hooks/useToast";
import { getErrorMessage } from "../utils/error";

export default function ExplorePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();

  const load = useCallback(async () => {
    try {
      const response = await feedApi.explore();
      setPosts(response.data.posts || []);
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not load explore posts."));
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
    window.addEventListener("socialsphere:post-created", load);
    return () => window.removeEventListener("socialsphere:post-created", load);
  }, [load]);

  if (loading) return <PageLoader message="Finding fresh posts..." />;

  return (
    <section className="mx-auto max-w-4xl">
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-fuchsia-500">
        <Compass size={14} /> Discover
      </p>
      <div className="mb-8 mt-2 flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-white">Explore</h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Trending energy from across the sphere.</p>
        </div>
      </div>
      {posts.length === 0 ? (
        <EmptyState icon={Compass} title="Nothing to explore yet" description="The first shared moment will show up here." />
      ) : (
        <PostGrid posts={posts} />
      )}
    </section>
  );
}
