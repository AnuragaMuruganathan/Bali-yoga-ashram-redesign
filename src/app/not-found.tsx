import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-var(--chrome-h))] items-center overflow-hidden bg-navy py-12 text-white">
      <Image src="/images/gallery/g-001.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-30" />
      <div className="container-x">
        <p className="text-[clamp(6rem,20vw,16rem)] leading-none font-bold text-apricot">404</p>
        <h1 className="h-section mt-2">This path wandered off</h1>
        <p className="lead mt-4 text-white/75">Let&apos;s get you back on the mat.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">Go home</Link>
          <Link href="/#courses" className="btn btn-ghost-light">View courses</Link>
        </div>
      </div>
    </section>
  );
}
