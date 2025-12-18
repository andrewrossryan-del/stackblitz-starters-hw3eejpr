export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#0E0E11",
      color: "white",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial"
    }}>
      <h1 style={{ fontSize: 48, fontWeight: 800, textAlign: "center" }}>
        Build the Show.<br />
        <span style={{ color: "#F5B942" }}>We’ll Handle the Rest.</span>
      </h1>

      <p style={{ maxWidth: 700, textAlign: "center", color: "#b6b6b6", marginTop: 16 }}>
        Concert production for DJs, bands, and festivals —
        from clean club builds to full-scale festival stages.
      </p>

      <div style={{ marginTop: 28 }}>
        <button style={{
          background: "#F5B942",
          color: "black",
          padding: "14px 20px",
          borderRadius: 12,
          fontWeight: 700,
          border: "none"
        }}>
          Builder Coming Online
        </button>
      </div>
    </main>
  );
}
