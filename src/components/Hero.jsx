
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

export default function Hero() {
  return (
    <section id="home"  className="mx-auto max-w-5xl border-l border-zinc-200 py-6 pl-6 sm:py-8 sm:pl-10">
      <p className="mb-6 font-mono text-sm text-zinc-500">
        HELLO, I'M JENNIFER
      </p>
        <h6 className="mt-4 text-xl font-medium text-zinc-900 sm:text-2xl">
        Software Developer | .NET & Backend Development
      </h6>

      

      <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-600">
        I'm a Software Developer based in Kenya, specializing in C#,
        ASP.NET Core, React and SQL Server. I enjoy building reliable
        applications, working with APIs and turning complex requirements
        into practical software solutions.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <a
          href="https://github.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-zinc-500 transition-colors hover:text-zinc-950"
        >
          <FaGithub size={21} />
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="text-zinc-500 transition-colors hover:text-zinc-950"
        >
          <FaLinkedinIn size={21} />
        </a>

        <span className="font-mono text-xs text-zinc-400">
          NAIROBI, KENYA
        </span>
      </div>
    </section>
  );
}
