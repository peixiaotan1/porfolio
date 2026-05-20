import "./globals.css";

export const metadata = {
  title: "Xiaopei Tan",
  description: "Project archive for AI tooling, systems software, and full-stack infrastructure.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
