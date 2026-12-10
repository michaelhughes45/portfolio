import { siteConfig } from "@/config/site";
import { getAllProjects } from "@/lib/content/projects";
import { renderShareImage, SHARE_COLORS, SHARE_IMAGE_SIZE, ShareLogo } from "@/lib/share-image";

export const alt = `${siteConfig.name}, ${siteConfig.role.toLowerCase()}`;
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderShareImage(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        backgroundColor: SHARE_COLORS.background,
        backgroundImage:
          "radial-gradient(circle at 100% 0%, rgba(143, 130, 255, 0.35), rgba(143, 130, 255, 0) 55%), radial-gradient(circle at 0% 100%, rgba(14, 165, 233, 0.22), rgba(14, 165, 233, 0) 50%)",
        color: SHARE_COLORS.foreground,
        fontWeight: 500,
      }}
    >
      <ShareLogo size={104} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 112, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
          {siteConfig.name}
        </div>
        <div style={{ marginTop: 12, fontSize: 46, color: SHARE_COLORS.muted }}>{siteConfig.role}</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {getAllProjects().map(({ slug, name, accent, accent2 }) => (
          <div
            key={slug}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "12px 24px 12px 18px",
              border: `2px solid ${accent}`,
              borderRadius: 999,
              backgroundColor: SHARE_COLORS.surface,
              fontSize: 28,
            }}
          >
            <div
              style={{
                width: 24,
                height: 24,
                borderRadius: 8,
                backgroundImage: `linear-gradient(135deg, ${accent}, ${accent2})`,
              }}
            />
            {name}
          </div>
        ))}
      </div>
    </div>,
  );
}
