import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Plagiarism Checker — Detect AI-Generated Student Assignments",
  description: "Scan student submissions for AI-generated content using multiple detection algorithms. Built for teachers and educational institutions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="62c7ea31-eba4-425b-812f-87ccb2ec2095"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
