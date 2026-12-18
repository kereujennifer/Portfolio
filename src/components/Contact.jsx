
import { Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-zinc-200 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 font-mono text-xs tracking-widest text-zinc-400">
          GET IN TOUCH
        </p>

        <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
          Have a project or opportunity in mind?
        </h2>

        <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-600">
          I'm always open to discussing interesting projects,
          software development opportunities and collaborations.
          Feel free to reach out.
        </p>

        <a
          href="mailto:your-email@example.com"
          className="mt-8 inline-flex items-center gap-3 border border-zinc-300 px-5 py-3 text-sm text-zinc-800 transition-colors hover:border-zinc-900 hover:bg-zinc-900 hover:text-white"
        >
          <Mail size={17} />
          Get in touch
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
