import { ExternalLink } from "lucide-react";
import { packages } from "@/data/packages";
import { Reveal } from "./Reveal";

export function SampleDemos() {
  return (
    <section className="samples-section" id="sample-demos">
      <Reveal className="section-heading">
        <p className="section-kicker">A CLOSER LOOK AT THE POSSIBILITIES</p>
        <h2>Sample <em>demos</em></h2>
        <p className="section-subtitle" lang="my">
          Package တစ်ခုချင်းစီရဲ့ ဖိတ်စာနမူနာများကို ကြည့်ရှုနိုင်ပါတယ်။
        </p>
      </Reveal>
      <div className="sample-grid">
        {packages.map((packageInfo, index) => (
          <Reveal key={packageInfo.id} delay={index * 0.06}>
            <a
              className="sample-link-card"
              href={packageInfo.sampleUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="sample-number">{packageInfo.number}</span>
              <span className="sample-copy">
                <span className="sample-tier">{packageInfo.name}</span>
                <span className="sample-price">{packageInfo.price}</span>
              </span>
              <span className="sample-link-icon" aria-label={`Open ${packageInfo.name} sample in a new tab`}>
                <ExternalLink size={15} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
