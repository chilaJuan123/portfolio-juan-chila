import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Juan Carlos Chila Rodríguez – Ingeniero de Sistemas | Full-Stack, Datos & Seguridad";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.18), transparent 45%), radial-gradient(circle at 15% 85%, rgba(59, 130, 246, 0.14), transparent 45%)",
          padding: "64px",
          fontFamily: "sans-serif",
          border: "1px solid #27272a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#10b981",
            }}
          />
          <span
            style={{
              color: "#34d399",
              fontSize: "20px",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Portafolio Profesional & Arquitectura (ES / EN)
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h1
            style={{
              color: "#fafafa",
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.1,
              margin: 0,
            }}
          >
            Juan Carlos Chila Rodríguez
          </h1>
          <p
            style={{
              color: "#a1a1aa",
              fontSize: "30px",
              margin: 0,
              lineHeight: 1.4,
            }}
          >
            Ingeniero de Sistemas · Full-Stack, Ingeniería de Datos & Seguridad desde el Diseño
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272a",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", gap: "14px" }}>
            {["Next.js 16", "TypeScript", "Python / Polars", "SQL", "DevSecOps"].map(
              (tech) => (
                <span
                  key={tech}
                  style={{
                    backgroundColor: "#18181b",
                    color: "#e4e4e7",
                    border: "1px solid #3f3f46",
                    padding: "8px 18px",
                    borderRadius: "9999px",
                    fontSize: "20px",
                  }}
                >
                  {tech}
                </span>
              )
            )}
          </div>
          <span style={{ color: "#71717a", fontSize: "20px" }}>
            jchila.dev
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}