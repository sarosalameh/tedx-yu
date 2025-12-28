import Link from "next/link";
import Container from "./Container";

const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "عن TEDxYU" },
  { href: "/speakers", label: "المتحدثين" },
  { href: "/program", label: "البرنامج" },
  { href: "/sponsors", label: "الرعاة" },
  { href: "/team", label: "الفريق" },
  { href: "/faq", label: "FAQ" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-semibold tracking-tight">
          TEDxYU
        </Link>

        <nav className="hidden items-center gap-4 md:flex">
          {nav.map((i) => (
            <Link key={i.href} href={i.href} className="text-sm hover:underline">
              {i.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/register"
          className="rounded-xl bg-black px-4 py-2 text-sm text-white"
        >
          التسجيل
        </Link>
      </Container>
    </header>
  );
}
