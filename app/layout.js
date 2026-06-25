export const metadata = {
  title: "404 — Page Not Found",
  // Keep every page in this app out of Google (and other crawlers).
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Belt-and-suspenders: explicit noindex tag in the HTML head. */}
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body
        style={{
          margin: 0,
          fontFamily:
            "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
          background: "#0b0b0f",
          color: "#e9e9ee",
        }}
      >
        {children}
      </body>
    </html>
  );
}
