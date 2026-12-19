import { Hero } from "@/components/home/Hero";
import { ToolsMarquee } from "@/components/home/ToolsMarquee";
import { SelectedWork } from "@/components/home/SelectedWork";
import { FilmStrip } from "@/components/home/FilmStrip";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { ExperienceList } from "@/components/home/ExperienceList";
import { SkillsGrid } from "@/components/home/SkillsGrid";
import { ContactCta } from "@/components/home/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <ToolsMarquee />
      <SelectedWork />
      <FilmStrip />
      <ProcessSteps />
      <ExperienceList />
      <SkillsGrid />
      <ContactCta />
    </>
  );
}
