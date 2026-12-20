import Link from "next/link";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[88svh] items-center bg-carbon pt-24">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <p className="label text-earth">404</p>
        <h1 className="display display-xl mt-4 !text-[clamp(2.6rem,9vw,8rem)]">
          Off the <span className="serif-em text-earth">pattern.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-bone/75">That page doesn&apos;t exist or has moved. Let&apos;s get you back to something real.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <LinkButton href="/" variant="bone">
            Back to home
          </LinkButton>
          <LinkButton href="/products" variant="line-bone">
            Browse products
          </LinkButton>
        </div>
        <p className="mt-10 text-sm text-ash">
          Or <Link href="/contact" className="underline underline-offset-4">start a conversation</Link>.
        </p>
      </div>
    </section>
  );
}
