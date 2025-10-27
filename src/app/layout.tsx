import { Navbar } from "@/components/navbar";
import { siteConfig } from "@/config/site";
import Providers from "@/providers";
import "@/styles/globals.css";
import { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  icons: {
    icon: "/favicon.ico",
  },
};
import { Geist } from "next/font/google";

const geistFont = Geist({
  subsets: ["latin"],
});
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html suppressHydrationWarning lang="en" className={geistFont.className}>
      <head />
      <body className="min-h-screen text-foreground bg-background font-sans antialiased bg-[linear-gradient(90deg,rgba(255,255,255,0.02)_2px,transparent_2px),linear-gradient(rgba(255,255,255,0.02)_2px,transparent_2px)] bg-[length:80px_80px]">
        <Providers>
          {/* <div className="relative w-full h-screen overflow-hidden bg-[linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:80px_80px]"> */}
          <div className="fixed blur-[100px] opacity-[0.18] mix-blend-screen rounded-full bg-[rgba(0,200,255,0.4)] w-[400px] h-[400px] top-[30%] left-[-5%]" />
          <div className="fixed blur-[100px] opacity-[0.18] mix-blend-screen rounded-full bg-[rgba(0,255,150,.4)] w-[400px] h-[400px] bottom-0 left-[20%]" />
          <div className="fixed blur-[100px] opacity-[0.18] mix-blend-screen rounded-full bg-[rgba(255,0,150,.4)] w-[400px] h-[400px] bottom-[5%] right-[-10%]" />
          <div className="fixed blur-[100px] opacity-[0.18] mix-blend-screen rounded-full bg-[rgba(255,255,0,.4)] w-[400px] h-[400px] top-[-5%] right-[15%]" />
          <div className="fixed blur-[100px] opacity-[0.18] mix-blend-screen rounded-full bg-[rgba(255,150,0,.4)] w-[400px] h-[400px] top-[10%] left-[30%]" />
          <div className="fixed blur-[100px] opacity-[0.18] mix-blend-screen rounded-full bg-[rgba(150,0,255,.4)] w-[400px] h-[400px] bottom-[10%] right-[15%]" />
          <div
            className="fixed-0 inset-0 bg-grid-sm"

            // style={{
            //   backgroundImage:
            //     "linear-gradient(90deg, rgba(255, 255, 255, .02) 1px, transparent 1px) linear-gradient(rgba(255, 255, 255, .02) 1px, transparent 1px)",
            //   backgroundSize: "80px 80px",
            // }}
          />
          {/* </div> */}
          <div className="relative flex flex-col h-screen">
            <Navbar />
            <main className="container mx-auto max-w-7xl pt-16 px-6 flex-grow">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
