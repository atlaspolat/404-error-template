// Shared 404 UI. Rendered whenever a route calls notFound(), and served
// with a proper HTTP 404 status code by Next.js.
export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
        gap: "16px",
      }}
    >
      <p
        style={{
          fontSize: "clamp(64px, 18vw, 140px)",
          fontWeight: 800,
          lineHeight: 1,
          margin: 0,
          letterSpacing: "-0.04em",
          background: "linear-gradient(180deg, #fff, #7a7a8c)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        404
      </p>
      <h1 style={{ fontSize: "22px", fontWeight: 600, margin: 0 }}>
        This page doesn&apos;t exist
      </h1>
      <p style={{ maxWidth: "420px", color: "#9a9aa8", margin: 0 }}>
        The page you&apos;re looking for has moved or never existed. There&apos;s
        nothing to see here.
      </p>
    </main>
  );
}
