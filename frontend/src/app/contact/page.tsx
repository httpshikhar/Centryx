import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Contact } from "@/components/home/Contact";
import { Faq } from "@/components/home/Faq";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with Centryx about a website, e-commerce store, mobile app, SEO or maintenance project. Offices in Noida, India and Los Angeles, USA.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="We'd love to hear from you."
        description="Have a project idea or need expert support? Tell us a little about it and we will help you turn your vision into a clear, practical next step."
        meta={[
          { label: "Email", value: "hello@centryx.in" },
          { label: "Phone", value: "+91 99903 65764" },
          { label: "Offices", value: "Noida, India · Los Angeles, USA" },
        ]}
      />

      <Contact
        id="contact-form"
        eyebrow="Project enquiry"
        heading="Send us a message."
        intro="Share a few details about what you need. We will follow up to talk through your goals, scope and timing."
      />

      <Faq />
    </>
  );
}
