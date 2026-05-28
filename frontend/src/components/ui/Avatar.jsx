import { avatarFallback } from "../../utils/images";

export default function Avatar({ src, username, className = "h-11 w-11" }) {
  return (
    <img
      src={src || avatarFallback(username)}
      alt={`${username || "User"} profile`}
      onError={(event) => {
        event.currentTarget.src = avatarFallback(username);
      }}
      className={`${className} shrink-0 rounded-full object-cover ring-2 ring-white dark:ring-zinc-900`}
    />
  );
}
