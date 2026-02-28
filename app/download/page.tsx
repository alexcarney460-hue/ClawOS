import { Container } from "../components/Container";
import { Button } from "../components/Button";

export default function DownloadPage() {
  return (
    <main>
      <section className="section-pad">
        <div className="container-x">
          <Container className="max-w-[72ch]">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-muted">Download</div>
            <h1 className="mt-4 text-[clamp(2rem,3.5vw,3rem)] font-semibold h-tight">CLAWos (Free)</h1>
            <p className="mt-6 text-[1.05rem] sm:text-[1.125rem] text-muted p-relaxed">
              Downloads are being staged. Start Free to evaluate the surface area, then upgrade to Pro when CLAWos becomes part of your runbook.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" href="/upgrade">
                Activate Pro — $49/month
              </Button>
              <Button variant="secondary" size="lg" href="/">
                Back to Home
              </Button>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-surface shadow-soft p-6">
              <div className="text-sm font-semibold">What you’ll get</div>
              <ul className="mt-4 space-y-2 text-[0.95rem] text-muted">
                {["Installer + local Gateway surface", "Doctor checks + safe defaults", "Diagnostics export for support", "Pro upgrade path"].map((b) => (
                  <li key={b} className="flex gap-2">
                    <span aria-hidden className="mt-[0.35rem] inline-block h-1.5 w-1.5 rounded-full bg-gold/80" />
                    <span className="leading-[1.55]">{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </div>
      </section>
    </main>
  );
}
