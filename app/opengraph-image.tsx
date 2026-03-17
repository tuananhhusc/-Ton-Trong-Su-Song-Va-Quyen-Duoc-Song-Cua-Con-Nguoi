import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Nghiên Cứu Giáo Huấn Công Giáo Về Sự Sống";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#fafaf9",
          color: "#1f2937",
          fontFamily: "Georgia, serif",
          padding: "56px 64px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 14% 24%, rgba(176,141,87,0.16), transparent 34%), radial-gradient(circle at 85% 18%, rgba(75,46,131,0.16), transparent 35%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -180,
            bottom: -260,
            width: 520,
            height: 520,
            borderRadius: "50%",
            border: "1px solid rgba(176,141,87,0.36)",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              border: "1px solid rgba(176,141,87,0.6)",
              borderRadius: 999,
              padding: "8px 16px",
              color: "#3a2268",
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            Nghiên Cứu Học Thuật Công Giáo
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 980 }}>
            <h1
              style={{
                margin: 0,
                color: "#3a2268",
                fontSize: 66,
                lineHeight: 1.15,
                fontWeight: 700,
              }}
            >
              Nghiên Cứu Giáo Huấn Công Giáo Về Sự Sống
            </h1>
            <p style={{ margin: 0, fontSize: 30, lineHeight: 1.4, color: "#1f2937" }}>
              Bản dài học thuật với mục lục động, chú thích nguồn và trải nghiệm đọc tối ưu.
            </p>
          </div>

          <div style={{ color: "#8a6a3d", fontSize: 24, fontWeight: 600 }}>
            quensongcualoainguoi
          </div>
        </div>
      </div>
    ),
    size,
  );
}
