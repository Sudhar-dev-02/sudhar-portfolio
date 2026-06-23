import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-background"
        >
          <div className="text-center">
            <div className="relative h-20 w-20 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-accent" />
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
              <div className="absolute inset-2 rounded-full gradient-primary opacity-20 animate-pulse" />
              <div className="absolute inset-0 grid place-items-center font-display font-bold gradient-text">
                Hii
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground tracking-widest uppercase">Loading</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
