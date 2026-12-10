import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { ReactElement } from "react";

/**
 * Shared setup for the generated Open Graph images. `next/og` can't read Tailwind classes or CSS
 * variables, so these files use inline styles and repeat the dark theme's colors here.
 */
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

export const SHARE_COLORS = {
  background: "#0a0c11",
  surface: "#13161f",
  foreground: "#e9ebf1",
  muted: "#9aa2b4",
};

const APP_DIR = path.join(process.cwd(), "src", "app");

const [medium, extraBold, logo] = await Promise.all([
  readFile(path.join(APP_DIR, "fonts", "BricolageGrotesque-Medium.ttf")),
  readFile(path.join(APP_DIR, "fonts", "BricolageGrotesque-ExtraBold.ttf")),
  readFile(path.join(APP_DIR, "icon.svg"), "base64"),
]);

/** The MH logo mark, read from the favicon so there is one source for it. */
export function ShareLogo({ size }: { size: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- next/image doesn't work inside next/og
  return <img src={`data:image/svg+xml;base64,${logo}`} width={size} height={size} alt="" />;
}

export function renderShareImage(element: ReactElement) {
  return new ImageResponse(element, {
    ...SHARE_IMAGE_SIZE,
    fonts: [
      { name: "Bricolage Grotesque", data: medium, weight: 500, style: "normal" },
      { name: "Bricolage Grotesque", data: extraBold, weight: 800, style: "normal" },
    ],
  });
}
