import { Section } from "./components/Section";
import { Button } from "./components/Button";
import { PricingCard } from "./components/PricingCard";
import { typography } from "./lib/typography";

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="section-pad">
        <div className="container-x">
          <div className="max-w-[72ch]">
            <div className="text-[0.875rem] tracking-[0.14em] uppercase text-[var(--text-2)]">CLAWos</div>
            <h1 className={`mt-4 ${typography.h1}`}>The operating system for human-scale AI infrastructure.</h1>
            <p className={`mt-6 ${typography.lead}`}>
              CLAWos transforms OpenClaw into production-grade infrastructure — with guardrails, cost control, and upgradeable intelligence.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" href="/download">
                Download Free
              </Button>
              <Button variant="secondary" size="lg" href="/pricing">
                Upgrade to Pro — $49/mo
              </Button>
            </div>
            <div className="mt-3 text-[0.875rem] text-[var(--text-2)]">No trial. Upgrade when ready.</div>

            <div className="mt-10 h-px w-full bg-[var(--border)]" />

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <div className="surface p-5">
                <div className="text-[0.95rem] font-semibold">Guardrails</div>
                <div className="mt-2 text-[0.925rem] text-[var(--text-2)] leading-[1.55]">Deterministic behavior. Explicit fixes. Clear failure modes.</div>
              </div>
              <div className="surface p-5">
                <div className="text-[0.95rem] font-semibold">Operational surface</div>
                <div className="mt-2 text-[0.925rem] text-[var(--text-2)] leading-[1.55]">Gateway control, config safety, logs, diagnostics export.</div>
              </div>
              <div className="surface p-5">
                <div className="text-[0.95rem] font-semibold">Upgradeable intelligence</div>
                <div className="mt-2 text-[0.925rem] text-[var(--text-2)] leading-[1.55]">Layer skills and policies without rewriting your stack.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <Section
        eyebrow="Problem"
        title="OpenClaw is powerful. It wasn’t built for operators."
        right={
          <div className="surface shadow-soft p-6">
            <ul className="space-y-3 text-[0.95rem] text-[var(--text-2)]">
              {[
                "Config drift",
                "Token burn",
                "Log chaos",
                "No operational surface",
                "No intelligence layering"
              ].map((b) => (
                <li key={b} className="flex gap-2">
                  <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-70" />
                  <span className="leading-[1.55]">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      >
        <p className={typography.body}>
          Raw capability is not the same as operational readiness. Operators need predictable behavior, clear diagnostics, and a surface that can be run daily.
        </p>
      </Section>

      {/* SOLUTION */}
      <Section eyebrow="Solution" title="CLAWos is the operating layer OpenClaw never had.">
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: "Stability",
              body: "Guardrails that keep changes explicit. Safe defaults. Deterministic workflows."
            },
            {
              title: "Cost Control",
              body: "Visibility and policy hooks to reduce waste and prevent runaway usage."
            },
            {
              title: "Automation",
              body: "Repeatable actions with clear boundaries. No silent side effects."
            },
            {
              title: "Expandable Intelligence",
              body: "Layer skills and cognitive infrastructure without rebuilding your environment."
            }
          ].map((c) => (
            <div key={c.title} className="surface p-6">
              <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">{c.title}</div>
              <div className="mt-2 text-[0.95rem] text-[var(--text-2)] leading-[1.6]">{c.body}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* PRO TOOLKIT */}
      <Section eyebrow="Pro" title="Pro Toolkit — $49/mo">
        <div className="grid gap-4 lg:grid-cols-3">
          {["Stability Layer", "Cost Layer", "Automation Layer"].map((name) => (
            <div key={name} className="surface p-6">
              <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">{name}</div>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-[var(--text-2)]">
                {(name === "Stability Layer"
                  ? [
                      "Setup Wizard + Doctor paradigm",
                      "Config safety and validation",
                      "Diagnostics export for support"
                    ]
                  : name === "Cost Layer"
                    ? [
                        "Usage visibility (structured)",
                        "Budget governor hooks",
                        "Operator-first defaults"
                      ]
                    : [
                        "Gateway control surface",
                        "Repeatable actions with clear outcomes",
                        "Log capture and operational history"
                      ]
                ).map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-70" />
                    <span className="leading-[1.55]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* SKILLS + SKYNETX */}
      <Section eyebrow="Intelligence" title="Expand your intelligence.">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="surface p-6">
            <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">Base toolkit included</div>
            <p className="mt-2 text-[0.95rem] text-[var(--text-2)] leading-[1.6]">
              CLAWos ships with the operational surface: guardrails, diagnostics, and the control plane needed to run OpenClaw consistently.
            </p>
            <ul className="mt-4 space-y-2 text-[0.95rem] text-[var(--text-2)]">
              {["Reliable setup and repair flow", "Structured diagnostics", "A stable surface for daily operations"].map((b) => (
                <li key={b} className="flex gap-2">
                  <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-70" />
                  <span className="leading-[1.55]">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="surface p-6">
            <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">Advanced skills à la carte</div>
            <p className="mt-2 text-[0.95rem] text-[var(--text-2)] leading-[1.6]">
              Add focused capabilities when you need them. Keep the core stable. Extend intelligence without expanding chaos.
            </p>
            <div className="mt-4 border-t border-[var(--border)] pt-4">
              <div className="text-[0.875rem] tracking-[0.14em] uppercase text-[var(--text-2)]">Powered by SkynetX</div>
              <p className="mt-2 text-[0.95rem] text-[var(--text-2)] leading-[1.6]">
                SkynetX is the cognitive infrastructure layer that enforces pressure, verbosity discipline, half-life control, and drift prevention.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* PRICING */}
      <Section eyebrow="Pricing" title="Pricing">
        <div className="grid gap-4 lg:grid-cols-4">
          <PricingCard
            name="Free"
            price="$0"
            description="Run the core surface offline."
            bullets={["Setup Wizard", "Config safety", "Doctor checks", "Gateway control"]}
            ctaLabel="Download"
            ctaHref="/download"
          />
          <PricingCard
            name="Pro"
            price="$49/mo"
            description="Operational leverage."
            bullets={["Diagnostics export", "Cost control layer", "Upgradeable intelligence hooks"]}
            ctaLabel="Upgrade to Pro"
            ctaHref="/pricing"
            highlight
          />
          <PricingCard
            name="Team"
            price="$129/mo"
            description="Shared operations."
            bullets={["Team workflows", "Shared baselines", "Standardized diagnostics"]}
            ctaLabel="Contact"
            ctaHref="/contact"
          />
          <PricingCard
            name="Enterprise"
            price="Contact"
            description="Policy and support."
            bullets={["Custom deployment constraints", "Support SLAs", "Governance controls"]}
            ctaLabel="Talk to us"
            ctaHref="/contact"
          />
        </div>
      </Section>

      {/* MOVEMENT */}
      <Section eyebrow="CLAW for Life" title="AI infrastructure is becoming the new competitive landscape.">
        <div className="max-w-[72ch]">
          <p className={typography.body}>Humans need leverage. Control your infrastructure. Reduce drift. Expand intelligently.</p>
          <p className={typography.body + " mt-4"}>CLAW for Life.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary" size="lg" href="/download">
              Download Free
            </Button>
            <Button variant="secondary" size="lg" href="/pricing">
              Upgrade to Pro — $49/mo
            </Button>
          </div>
        </div>
      </Section>

      <footer className="border-t border-[var(--border)] py-10">
        <div className="container-x flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-[0.95rem] text-[var(--text-2)]">© {new Date().getFullYear()} CLAW for Life</div>
          <div className="flex gap-4 text-[0.95rem] text-[var(--text-2)]">
            <a className="hover:text-[var(--text)]" href="/download">
              Download
            </a>
            <a className="hover:text-[var(--text)]" href="/pricing">
              Pricing
            </a>
            <a className="hover:text-[var(--text)]" href="/support">
              Support
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
