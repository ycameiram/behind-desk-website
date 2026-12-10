import { Hero } from "@/components/sections/home/hero";
import { TrustBar } from "@/components/sections/home/trust-bar";

/** Homepage: composition only; sections live in components/sections/home. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
    </>
  );
}
