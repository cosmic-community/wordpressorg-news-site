import { ImageResponse } from "next/og";

/** Renders the letter-mark as a square PNG. Keep the shapes in sync with app/icon.svg. */
export function renderIcon(size: number): ImageResponse {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%" }}>
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64">
          <rect width="64" height="64" rx="12" fill="#3858E9" />
          <path
            d="M10 18H18L23 35.5L28.5 18H35.5L41 35.5L46 18H54L45 46H37.5L32 28.5L26.5 46H19Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}