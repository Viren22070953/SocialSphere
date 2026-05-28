import { Heart, MessageCircle } from "lucide-react";
import { postFallback } from "../../utils/images";

export default function PostGrid({ posts }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
      {posts.map((post, index) => (
        <figure
          key={post._id}
          className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl ${index === 0 ? "col-span-2 row-span-2 sm:col-span-1 sm:row-span-1" : ""}`}
        >
          <img
            src={post.image || postFallback}
            onError={(event) => {
              event.currentTarget.src = postFallback;
            }}
            alt={post.caption || "SocialSphere explore post"}
            className="aspect-square h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <figcaption className="absolute inset-0 flex items-center justify-center gap-5 bg-zinc-950/45 text-sm font-bold text-white opacity-0 transition group-hover:opacity-100">
            <span className="flex items-center gap-1.5">
              <Heart size={19} className="fill-white" />
              {post.likesCount || 0}
            </span>
            <span className="flex items-center gap-1.5">
              <MessageCircle size={19} className="fill-white" />
              {post.commentsCount || 0}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
