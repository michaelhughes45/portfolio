import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getAllProjects, getProject } from "@/lib/content/projects";
import { renderShareImage, SHARE_IMAGE_SIZE, ShareLogo } from "@/lib/share-image";

export const alt = `Project case study by ${siteConfig.name}`;
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjects().map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return renderShareImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        // The dark layer keeps white text readable on light accent colors.
        backgroundImage: `linear-gradient(rgba(10, 12, 17, 0.5), rgba(10, 12, 17, 0.5)), linear-gradient(135deg, ${project.accent}, ${project.accent2})`,
        color: "#ffffff",
        fontWeight: 500,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontSize: project.name.length > 18 ? 84 : 116,
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          {project.name}
        </div>
        <div style={{ marginTop: 24, maxWidth: 980, fontSize: 40, lineHeight: 1.3 }}>{project.tagline}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32 }}>
          <ShareLogo size={56} />
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {project.chips.slice(0, 3).map((chip) => (
            <div
              key={chip}
              style={{
                padding: "10px 22px",
                border: "2px solid rgba(255, 255, 255, 0.35)",
                borderRadius: 999,
                backgroundColor: "rgba(10, 12, 17, 0.35)",
                fontSize: 26,
              }}
            >
              {chip}
            </div>
          ))}
        </div>
      </div>
    </div>,
  );
}
