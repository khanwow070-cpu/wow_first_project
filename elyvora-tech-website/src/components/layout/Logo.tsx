import { Link } from "react-router-dom";

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <Link to="/" className="group flex min-h-11 items-center rounded-lg" aria-label="ElyvoraTech home">
      <img
        src={dark ? "/elyvora-tech-logo-reverse-dark.png" : "/elyvora-tech-logo-primary-light.png"}
        alt="ElyvoraTech"
        className="h-10 w-auto max-w-[132px] bg-transparent object-contain transition-transform duration-300 group-hover:scale-[1.03] min-[400px]:max-w-[148px] sm:h-12 sm:max-w-[220px]"
      />
    </Link>
  );
}
