
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <p className="font-mono text-xs text-zinc-400">
          © {new Date().getFullYear()} Jennifer Kereu. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition-colors hover:text-zinc-950"
          >
            <FaGithub size={18} />
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition-colors hover:text-zinc-950"
          >
            <FaLinkedinIn size={18} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="ml-3 border border-zinc-200 p-2 text-zinc-500 transition-colors hover:border-zinc-900 hover:text-zinc-950"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
