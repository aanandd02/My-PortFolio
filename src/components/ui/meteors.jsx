import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export const Meteors = ({
  number = 20
}) => {
  const [meteorStyles, setMeteorStyles] = useState([]);

  useEffect(() => {
    const styles = [...new Array(number)].map(() => ({
      top: -5,
      left: Math.floor(Math.random() * window.innerWidth) + "px",
      animationDelay: Math.random() * 1 + 0.2 + "s",
      animationDuration: Math.floor(Math.random() * 8 + 2) + "s",
    }));
    setMeteorStyles(styles);
  }, [number]);

  return (<>
    {[...meteorStyles].map((style, idx) => (
      // Meteor Head
      (<span
        key={idx}
        className={cn(
          "pointer-events-none absolute left-1/2 top-1/2 size-0.5 rotate-[215deg] animate-meteor rounded-full bg-blue-500/70 dark:bg-cyan-300 shadow-[0_0_6px_1px_rgba(37,99,235,0.3)] dark:shadow-[0_0_6px_1px_rgba(34,211,238,0.45)]"
        )}
        style={style}>
        {/* Meteor Tail */}
        <div
          className="pointer-events-none absolute top-1/2 -z-10 h-px w-[64px] -translate-y-1/2 bg-gradient-to-r from-blue-500/50 dark:from-cyan-400/70 to-transparent" />
      </span>)
    ))}
  </>);
};

export default Meteors;
