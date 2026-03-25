import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store';

export default function BootScreen() {
  const setScreen = useAppStore((state) => state.setScreen);
  const user = useAppStore((state) => state.user);
  const [colorIndex, setColorIndex] = useState(0);
  const colors = ['#ef4444', '#3b82f6', '#22c55e']; // red, blue, green

  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colors.length);
    }, 500);

    const timeout = setTimeout(() => {
      if (user) {
        setScreen(user.role === 'owner' ? 'owner' : 'dashboard');
      } else {
        setScreen('login');
      }
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [setScreen, user]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-950 text-white">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
        className="w-24 h-24 rounded-full border-4 border-t-transparent border-r-transparent"
        style={{ borderBottomColor: colors[colorIndex], borderLeftColor: colors[colorIndex] }}
      />
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-2xl font-bold tracking-widest uppercase"
        style={{ color: colors[colorIndex] }}
      >
        SYSTEM BOOTING
      </motion.h1>
    </div>
  );
}
