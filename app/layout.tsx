
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "IMPETUS X | 10th Edition",
  description: "A decade of innovation. A new dimension.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
          <Navbar/>
        {children}
      </body>
    </html>
  );
}
