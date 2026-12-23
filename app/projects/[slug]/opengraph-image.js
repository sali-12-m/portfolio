import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/lib/projects";

export const alt = "Project case study preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug).catch(() => null);

  const title = project?.title || "Portfolio Project";
  const category = project?.category || "Web";
  const summary =
    project?.summary || "Case study, architecture notes, and technical takeaways.";
  const tags = (project?.techStack || []).slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0f172a 0%, #115e59 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#99f6e4",
              fontWeight: 700,
            }}
          >
            {category}
          </span>
          <span style={{ fontSize: 24, color: "#cbd5e1", fontWeight: 600 }}>
            SM.
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1.1 }}>
            {title}
          </div>
          <div style={{ fontSize: 28, color: "#cbd5e1", maxWidth: 960, lineHeight: 1.35 }}>
            {summary}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: "10px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.14)",
                fontSize: 20,
                color: "#f1f5f9",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    ),
    size
  );
}