import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "登录 · ShieldMark",
  description: "ShieldMark 账户登录",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
