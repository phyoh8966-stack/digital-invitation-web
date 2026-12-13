import { Check, Minus } from "lucide-react";
import { comparisonFeatures, packages } from "@/data/packages";
import { Reveal } from "./Reveal";

function FeatureValue({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="table-check" size={17} aria-label="Included" />;
  if (value === false) return <Minus className="table-minus" size={17} aria-label="Not included" />;
  return <span className="table-value">{value}</span>;
}

export function ComparisonTable() {
  return (
    <section className="comparison-section" id="compare">
      <Reveal className="section-heading">
        <p className="section-kicker">AT A GLANCE</p>
        <h2>Find your perfect <em>fit</em></h2>
        <p className="section-subtitle" lang="my">Package တစ်ခုချင်းစီရဲ့ ပါဝင်မှုများကို နှိုင်းယှဉ်ကြည့်ပါ။</p>
      </Reveal>
      <Reveal>
        <div className="comparison-shell">
          <div className="comparison-scroll" role="region" aria-label="Package feature comparison" tabIndex={0}>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th scope="col" className="feature-heading">Included features</th>
                  {packages.map((item) => (
                    <th scope="col" key={item.id} className={item.highlight ? "table-highlight" : ""}>
                      <span>
                        {item.name}
                        {item.platform === "canva" && (
                          <span style={{ display: "block", fontSize: "0.65rem", letterSpacing: "0.08em", opacity: 0.75 }}>
                            CANVA EDITION
                          </span>
                        )}
                      </span>
                      <small>{item.price}</small>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature) => (
                  <tr key={feature.name}>
                    <th scope="row">{feature.name}</th>
                    {feature.values.map((value, index) => (
                      <td key={`${feature.name}-${index}`} className={packages[index].highlight ? "table-highlight" : ""}>
                        <FeatureValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="photo-count-row">
                  <th scope="row">Photo selection</th>
                  {packages.map((item) => (
                    <td key={item.id} className={item.highlight ? "table-highlight" : ""}>{item.photoCount}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="scroll-hint">Scroll sideways to compare <span>→</span></p>
        </div>
      </Reveal>
    </section>
  );
}