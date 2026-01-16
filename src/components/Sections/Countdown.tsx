import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const targetDate = new Date("2025-07-12T06:00:00+05:30");

const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      const days = Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24)));
      const hours = Math.max(0, Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
      const minutes = Math.max(0, Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
      const seconds = Math.max(0, Math.floor((distance % (1000 * 60)) / 1000));

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Helper to animate number changes
  const AnimatedNumber = ({ value }: { value: number }) => (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 10, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="text-3xl sm:text-4xl md:text-5xl font-black bg-linear-to-b from-secondaryred to-flame bg-clip-text text-transparent"
      >
        {String(value).padStart(2, '0')}
      </motion.div>
    </AnimatePresence>
  );

  // Colon pulse animation
  const PulsingColon = () => (
    <motion.div
      animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
      transition={{ repeat: Infinity, duration: 1.2 }}
      className="text-3xl font-bold text-gray-500"
    >
      :
    </motion.div>
  );

  return (
    <div className="bg-slate-950 shadow rounded-2xl p-12 flex flex-col lg:flex-row items-center justify-between max-w-4xl mx-6 sm:mx-10 md:mx-20 lg:mx-auto px-5 min-[540px]:px-8 sm:px-12 lg:px-16 mb-20">
      {/* Left text */}
      <div className="mb-6 lg:mb-0 lg:mr-12 text-center lg:text-left">
        <div className="text-lg sm:text-xl font-semibold text-white leading-relaxed tracking-wide">
          Count <span className="text-secondaryred font-black">Every Second</span> Until the Event:
        </div>
      </div>

      {/* Timer */}
      <div className="flex items-center space-x-2 sm:space-x-6 font-black">
        <div className="text-center tracking-wide">
          <AnimatedNumber value={timeLeft.days} />
          <div className="text-xs text-white mt-1 font-inter font-medium">[Days]</div>
        </div>
        <PulsingColon />

        <div className="text-center tracking-wider">
          <AnimatedNumber value={timeLeft.hours} />
          <div className="text-xs text-white mt-1 font-inter font-medium">[Hours]</div>
        </div>
        <PulsingColon />

        <div className="text-center tracking-wider">
          <AnimatedNumber value={timeLeft.minutes} />
          <div className="text-xs text-white mt-1 font-inter font-medium">[Minutes]</div>
        </div>
        <PulsingColon />

        <div className="text-center tracking-wider">
          <AnimatedNumber value={timeLeft.seconds} />
          <div className="text-xs text-white mt-1 font-inter font-medium">[Seconds]</div>
        </div>
      </div>
    </div>
  );
};

export default Countdown;