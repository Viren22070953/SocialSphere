const avatarPalette = ["#7357ff", "#fa4ca0", "#22c4d5", "#ff904d"];

export function avatarFallback(username = "SocialSphere") {
  const letter = username.charAt(0).toUpperCase() || "S";
  const color = avatarPalette[username.length % avatarPalette.length];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
      <rect width="180" height="180" rx="90" fill="${color}" />
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
        fill="white" font-family="Arial" font-size="76" font-weight="700">${letter}</text>
    </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const postFallback =
  "data:image/svg+xml," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800">
      <defs>
        <linearGradient id="g" x2="1" y2="1">
          <stop stop-color="#7357ff" />
          <stop offset=".52" stop-color="#fa4ca0" />
          <stop offset="1" stop-color="#ffad5a" />
        </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#g)" />
      <circle cx="650" cy="150" r="120" fill="white" opacity=".12" />
      <circle cx="100" cy="660" r="180" fill="white" opacity=".12" />
      <text x="50%" y="50%" text-anchor="middle" fill="white"
        font-family="Arial" font-size="46" font-weight="700">SocialSphere</text>
    </svg>`);
