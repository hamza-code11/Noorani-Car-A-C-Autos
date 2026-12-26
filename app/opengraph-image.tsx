import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Noorani Car A/C & Autos";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const icon = await readFile(join(process.cwd(), "app/icon.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#000",
          color: "#fff",
        }}
      >
        <img src={`data:image/png;base64,${icon}`} width={260} height={260} />
        <div style={{ display: "flex", fontSize: 68, marginTop: 40 }}>
          Noorani Car A/C & Autos
        </div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 16, color: "#ef4444" }}>
          Car AC Repair in Karachi
        </div>
      </div>
    ),
    size
  );
}
