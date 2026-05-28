import { Grid3X3, Settings2, UserPlus, UsersRound } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { authApi } from "../api/authApi";
import { feedApi } from "../api/feedApi";
import { userApi } from "../api/userApi";
import ConnectionsModal from "../components/modals/ConnectionsModal";
import EditProfileModal from "../components/modals/EditProfileModal";
import PostGrid from "../components/post/PostGrid";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import EmptyState from "../components/ui/EmptyState";
import PageLoader from "../components/ui/PageLoader";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { clearUser, updateUser } from "../store/authSlice";
import { getErrorMessage } from "../utils/error";
import { formatCount } from "../utils/format";

const idOf = (item) => (typeof item === "object" ? item?._id : item);

export default function ProfilePage() {
  const { username } = useParams();
  const { user: currentUser } = useAuth();
  const myId = currentUser?._id || currentUser?.id;
  const isOwnRoute = !username || username === currentUser?.username;
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [connectionType, setConnectionType] = useState("");
  const toast = useToast();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const profileResponse = isOwnRoute ? await userApi.getMe() : await userApi.getByUsername(username);
      const nextProfile = profileResponse.data.user;
      setProfile(nextProfile);
      const exploreResponse = await feedApi.explore();
      setPosts((exploreResponse.data.posts || []).filter((post) => idOf(post.user) === nextProfile._id));
      if (isOwnRoute) dispatch(updateUser(nextProfile));
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not load this profile."));
    } finally {
      setLoading(false);
    }
  }, [dispatch, isOwnRoute, toast, username]);

  useEffect(() => {
    load();
    window.addEventListener("socialsphere:post-created", load);
    return () => window.removeEventListener("socialsphere:post-created", load);
  }, [load]);

  if (loading) return <PageLoader message="Opening profile..." />;
  if (!profile) return <EmptyState icon={UsersRound} title="Profile not found" description="This account could not be loaded." />;

  const following = (currentUser?.following || []).some((item) => idOf(item) === profile._id);

  const toggleFollow = async () => {
    setBusy(true);
    try {
      if (following) {
        await userApi.unfollow(profile._id);
        dispatch(updateUser({ following: (currentUser.following || []).filter((item) => idOf(item) !== profile._id) }));
        setProfile({ ...profile, followers: (profile.followers || []).filter((item) => idOf(item) !== myId) });
        toast.success(`Unfollowed @${profile.username}.`);
      } else {
        await userApi.follow(profile._id);
        dispatch(updateUser({ following: [...(currentUser.following || []), profile._id] }));
        setProfile({ ...profile, followers: [...(profile.followers || []), myId] });
        toast.success(`You are following @${profile.username}.`);
      }
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not update follow status."));
    } finally {
      setBusy(false);
    }
  };

  const deleteAccount = async () => {
    if (!window.confirm("Delete your SocialSphere account permanently?")) return;
    try {
      await userApi.deleteProfile();
      await authApi.logout();
      dispatch(clearUser());
      navigate("/register");
      toast.success("Your account was deleted.");
    } catch (error) {
      toast.error(getErrorMessage(error, "Could not delete your account."));
    }
  };

  return (
    <section className="mx-auto max-w-4xl">
      <div className="glass-panel rounded-[2rem] p-5 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <Avatar src={profile.profile} username={profile.username} className="h-24 w-24 sm:h-32 sm:w-32" />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-black tracking-tight text-zinc-950 dark:text-white">@{profile.username}</h1>
              {isOwnRoute ? (
                <Button onClick={() => setEditOpen(true)} variant="secondary" className="py-2">
                  <Settings2 size={16} /> Edit profile
                </Button>
              ) : (
                <Button loading={busy} onClick={toggleFollow} className="py-2">
                  <UserPlus size={16} /> {following ? "Following" : "Follow"}
                </Button>
              )}
            </div>
            <div className="my-5 flex gap-7 text-sm">
              <Stat value={posts.length} label="posts" />
              <Stat
                value={profile.followers?.length || 0}
                label="followers"
                onClick={isOwnRoute ? () => setConnectionType("followers") : undefined}
              />
              <Stat
                value={profile.following?.length || 0}
                label="following"
                onClick={isOwnRoute ? () => setConnectionType("following") : undefined}
              />
            </div>
            <p className="max-w-xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {profile.bio || "Sharing moments in my sphere."}
            </p>
          </div>
        </div>
        {isOwnRoute && (
          <button onClick={deleteAccount} className="mt-6 text-xs font-semibold text-zinc-400 hover:text-rose-500">
            Delete account
          </button>
        )}
      </div>
      <div className="mb-5 mt-9 flex items-center gap-2 border-b border-zinc-200 pb-4 text-sm font-bold uppercase tracking-[0.2em] text-zinc-500 dark:border-white/10">
        <Grid3X3 size={17} />
        Posts
      </div>
      {posts.length > 0 ? (
        <PostGrid posts={posts} />
      ) : (
        <EmptyState
          icon={Grid3X3}
          title="No visible posts yet"
          description={isOwnRoute ? "Share a photo to start building your grid." : "This creator has no posts in explore right now."}
        />
      )}
      {isOwnRoute && (
        <>
          <EditProfileModal open={editOpen} onClose={() => setEditOpen(false)} user={profile} onUpdated={setProfile} />
          <ConnectionsModal open={Boolean(connectionType)} onClose={() => setConnectionType("")} type={connectionType} />
        </>
      )}
    </section>
  );
}

function Stat({ value, label, onClick }) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag onClick={onClick} className="flex gap-1.5 text-zinc-600 dark:text-zinc-300">
      <strong className="text-zinc-950 dark:text-white">{formatCount(value)}</strong>
      {label}
    </Tag>
  );
}
