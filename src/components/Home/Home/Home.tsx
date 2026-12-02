import { PageSection } from "../PageSection";
import { GenomeEnhancements } from "../../ui/GenomeEnhancements";

export function Home() {
  return (
    <div>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <PageSection />
        </div>
      </div>
      <GenomeEnhancements />
    </div>
  );
}
