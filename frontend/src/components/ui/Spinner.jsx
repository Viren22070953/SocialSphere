export default function Spinner({ size = "md" }) {
  const sizes = { sm: "h-4 w-4", md: "h-8 w-8", lg: "h-12 w-12" };
  return (
    <span
      className={`${sizes[size]} inline-block animate-spin rounded-full border-2 border-current border-t-transparent`}
      aria-label="Loading"
    />
  );
}
