import { useState, useEffect } from 'react';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 hero-gradient z-50 flex items-center justify-center flex-col">
      <div className="text-center">
        <div className="w-32 h-32 mx-auto mb-8 bg-white/20 rounded-2xl flex items-center justify-center text-4xl font-black text-white">
          NETORA
        </div>
        <div className="w-12 h-12 border-3 border-white/30 border-t-white rounded-full animate-spin mb-4"></div>
        <p className="text-white text-xl font-light">Loading Innovation...</p>
      </div>
    </div>
  );
}
