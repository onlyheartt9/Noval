import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import "tldraw/tldraw.css";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import "@ant-design/v5-patch-for-react-19";
import Providers from "@/components/SupabaseProvider/Providers";
import { headers } from "next/headers";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "Next.js and Supabase Starter Kit",
  description: "The fastest way to build apps with Next.js and Supabase",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
  ...params
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const headersList = await headers();
  const host = headersList.get("host");
  const pathname = headersList.get("referer")?.split(host || "")[1];
  const data1 = {
    host:headersList.get("host"),
    referer:headersList.get("referer"),
    pathname:headersList.get("pathname"),
    search:headersList.get("search"),
    hash:headersList.get("hash"),
    origin:headersList.get("origin"),
    protocol:headersList.get("protocol"),
  }

  // const pathname = request.nextUrl.pathname
  if (error || !data?.claims) {
    console.log("error", data1);
    // const aaa = await params();
    if (pathname !== "/auth/login") {
      // redirect("/auth/login");
    }
  }
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Providers>{children}</Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
