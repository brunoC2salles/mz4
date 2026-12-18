import type { Metadata } from "next";
import "./prototipos.css";

export const metadata: Metadata = {
  title: "Protótipos | MZ4 Ateliê",
  robots: { index: false, follow: false },
};

export default function PrototiposLayout({ children }: { children: React.ReactNode }) {
  return children;
}
