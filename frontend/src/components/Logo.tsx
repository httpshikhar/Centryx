interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src="/images/logo-bckp.png"
      alt="Centryx"
      width={198}
      height={48}
      className={className}
    />
  );
}
