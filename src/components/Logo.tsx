export function BrandMark({ size = "1em", color = "currentColor" }: {
  size?: number | string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" focusable="false">
      <path
        fill={color}
        fillRule="evenodd"
        d="M7 4h11.3c.75 0 1.48.27 2.04.77l6.16 5.42c.64.56 1.01 1.37 1.01 2.22v2.05c0 .85-.37 1.66-1.01 2.22l-6.16 5.42c-.56.5-1.29.77-2.04.77H12v5.43c0 .66-.54 1.2-1.2 1.2H7c-.66 0-1.2-.54-1.2-1.2V5.2C5.8 4.54 6.34 4 7 4Zm5 6v7h5.1l4.4-3.5-4.4-3.5H12Z"
      />
    </svg>
  );
}

export function Logo() {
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
