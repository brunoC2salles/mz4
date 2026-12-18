import Link from "next/link";
import { copy } from "@/content/pt";

export default function NotFound() {
  const t = copy.notFound;
  return (
    <section className="flex min-h-[100svh] items-center">
      <div className="container-x pt-24">
        <h1 className="max-w-[14ch] text-[clamp(1.8rem,4.6vw,3.8rem)]">{t.title}</h1>
        <p className="mt-6 max-w-[32ch] text-lg text-sand-soft">{t.text}</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            {copy.buttons.goHome}
          </Link>
          <Link href="/pecas" className="btn btn-ghost">
            {copy.buttons.seePieces}
          </Link>
        </div>
      </div>
    </section>
  );
}
