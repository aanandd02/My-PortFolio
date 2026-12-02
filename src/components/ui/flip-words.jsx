import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const FlipWords = ({ words, duration = 2800, className }) => {
  const [index, setIndex] = useState(0);

  const nextWord = useCallback(() => {
    setIndex((prev) => (prev + 1) % words.length);
  }, [words.length]);

  useEffect(() => {
    const timer = window.setInterval(nextWord, duration);
    return () => window.clearInterval(timer);
  }, [duration, nextWord]);

  const currentWord = words[index] || words[0];

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={currentWord}
        initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
        transition={{ duration: 0.28, ease: "easeOut" }}
        className={cn("inline-block whitespace-nowrap", className)}
      >
        {currentWord}
      </motion.span>
    </AnimatePresence>
  );
};
