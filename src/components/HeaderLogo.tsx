export function HeaderLogo() {
  return (
    <>
      <svg className="padsolv-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path
          className="ps-stem"
          d="M 15 52 L 15 23"
          pathLength="100"
        />
        <path
          className="ps-loop"
          d="M 15 23 C 15 11.5, 29 11.5, 29 22 C 29 28.5, 23.5 32.5, 23.5 37 C 23.5 39.5, 26.5 42.5, 30.5 46.5"
          pathLength="100"
        />
        <path
          className="ps-check"
          d="M 30.5 46.5 L 49 26"
          pathLength="100"
        />
      </svg>
      <span className="padsolv-word">
        pad<span className="padsolv-word-accent">solv</span>
      </span>
    </>
  );
}
