import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

export default function Socials() {
  return (
    <div className="flex items-center gap-4">
      <a
        href="#"
        aria-label="GitHub"
        className="text-zinc-400 transition-colors hover:text-white"
      >
        <FaGithub size={20} />
      </a>

      <a
        href="#"
        aria-label="LinkedIn"
        className="text-zinc-400 transition-colors hover:text-white"
      >
        <FaLinkedinIn size={20} />
      </a>
    </div>
  );
}