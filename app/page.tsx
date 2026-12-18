/* getbusbar.com landing page, v2 UI. Same copy and section order as the live site. */
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Capabilities from "@/components/site/Capabilities";
import {
  StatementEndpoint, StatementSovereignty, Adopt, NoModelList, OneEndpoint, OneProvider,
  Reliability, Hooks, Quickstart, Trust, Faq, Cta, Footer,
} from "@/components/site/Sections";
import Behaviors from "@/components/landing/Behaviors";
import Motion from "@/components/landing/Motion";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <StatementEndpoint />
        <Adopt />
        <StatementSovereignty />
        <Capabilities />
        <NoModelList />
        <OneEndpoint />
        <OneProvider />
        <Reliability />
        <Hooks />
        <Quickstart />
        <Trust />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <Behaviors />
      <Motion />
    </>
  );
}
