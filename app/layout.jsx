import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata = {
  title: "Anilkumar Patva | Senior QA Engineer",
  description: "Portfolio of Anilkumar Patva — Senior QA Engineer specializing in manual, mobile, web and API testing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
