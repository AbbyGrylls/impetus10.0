import "./globals.css";
import Navbar from "./components/Chrome/Navbar";
import TopBar from "./components/Chrome/TopBar";

export const metadata = {
  title: "IMPETUS X | 10th Edition",
  description: "A decade of innovation. A new dimension.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <TopBar />
        {children}
      </body>
    </html>
  );
}
