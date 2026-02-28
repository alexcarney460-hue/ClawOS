import { Container } from "../components/Container";
import { Button } from "../components/Button";

export default function UpgradePage() {
  return (
    <main>
      <section className="section-pad">
        <div className="container-x">
          <Container className="max-w-[72ch]">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-muted">Pro</div>
            <h1 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-semibold h-tight">Activate CLAWos Pro</h1>
            <p className="mt-6 text-[1.05rem] sm:text-[1.125rem] text-muted p-relaxed">
              Pro is the production tier — the operator controls, stability tooling, and supportability primitives you need when CLAWos becomes infrastructure.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" href="/download">
                Start Free (Evaluate)
              </Button>
              <Button variant="secondary" size="lg" href="/">
                Back to Home
              </Button>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-surface shadow-soft p-6">
              <div className="text-sm font-semibold">Status</div>
              <div className="mt-2 text-[0.95rem] text-muted p-relaxed">Checkout wiring is next. This page prevents dead-end 404s in production.</div>
            </div>
          </Container>
        </div>
      </section>
    </main>
  );
}
