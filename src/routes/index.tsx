import { createFileRoute } from "@tanstack/react-router";

import { Loader } from "@/components/site/Loader";
import { Cursor } from "@/components/site/Cursor";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { BrandStatement, ScrollStory } from "@/components/site/Story";
import { Services } from "@/components/site/Services";
import { SysioxLab } from "@/components/site/SysioxLab";
import { WhySysiox, Process } from "@/components/site/WhyProcess";

import { BigCTA, About, BrandPhilosophy } from "@/components/site/Statements";
import { Contact, EnquiryForm } from "@/components/site/Contact";
import { Footer, MobileFixedCTA } from "@/components/site/Footer";

const TITLE = "SYSIOX — We Build What's Next.";
const DESCRIPTION =
  "SYSIOX builds apps, websites, CRM platforms, web applications, networking solutions, digital marketing experiences and modern digital products.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "SYSIOX",
          description: DESCRIPTION,
          email: "adminsysiox@gmail.com",
          slogan: "Imagine. Innovate. Implement.",
          telephone: "+91-6381586863",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Loader />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <BrandStatement />
        <ScrollStory />
        <Services />
        <SysioxLab />
        <WhySysiox />
        <Process />
        
        <BigCTA />
        <About />
        <BrandPhilosophy />
        <Contact />
        <EnquiryForm />
      </main>
      <Footer />
      <div className="h-20 lg:hidden" />
      <MobileFixedCTA />
    </>
  );
}
