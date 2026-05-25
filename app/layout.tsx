import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Resume ATS Bypass Checker — Test If Your Resume Passes ATS Filters",
  description: "Scan your resume against common ATS systems to identify formatting issues, missing keywords, and rejection risks. Get an instant compatibility score."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6d298c97-fd41-43f3-afe8-6c124b45f181"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
