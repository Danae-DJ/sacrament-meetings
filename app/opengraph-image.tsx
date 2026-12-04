import { ImageResponse } from "next/og";

export const alt = "Sacrament Meeting Planner - Greenville Ward";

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
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#556B2F",
          color: "#F5F5DC",
          padding: "60px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 30,
            letterSpacing: 5,
            marginBottom: 30,
            color: "#E8E2C8",
          }}
        >
          GREENVILLE WARD
        </div>

        <div
          style={{
            fontSize: 66,
            fontWeight: 700,
            lineHeight: 1.2,
            maxWidth: 1000,
          }}
        >
          Sacrament Meeting Planner
        </div>

        <div
          style={{
            width: 180,
            height: 5,
            backgroundColor: "#D8CDB8",
            marginTop: 35,
            marginBottom: 30,
          }}
        />

        <div
          style={{
            fontSize: 28,
            color: "#F5F5DC",
          }}
        >
          Organize. Plan. Participate.
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
