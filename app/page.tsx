import { Section } from "./components/Section";
import { Container } from "./components/Container";
import { Button } from "./components/Button";
import { FeatureCard } from "./components/FeatureCard";
import { PricingCard } from "./components/PricingCard";

function UiBlock() {
  return (
    <div className="rounded-xl border border-border bg-surface shadow-soft p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="h-10 w-44 rounded-xl border border-border bg-bg" />
        <div className="h-10 w-36 rounded-xl bg-gold" />
      </div>

      <div className="mt-5 h-px bg-border" />

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-bg p-4">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-muted">Gateway</div>
          <div className="mt-3 h-3 w-28 rounded bg-muted/30" />
          <div className="mt-2 h-3 w-40 rounded bg-muted/15" />
          <div className="mt-2 h-3 w-32 rounded bg-muted/15" />
        </div>

        <div className="rounded-xl border border-border bg-bg p-4">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-muted">Doctor</div>
          <div className="mt-3 h-3 w-24 rounded bg-muted/30" />
          <div className="mt-2 h-3 w-44 rounded bg-muted/15" />
          <div className="mt-2 h-3 w-36 rounded bg-muted/15" />
        </div>

        <div className="rounded-xl border border-border bg-bg p-4">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-muted">Token Usage</div>
          <div className="mt-4 grid gap-2">
            <div className="h-2 w-full rounded bg-muted/15" />
            <div className="h-2 w-5/6 rounded bg-muted/15" />
            <div className="h-2 w-2/3 rounded bg-muted/15" />
            <div className="h-2 w-3/4 rounded bg-muted/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <main>
      {/* HERO */}
      <section className="py-12 sm:py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-muted">CLAWos</div>
              <h1 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] font-semibold h-tight">Operate OpenClaw like infrastructure.</h1>
              <p className="mt-6 text-[1.05rem] sm:text-[1.125rem] text-muted p-relaxed">
                CLAWos adds the operating model OpenClaw needs for real ops — so runs are repeatable, behavior is understandable, and expansion doesn’t corrupt the core.
              </p>
              <p className="mt-4 text-[0.975rem] sm:text-[1rem] text-muted p-relaxed">Built for operators who need control, not chatbots.</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button variant="primary" size="lg" href="/upgrade">
                  Run CLAWos in Pro
                </Button>
                <Button variant="secondary" size="lg" href="/download">
                  Start Free (Evaluate)
                </Button>
              </div>

              <div className="mt-6 text-sm text-muted">
                <div className="flex flex-col gap-1">
                  <div>1) Connect OpenClaw</div>
                  <div>2) Choose an operating mode</div>
                  <div>3) Run your first controlled workflow</div>
                </div>
              </div>
            </div>

            <UiBlock />
          </div>
        </Container>
      </section>

      {/* PROBLEM */}
      <Section title="OpenClaw is powerful. It wasn’t built for operators.">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <p className="text-[0.975rem] sm:text-[1rem] text-muted p-relaxed max-w-[70ch]">
            Raw capability is not the same as operational readiness. Operators need predictable behavior, a clear surface, and diagnostics that reduce time-to-fix.
          </p>

          <div className="rounded-xl border border-border bg-surface shadow-soft p-6">
            <ul className="space-y-3 text-[0.95rem] text-muted">
              {["Config drift", "Token burn", "Log chaos", "No operational surface", "No intelligence layering"].map((b) => (
                <li key={b} className="flex gap-2">
                  <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-gold/80" />
                  <span className="leading-[1.55]">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* SOLUTION */}
      <Section title="CLAWos is the operating layer OpenClaw never had.">
        <div className="grid gap-4 md:grid-cols-2">
          <FeatureCard title="Stability Layer" description="Deterministic workflows, safe defaults, explicit fixes. Reduce drift by design." />
          <FeatureCard title="Cost Layer" description="Operator controls for budget and usage. Make spend visible. Prevent runaway usage." />
          <FeatureCard title="Automation Layer" description="Repeatable actions with clear boundaries. No silent side effects." />
          <FeatureCard title="Intelligence Layer" description="Upgradeable intelligence paths. Powered by SkynetX for drift control and discipline." eyebrow="Powered by SkynetX" />
        </div>
      </Section>

      {/* PRO TOOLKIT ANCHOR */}
      <div id="pro-toolkit" className="scroll-mt-24" />

      {/* PRO TOOLKIT */}
      <Section title="Pro Toolkit — $49/month" eyebrow="Pro">
        <div className="grid gap-10">
          <p className="text-[0.975rem] sm:text-[1rem] text-muted p-relaxed max-w-[72ch]">
            Free lets you understand CLAWos. Pro is where you run it — the production tier designed for operators who need durability, control, and a clean operating model, not a pile of features.
          </p>

          <div className="grid gap-4 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-surface p-6 shadow-soft">
              <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">Stability</div>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-muted">
                {["Setup Wizard + Doctor paradigm", "Config safety and validation", "Diagnostics export for support"].map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-gold/80" />
                    <span className="leading-[1.55]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gold/60 bg-surface p-6 shadow-soft">
              <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">Cost</div>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-muted">
                {["Usage visibility (structured)", "Budget governor hooks", "Operator-first defaults"].map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-gold/80" />
                    <span className="leading-[1.55]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-surface p-6 shadow-soft">
              <div className="text-[1.05rem] font-semibold tracking-[-0.01em]">Automation</div>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-muted">
                {["Gateway control surface", "Repeatable actions with clear outcomes", "Operational log capture"].map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-gold/80" />
                    <span className="leading-[1.55]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="lg" href="/upgrade">
              Activate Pro — $49/month
            </Button>
            <Button variant="secondary" size="lg" href="#pricing">
              View Pricing
            </Button>
          </div>
        </div>
      </Section>

      {/* PROOF / CONSTRAINTS */}
      <Section title="Proof / Constraints" eyebrow="Constraints">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="max-w-[72ch]">
            <p className="text-[0.975rem] sm:text-[1rem] text-muted p-relaxed">Most tools add features. CLAWos adds an operating model.</p>
            <p className="mt-4 text-[0.975rem] sm:text-[1rem] text-muted p-relaxed">
              These are constraints we build around — because operators don’t need novelty. They need repeatable runs and supportable systems.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-surface shadow-soft p-6">
            <ul className="space-y-3 text-[0.95rem] text-muted">
              {["Deterministic Doctor checks", "Versioned baselines + safe defaults", "Explicit, reversible changes", "Exportable diagnostics for support", "Cost visibility primitives", "Skills expand capability without bloating the core"].map((b) => (
                <li key={b} className="flex gap-2">
                  <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-gold/80" />
                  <span className="leading-[1.55]">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section title="FAQ" eyebrow="FAQ">
        <div className="grid gap-4">
          {[
            {
              q: "Is this just a wrapper?",
              a: "No. CLAWos is a disciplined operating model on top of OpenClaw: standards, controls, repeatability, and a supportable surface. It’s designed to be maintained, not demoed."
            },
            {
              q: "Do I lose control of my agents?",
              a: "No. CLAWos adds guardrails and an operational surface — it doesn’t take the wheel. You can inspect, change, and run workflows explicitly."
            },
            {
              q: "Can I adopt gradually?",
              a: "Yes. Start Free (Evaluate) to understand the surface area and build habits. Upgrade to Pro when you want to run CLAWos in production as part of your runbook."
            },
            {
              q: "What’s the difference between CLAWos and scripts?",
              a: "Scripts execute. CLAWos operates: versioned baselines, deterministic checks, reversible changes, and diagnostics you can hand to support."
            },
            {
              q: "What does Pro actually unlock (in production terms)?",
              a: "Pro is the production tier: the operator controls, diagnostics export, and stability/cost/automation toolkit you need when this becomes infrastructure — not a side project."
            },
            {
              q: "How do Skills fit without bloating the core?",
              a: "Skills are installable modules delivered through SkynetX. The core stays disciplined; capability expands as scoped additions."
            },
            {
              q: "What happens if something breaks?",
              a: "CLAWos is built to be supportable: exportable diagnostics, explicit changes, and a Doctor paradigm that narrows failure modes."
            },
            {
              q: "Does this work local-only / with cloud models?",
              a: "Yes. CLAWos can run local-only baselines and can also operate with cloud models — the operating model stays consistent across both."
            }
          ].map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-border bg-surface shadow-soft p-6">
              <div className="text-[1rem] font-semibold tracking-[-0.01em]">{q}</div>
              <div className="mt-2 text-[0.95rem] text-muted p-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* SKILLS */}
      <Section title="Expand your intelligence." eyebrow="Skills">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="max-w-[72ch]">
            <p className="text-[0.975rem] sm:text-[1rem] text-muted p-relaxed">CLAWos includes a core toolkit. Advanced skills are installable as modules. Powered by SkynetX.</p>
            <p className="mt-4 text-[0.975rem] sm:text-[1rem] text-muted p-relaxed">Skills are installable intelligence modules delivered through SkynetX.</p>
            <div className="mt-6">
              <Button variant="secondary" size="lg" href="/skills">
                Explore Skills Marketplace
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {["Advanced Routing", "Multi-Agent Presets", "Telemetry Analyzer", "Cost Optimizer", "Memory Control", "Deployment Templates"].map((name) => (
              <div key={name} className="rounded-xl border border-border bg-surface p-5 shadow-soft">
                <div className="text-[1rem] font-semibold tracking-[-0.01em]">{name}</div>
                <div className="mt-2 text-[0.925rem] text-muted p-relaxed">Installable module. Scoped capability. Operator-first defaults.</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PRICING */}
      <section className="section-pad scroll-mt-24" id="pricing">
        <div className="container-x max-w-[1800px]">
          <div className="max-w-[72ch]">
            <h2 className="h-tight text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold">Pricing</h2>
            <div className="mt-6 text-[0.975rem] sm:text-[1rem] text-muted p-relaxed">
              Pricing is simple on purpose. Free exists to evaluate CLAWos and adopt it gradually. Pro ($49/mo) is the production tier for running CLAWos as infrastructure — where control, standards, and durability matter more than novelty.
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-4">
            <PricingCard name="Free" price="$0" description="Baseline operational surface." bullets={["Setup Wizard", "Config safety", "Doctor checks", "Gateway control", "Local-only baseline"]} ctaLabel="Download" ctaHref="/download" />
            <PricingCard
              name="Pro"
              price="$49/mo"
              description="Toolkit + operator controls."
              bullets={["Pro Toolkit bundle", "Diagnostics export", "Upgradeable intelligence hooks", "Priority support", "Skills marketplace access"]}
              ctaLabel="Activate Pro"
              ctaHref="/upgrade"
              highlight
            />
            <PricingCard name="Team" price="$129/mo" description="Shared operations." bullets={["Team workflows", "Shared baselines", "Standardized diagnostics"]} ctaLabel="Contact" ctaHref="/contact" />
            <PricingCard
              name="Enterprise"
              price="Contact"
              description="Policy and support."
              bullets={["Deployment constraints", "Support SLAs", "Governance controls"]}
              ctaLabel="Talk to us"
              ctaHref="/contact"
            />
          </div>
        </div>
      </section>

      {/* MOVEMENT (minimal, text-only) */}
      <section className="py-12 sm:py-16 lg:py-24 border-t border-border">
        <Container>
          <div className="mx-auto max-w-[70ch] text-center">
            <h2 className="text-[clamp(1.5rem,2.4vw,2.25rem)] font-semibold h-tight">AI infrastructure is becoming the competitive layer of the next decade.</h2>
            <p className="mt-6 text-[1.05rem] text-muted p-relaxed">Humans need leverage.</p>
            <p className="mt-3 text-sm text-muted">CLAW for Life.</p>
          </div>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="py-10 sm:py-12 border-t border-border">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-[1.15rem] sm:text-[1.25rem] font-semibold tracking-[-0.01em]">Run CLAWos as infrastructure.</div>
              <div className="mt-2 text-sm text-muted">Upgrade when it becomes part of your runbook.</div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="lg" href="/upgrade">
                Activate Pro — $49/month
              </Button>
              <Button variant="secondary" size="lg" href="/download">
                Start Free (Evaluate)
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <footer className="border-t border-border py-10">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-sm text-muted">© {new Date().getFullYear()} CLAW for Life</div>
            <div className="flex gap-4 text-sm text-muted">
              <a className="hover:text-text" href="/download">
                Download
              </a>
              <a className="hover:text-text" href="/skills">
                Skills
              </a>
              <a className="hover:text-text" href="/support">
                Support
              </a>
            </div>
          </div>
        </Container>
      </footer>
    </main>
  );
}
