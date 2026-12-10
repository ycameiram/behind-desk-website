import { AtAGlance } from "@/components/sections/home/at-a-glance";
import { Hero } from "@/components/sections/home/hero";
import { Services } from "@/components/sections/home/services";
import { TrustBar } from "@/components/sections/home/trust-bar";

/** Homepage: composition only; sections live in components/sections/home. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <AtAGlance />
      <Services />
    </>
  );
}
