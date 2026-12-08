import type { Metadata } from "next";
import { MosaicDecoration } from "../components/mosaic-decoration";
import { SiteNavigation } from "../components/site-navigation";
import { WorkTimeline } from "../components/work-timeline";
import { pages, projects } from "../data/work";
import { createPageMetadata } from "../seo";

export const metadata: Metadata = createPageMetadata("works");

export default function WorksPage() {
  return (
    <main className="interior-page" id="top">
      <div className="desktop-canvas">
        <SiteNavigation sticky />
        <div className="content-stack">
          <section className="timeline-section" aria-labelledby="works-heading">
            <header className="content-section-heading">
              <h1 id="works-heading">Selected Work &amp; Projects</h1>
              <p>My featured works and team projects</p>
            </header>
            <WorkTimeline initiallyExpanded items={projects} projects />
          </section>

          <section className="timeline-section" id="pages" aria-labelledby="pages-heading">
            <header className="content-section-heading">
              <h2 id="pages-heading">Pages</h2>
              <p>Legacy or hidden pages from around my website<br />Be weary of mobile compatability issues on some pages</p>
            </header>
            <WorkTimeline headingLevel={3} initiallyExpanded items={pages} projects />
          </section>

          <a className="back-to-top" href="#top">
            Back to top
          </a>
        </div>

        <MosaicDecoration className="footer-mosaic" variant="footer" />
      </div>
    </main>
  );
}
