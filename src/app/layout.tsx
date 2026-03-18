import type { Metadata } from "next";

import { TasksProvider } from "@/components/providers/tasks-provider";
import { getCurrentSession } from "@/lib/auth";

import "./globals.css";

export const metadata: Metadata = {
  title: "lui dijital Operasyon Merkezi",
  description:
    "Dijital reklam ajansları için operasyon ve müşteri onay platformu",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getCurrentSession();

  return (
    <html lang="tr">
      <body>
        <TasksProvider session={session}>{children}</TasksProvider>
      </body>
    </html>
  );
}
