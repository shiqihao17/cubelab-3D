import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CubeLab 3D / 魔方实验室",
  description: "原创 3D 魔方学习与公式动画工具"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
