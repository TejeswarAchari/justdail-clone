import "./globals.css";
import Navbar from "./navbar/page";
import { inter } from "./fonts";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
