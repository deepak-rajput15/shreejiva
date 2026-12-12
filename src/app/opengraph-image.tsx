import { ImageResponse } from "next/og";

export const alt = "Shreejiva Enterprises — Pure A2 Gir Cow Vedic Bilona Ghee";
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
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #101914 0%, #1B2B21 55%, #2B2214 100%)",
          color: "#FAF6EE",
          border: "8px solid #C68B28",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: 22,
              letterSpacing: "0.22em",
              color: "#E8BA5A",
              textTransform: "uppercase",
            }}
          >
            SHREEJIVA ENTERPRISES
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#E8BA5A",
              border: "1px solid rgba(232, 186, 90, 0.45)",
              padding: "8px 20px",
              borderRadius: "999px",
            }}
          >
            NABL Lab Tested • FSSAI Certified
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "880px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#FAF6EE",
            }}
          >
            Sacred Vedic Bilona A2 Gir Cow Ghee
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: "#DFD5C2",
            }}
          >
            Churned from whole cultured curd with a wooden mathani. 30L A2 milk per litre of golden danedar purity.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(232, 186, 90, 0.3)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#E8BA5A",
          }}
        >
          <span>Retail Jars • Bulk & HoReCa • Temple & Corporate Gifting</span>
          <span>shreejiva.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
