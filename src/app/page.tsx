/**
 * Home — built to be read by a recruiter in under a minute.
 *
 * 1. Hero           who, what, available when (+ CV)
 * 2. Impact         four numbers — same as CV, GitHub README and LinkedIn
 * 3. Selected work  the four projects from the CV, in the same order
 * 4. Experience     Annassim2 · Yzy Digital · Yazaki Morocco
 * 5. More projects  compact index of everything else
 * 6. About          short story + how I work
 * 7. Skills         same groups as the CV
 * 8. Certifications
 * 9. Kind words   messages from professors & friends (moderated)
 * 10. Contact
 *
 * Navigation: top bar + the floating star menu (StarMenu).
 * Every fact lives in src/data/profile.ts and src/data/projects.ts.
 */

import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/home/Impact";
import { StarMenu } from "@/components/home/StarMenu";

const SelectedWork   = dynamic(() => import("@/components/home/SelectedWork").then((m) => m.SelectedWork));
const Experience     = dynamic(() => import("@/components/home/Experience").then((m) => m.Experience));
const MoreWork       = dynamic(() => import("@/components/home/MoreWork").then((m) => m.MoreWork));
const About          = dynamic(() => import("@/components/home/About").then((m) => m.About));
const Skills         = dynamic(() => import("@/components/home/Skills").then((m) => m.Skills));
const Certifications = dynamic(() => import("@/components/home/Certifications").then((m) => m.Certifications));
const Messages       = dynamic(() => import("@/components/home/Messages").then((m) => m.Messages));
const Contact        = dynamic(() => import("@/components/sections/Contact").then((m) => m.Contact));
const Footer         = dynamic(() => import("@/components/sections/Footer").then((m) => m.Footer));

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex min-h-screen flex-col overflow-x-hidden">
        <Hero />
        <Impact />
        <SelectedWork />
        <Experience />
        <MoreWork />
        <About />
        <Skills />
        <Certifications />
        <Messages />
        <Contact />
        <Footer />
      </main>
      <StarMenu />
    </>
  );
}
