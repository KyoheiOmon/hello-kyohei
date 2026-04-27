import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hello Kyohei",
  description: "Hello Kyohei website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
