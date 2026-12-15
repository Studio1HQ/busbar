/* getbusbar.com landing page: same section order and markup as the live site. */
import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import BandOneEndpoint from "@/components/landing/BandOneEndpoint";
import Adopt from "@/components/landing/Adopt";
import BandSovereignty from "@/components/landing/BandSovereignty";
import WhatItDoes from "@/components/landing/WhatItDoes";
import NoModelList from "@/components/landing/NoModelList";
import OneEndpoint from "@/components/landing/OneEndpoint";
import OneProvider from "@/components/landing/OneProvider";
import ReliabilityFirst from "@/components/landing/ReliabilityFirst";
import Hooks from "@/components/landing/Hooks";
import Quickstart from "@/components/landing/Quickstart";
import Faq from "@/components/landing/Faq";
import Cta from "@/components/landing/Cta";
import Trust from "@/components/landing/Trust";
import Footer from "@/components/landing/Footer";
import Behaviors from "@/components/landing/Behaviors";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="sep" aria-hidden="true" />
        <BandOneEndpoint />
        <div className="sep" aria-hidden="true" />
        <Adopt />
        <div className="sep" aria-hidden="true" />
        <BandSovereignty />
        <div className="sep" aria-hidden="true" />
        <WhatItDoes />
        <div className="sep" aria-hidden="true" />
        <NoModelList />
        <div className="sep" aria-hidden="true" />
        <OneEndpoint />
        <div className="sep" aria-hidden="true" />
        <OneProvider />
        <div className="sep" aria-hidden="true" />
        <ReliabilityFirst />
        <div className="sep" aria-hidden="true" />
        <Hooks />
        <div className="sep" aria-hidden="true" />
        <Quickstart />
        <div className="sep" aria-hidden="true" />
        <Trust />
        <div className="sep" aria-hidden="true" />
        <Faq />
        <div className="sep" aria-hidden="true" />
        <Cta />
        <div className="sep" aria-hidden="true" />
      </main>
      <Footer />
      <Behaviors />
    </>
  );
}
