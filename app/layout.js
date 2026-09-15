import "./globals.css";

export const metadata = {
  title: "Xiaopei Tan",
  description: "Project archive for full-stack web platforms, backend systems, and cloud infrastructure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
