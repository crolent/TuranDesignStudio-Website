import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import Approach from "@/components/Approach";
import ReportForm from "@/components/ReportForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhatWeDo />
        <Approach />
        <ReportForm />
      </main>
      <Footer />
    </>
  );
}
