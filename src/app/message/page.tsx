import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MessageForm } from "@/components/home/MessageForm";

export const metadata: Metadata = {
  title: "Leave a message for Lamiae",
  description: "Taught, supervised or worked with Lamiae El Jabri? Leave a few words for her portfolio.",
};

/** Short link to share with professors and friends: /message */
export default function MessagePage() {
  return (
    <main id="main-content" className="min-h-screen py-16 lg:py-24">
      <div className="mx-auto w-full max-w-2xl px-[var(--section-px)]">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[var(--txt-muted)] hover:text-accent">
          <ArrowLeft size={15} aria-hidden="true" /> Lamiae El Jabri — portfolio
        </Link>
        <h1 className="mt-10 font-serif text-foreground" style={{ fontSize: "var(--text-h1)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
          A few words <em className="text-accent">for Lamiae.</em>
        </h1>
        <p className="mt-5 mb-10 text-[var(--txt-muted)] leading-relaxed text-[1.05rem]">
          I&apos;m applying for my end-of-studies internship (PFE). If you have taught me, supervised me, or built
          something with me, a short message on how I work would help a lot. Merci !
          <br />
          <span className="text-sm">Your message appears on my portfolio after I read it.</span>
        </p>
        <MessageForm />
      </div>
    </main>
  );
}
