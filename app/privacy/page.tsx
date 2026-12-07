import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <Nav />
      <article className="mx-auto max-w-3xl px-5 py-16">
        <p className="font-mono text-xs font-bold tracking-[.2em] text-neutral-500">
          100% BROWSER-ONLY PRIVACY
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
        <p className="mt-6 leading-8 text-neutral-600">
          Inchi Tape runs completely inside your web browser as a static client application. There
          is no user login, no account signup, no username collection, and no backend database.
        </p>

        <h2 className="mt-8 text-xl font-extrabold">1. Local Device Storage Only</h2>
        <p className="mt-3 leading-7 text-neutral-600">
          Any measurements you enter (chest, waist, hip, shoulder, height, or weight) are saved
          exclusively in your browser&apos;s <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">localStorage</code> so
          your presets remain handy across page reloads. Nothing is transmitted to any server.
        </p>

        <h2 className="mt-8 text-xl font-extrabold">2. Clear or Export Anytime</h2>
        <p className="mt-3 leading-7 text-neutral-600">
          You can export your measurements as JSON or delete presets directly inside the{" "}
          <a href="/profile" className="font-bold text-ink underline">
            Measurement Studio
          </a>{" "}
          at any time.
        </p>
      </article>
      <Footer />
    </main>
  );
}
