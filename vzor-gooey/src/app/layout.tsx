import "./globals.css";

export const metadata = {
  title: "VZOR — Creative Collective",
  description: "Minimal landing with morphing statement on pure black.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
