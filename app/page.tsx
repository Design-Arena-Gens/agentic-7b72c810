"use client";

import { ChangeEvent, useState } from "react";
import { jsPDF } from "jspdf";

type FormState = {
  projectName: string;
  organization: string;
  summary: string;
  objectives: string;
  initiatives: string;
  metrics: string;
  timeline: string;
  budget: string;
  stakeholders: string;
  risks: string;
  contact: string;
};

const defaultState: FormState = {
  projectName: "NetZero Campus Initiative",
  organization: "GreenFuture Labs",
  summary:
    "Comprehensive program targeting a 40% reduction in campus emissions by 2030 through efficiency upgrades, renewable energy adoption, and community engagement.",
  objectives: [
    "Cut building energy use intensity by 25%.",
    "Deploy 2MW of onsite solar capacity.",
    "Reduce fleet emissions by 50% via electrification.",
    "Engage 90% of staff and students in behavior change programs."
  ].join("\n"),
  initiatives: [
    "High-Efficiency Retrofits | Upgrade HVAC and lighting systems across aging facilities to reduce energy demand. | 18% reduction in energy consumption | Q2 2024 - Q4 2026",
    "Renewable Energy Acceleration | Install rooftop solar and procure community solar credits to cover daytime load. | 2MW of clean capacity, 1,350 tCO2e avoided annually | Q1 2025 - Q3 2027",
    "Smart Mobility | Expand EV fleet, charging infrastructure, and bike-to-campus incentives. | 640 tCO2e avoided; 35% modal shift from single-occupancy vehicles | Q3 2024 - Q4 2028",
    "Engagement & Education | Launch curriculum modules and sustainability challenges to drive behavior change. | 90% participation rate; 10% energy savings from behavior | Q1 2024 - Q4 2025"
  ].join("\n"),
  metrics: [
    "Baseline footprint: 12,450 tCO2e (FY2023)",
    "Target footprint: 7,470 tCO2e (FY2030)",
    "Abatement cost: $42 per tCO2e",
    "Lifetime savings: $8.4M"
  ].join("\n"),
  timeline:
    "Phase 1 (2024): Detailed audits, financing, stakeholder onboarding\nPhase 2 (2025-2026): Construction & deployment of core retrofits\nPhase 3 (2027-2028): Renewable integration, monitoring & optimization\nPhase 4 (2029-2030): Continuous improvement, knowledge sharing",
  budget:
    "Total estimated investment: $12.6M\nFunding mix: 45% green bonds, 35% public grants, 20% operating savings\nAnnual OPEX impact: -$1.2M (net savings)",
  stakeholders:
    "Executive Sponsor: CFO, GreenFuture Labs\nProgram Lead: Director of Sustainability\nPartners: RenewBuild, BrightGrid Solar, City Transit Authority\nCommunity: Student Sustainability Coalition, Local Residents Council",
  risks:
    "Capital availability delays\nSupply chain disruptions for HVAC components\nStakeholder fatigue impacting behavior programs\nRegulatory shifts for renewable incentives",
  contact: "Amelia DuPont, Sustainability Program Lead · dupont@greenfuturelabs.org · +33 1 44 55 66 77"
};

const labelBase =
  "block text-sm font-medium text-slate-200 tracking-wide uppercase mb-2";
const inputBase =
  "w-full rounded-md border border-slate-700 bg-slate-900/70 p-3 text-slate-50 shadow-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/60 transition";

export default function Page() {
  const [formState, setFormState] = useState<FormState>(defaultState);

  const updateField =
    (key: keyof FormState) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormState((prev) => ({
        ...prev,
        [key]: event.target.value
      }));
    };

  const generatePdf = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const margin = 48;
    let cursorY = margin;

    const drawHeading = (title: string) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.setTextColor(27, 209, 155);
      doc.text(title, margin, cursorY);
      cursorY += 24;
    };

    const drawSubheading = (title: string) => {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(148, 163, 184);
      doc.text(title.toUpperCase(), margin, cursorY);
      cursorY += 18;
    };

    const drawBody = (text: string, lineHeight = 16) => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(12);
      doc.setTextColor(226, 232, 240);
      const maxWidth = doc.internal.pageSize.getWidth() - margin * 2;
      const lines = doc.splitTextToSize(text, maxWidth);

      lines.forEach((line: string) => {
        if (cursorY > doc.internal.pageSize.getHeight() - margin) {
          doc.addPage();
          cursorY = margin;
        }
        doc.text(line, margin, cursorY);
        cursorY += lineHeight;
      });
      cursorY += 8;
    };

    const drawList = (items: string[], bullet = "•") => {
      const formatted = items
        .map((item) => `${bullet} ${item.trim()}`)
        .filter((item) => item !== `${bullet}`);
      drawBody(formatted.join("\n"));
    };

    drawHeading(formState.projectName || "Carbon Footprint Reduction Project");
    drawBody(formState.organization);
    drawBody(formState.summary, 18);

    drawSubheading("Objectives");
    drawList(formState.objectives.split("\n"));

    drawSubheading("Key Initiatives");
    drawList(formState.initiatives.split("\n"));

    drawSubheading("Impact Metrics");
    drawList(formState.metrics.split("\n"));

    drawSubheading("Budget & Financing");
    drawBody(formState.budget);

    drawSubheading("Timeline");
    drawBody(formState.timeline);

    drawSubheading("Stakeholders");
    drawBody(formState.stakeholders);

    drawSubheading("Key Risks & Mitigations");
    drawBody(formState.risks);

    drawSubheading("Contact");
    drawBody(formState.contact);

    doc.save(
      `${formState.projectName || "carbon-footprint-project"}-plan.pdf`.replace(
        /\s+/g,
        "-"
      )
    );
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-6 py-12">
      <header className="rounded-3xl bg-gradient-to-r from-emerald-500/20 via-slate-900 to-slate-950 p-10 shadow-2xl ring-1 ring-emerald-400/20 backdrop-blur">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
          Carbon Impact Strategy
        </p>
        <h1 className="text-4xl font-bold text-slate-50 md:text-5xl">
          Carbon Footprint Project PDF Builder
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          Craft a compelling decarbonisation roadmap with structured sections,
          measurable targets, and investment insights. Customize the template and
          export a polished PDF to share with stakeholders, investors, and
          partners.
        </p>
        <button
          onClick={generatePdf}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-emerald-400/90 px-6 py-3 text-base font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
        >
          Download Strategy PDF
        </button>
      </header>

      <section className="grid grid-cols-1 gap-10 md:grid-cols-[420px_1fr]">
        <div className="space-y-8 rounded-3xl bg-slate-900/60 p-8 shadow-xl ring-1 ring-slate-700/50">
          <h2 className="text-2xl font-semibold text-slate-50">
            Project Profile
          </h2>
          <div>
            <label className={labelBase} htmlFor="projectName">
              Project Name
            </label>
            <input
              id="projectName"
              className={inputBase}
              value={formState.projectName}
              onChange={updateField("projectName")}
              placeholder="Low-Carbon Operations Blueprint"
            />
          </div>
          <div>
            <label className={labelBase} htmlFor="organization">
              Organization
            </label>
            <input
              id="organization"
              className={inputBase}
              value={formState.organization}
              onChange={updateField("organization")}
              placeholder="Your Organization"
            />
          </div>
          <div>
            <label className={labelBase} htmlFor="contact">
              Primary Contact
            </label>
            <input
              id="contact"
              className={inputBase}
              value={formState.contact}
              onChange={updateField("contact")}
              placeholder="Name · role · email · phone"
            />
          </div>
          <div>
            <label className={labelBase} htmlFor="summary">
              Executive Summary
            </label>
            <textarea
              id="summary"
              className={`${inputBase} h-32`}
              value={formState.summary}
              onChange={updateField("summary")}
              placeholder="Summarize the ambition, scope, and expected outcomes."
            />
          </div>
          <div>
            <label className={labelBase} htmlFor="budget">
              Budget & Financing
            </label>
            <textarea
              id="budget"
              className={`${inputBase} h-28`}
              value={formState.budget}
              onChange={updateField("budget")}
              placeholder="Investment needs, funding sources, and ROI."
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="rounded-3xl bg-slate-900/60 p-8 shadow-xl ring-1 ring-slate-700/50">
            <h2 className="text-2xl font-semibold text-slate-50">
              Strategic Focus
            </h2>
            <div className="mt-6 grid gap-6">
              <div>
                <label className={labelBase} htmlFor="objectives">
                  Objectives
                </label>
                <textarea
                  id="objectives"
                  className={`${inputBase} h-32`}
                  value={formState.objectives}
                  onChange={updateField("objectives")}
                  placeholder="Use new lines for bullet points."
                />
              </div>
              <div>
                <label className={labelBase} htmlFor="initiatives">
                  Key Initiatives
                </label>
                <textarea
                  id="initiatives"
                  className={`${inputBase} h-48`}
                  value={formState.initiatives}
                  onChange={updateField("initiatives")}
                  placeholder="Describe actions, expected impact, and timing. Separate items with new lines."
                />
              </div>
              <div>
                <label className={labelBase} htmlFor="metrics">
                  Impact Metrics
                </label>
                <textarea
                  id="metrics"
                  className={`${inputBase} h-32`}
                  value={formState.metrics}
                  onChange={updateField("metrics")}
                  placeholder="Emission reductions, ROI, savings..."
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900/60 p-8 shadow-xl ring-1 ring-slate-700/50">
            <h2 className="text-2xl font-semibold text-slate-50">
              Implementation
            </h2>
            <div className="mt-6 grid gap-6">
              <div>
                <label className={labelBase} htmlFor="timeline">
                  Timeline & Milestones
                </label>
                <textarea
                  id="timeline"
                  className={`${inputBase} h-40`}
                  value={formState.timeline}
                  onChange={updateField("timeline")}
                  placeholder="Phases, deliverables, key dates."
                />
              </div>
              <div>
                <label className={labelBase} htmlFor="stakeholders">
                  Stakeholders & Partners
                </label>
                <textarea
                  id="stakeholders"
                  className={`${inputBase} h-28`}
                  value={formState.stakeholders}
                  onChange={updateField("stakeholders")}
                  placeholder="Owners, partners, communities impacted..."
                />
              </div>
              <div>
                <label className={labelBase} htmlFor="risks">
                  Risks & Mitigations
                </label>
                <textarea
                  id="risks"
                  className={`${inputBase} h-28`}
                  value={formState.risks}
                  onChange={updateField("risks")}
                  placeholder="Identify obstacles and response plans."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
