import { site } from "@/config/site";

export function HeaderLogo() {
  return (
    <div className="padsolv-logo" role="img" aria-label={site.name}>
      <svg className="padsolv-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          className="ps-stem"
          d="M 14 54 L 14 24"
          stroke="currentColor"
          strokeWidth="10"
          strokeLinecap="round"
          pathLength="100"
        />
        <path
          className="ps-loop"
          d="M 14 24 C 14 11, 38 11, 38 24 C 38 35, 24 37, 22 33"
          stroke="#3F8A70"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="100"
        />
        <path
          className="ps-check"
          d="M 22 33 L 34 45 L 54 21"
          stroke="#8FCBB2"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="100"
        />
      </svg>
      <span className="padsolv-word">{site.name}</span>
    </div>
  );
}
