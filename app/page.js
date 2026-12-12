import HeroSplash from "@/components/home/HeroSplash";
import SuiteHero from "@/components/home/SuiteHero";
import ConnectedSuite from "@/components/home/ConnectedSuite";
import MissionStatement from "@/components/home/MissionStatement";
import SupportUs from "@/components/home/SupportUs";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/Footer";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "WorshipBuddy | Free Church Software from a 501(c)(3) Nonprofit",
  description:
    "Free church software from WorshipBuddy, a 501(c)(3) nonprofit: church management, worship setlists, lyric presentation, and a Bible app. No ads, free forever.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HeroSplash />
      <SuiteHero />
      <ConnectedSuite />
      <MissionStatement />
      <SupportUs />
      <FinalCTA />
      <Footer />
    </>
  );
}
