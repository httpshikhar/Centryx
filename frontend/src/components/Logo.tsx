interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <>
      <img
        src="/images/logo-bckp.png"
        alt="Centryx"
        width={198}
        height={48}
        className={`light:hidden ${className ?? ""}`}
      />
      <img
        src="/images/logo-ink.png"
        alt="Centryx"
        width={198}
        height={48}
        className={`hidden light:block ${className ?? ""}`}
      />
    </>
  );
}
