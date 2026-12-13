import "./globals.css";

export const metadata = {
  title: "Pangasinan Coastal Stories",
  description: "A travel-journal guide to the coast, culture, and natural escapes of Pangasinan."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}