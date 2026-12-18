import { useEffect, useState } from "react";

interface RotatingRoleProps {
  roles: readonly string[];
  intervalMs?: number;
  className?: string;
}

export function RotatingRole({ roles, intervalMs = 3000, className = "" }: RotatingRoleProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (roles.length <= 1) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [roles.length, intervalMs]);

  return (
    <span className={`inline-grid align-baseline ${className}`}>
      {roles.map((role, index) => {
        const isActive = index === activeIndex;
        return (
          <span
            key={role}
            aria-hidden={!isActive}
            className={`col-start-1 row-start-1 transition-all duration-500 ease-out motion-reduce:transition-none ${
              isActive ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            {role}
          </span>
        );
      })}
    </span>
  );
}
