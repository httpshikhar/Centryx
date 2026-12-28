import { Hero } from "@/components/home/Hero";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { Intro } from "@/components/home/Intro";
import { Services } from "@/components/home/Services";
import { SystemStage } from "@/components/home/SystemStage";
import { Work } from "@/components/home/Work";
import { Process } from "@/components/home/Process";
import { Principles } from "@/components/home/Principles";
import { Faq } from "@/components/home/Faq";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <Intro />
      <Services />
      <SystemStage />
      <Work />
      <Process />
      <Principles />
      <Faq />
      <Contact />
    </>
  );
}
