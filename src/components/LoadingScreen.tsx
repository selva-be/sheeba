import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { BarChart3, TrendingUp, Database, PieChart, Activity, Zap } from "lucide-react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("Initializing Data Engine...");

  const loadingSteps = [
    "Initializing Data Engine...",
    "Loading Analytics Module...",
    "Connecting to Data Sources...",
    "Processing Insights...",
    "Preparing Dashboard...",
    "Almost Ready..."
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        const newProgress = prev + 1.5;
        const stepIndex = Math.floor((newProgress / 100) * loadingSteps.length);
        setLoadingText(loadingSteps[Math.min(stepIndex, loadingSteps.length - 1)]);
        return newProgress;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 bg-gradient-to-br from-background via-background/95 to-primary/5 flex items-center justify-center z-50 overflow-hidden"
    >
      {/* 3D Data Visualization Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating 3D Data Cubes */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`cube-${i}`}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              scale: 0,
            }}
            animate={{
              rotateX: 360,
              rotateY: 360,
              rotateZ: 180,
              scale: [0, 1, 0],
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear"
            }}
            className="absolute w-8 h-8 transform-gpu"
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            <div className="absolute inset-0 bg-gradient-primary opacity-20 rounded border border-primary/30 shadow-lg" />
          </motion.div>
        ))}

        {/* Data Connection Lines */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`line-${i}`}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 0], 
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
            className="absolute border-t border-primary/30"
            style={{
              width: `${Math.random() * 200 + 100}px`,
              left: `${Math.random() * 80}%`,
              top: `${Math.random() * 80}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          />
        ))}

        {/* Floating Data Icons */}
        {[BarChart3, TrendingUp, Database, PieChart, Activity, Zap].map((Icon, i) => (
          <motion.div
            key={`icon-${i}`}
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
              rotateY: 0,
              scale: 0,
            }}
            animate={{ 
              y: -100,
              rotateY: 360,
              scale: [0, 1, 1, 0],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut"
            }}
            className="absolute transform-gpu"
          >
            <Icon className="w-6 h-6 text-primary/40" />
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 text-center">
        {/* 3D Central Hub */}
        <motion.div
          initial={{ scale: 0, rotateY: -180 }}
          animate={{ scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-12 relative"
        >
          <motion.div
            className="relative w-32 h-32 mx-auto transform-gpu"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Central Core */}
            <div className="absolute inset-4 rounded-xl bg-gradient-primary shadow-elegant flex items-center justify-center">
              <Database className="w-8 h-8 text-primary-foreground" />
            </div>

            {/* Orbiting Elements */}
            {[0, 60, 120, 180, 240, 300].map((angle, i) => (
              <motion.div
                key={`orbit-${i}`}
                className="absolute w-6 h-6 bg-gradient-secondary rounded-lg shadow-glow"
                animate={{
                  rotateZ: [angle, angle + 360],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.2
                }}
                style={{
                  left: "50%",
                  top: "50%",
                  transformOrigin: "50% -40px",
                  transform: `translate(-50%, -50%) rotateZ(${angle}deg)`,
                }}
              >
                <div className="w-full h-full bg-accent/80 rounded-lg flex items-center justify-center">
                  <div className="w-2 h-2 bg-accent-foreground rounded-full animate-pulse" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Enhanced Title */}
        <motion.h1
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl font-bold gradient-text mb-3"
        >
          Selva Sheeba
        </motion.h1>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-12"
        >
          <p className="text-2xl text-muted-foreground mb-2">Data Analyst</p>
          <div className="flex items-center justify-center gap-2 text-sm text-accent">
            <Activity className="w-4 h-4 animate-pulse" />
            <span>Transforming Data into Insights</span>
          </div>
        </motion.div>

        {/* Advanced Progress Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="w-96 mx-auto"
        >
          {/* Circular Progress */}
          <div className="relative w-32 h-32 mx-auto mb-6">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="4"
                fill="transparent"
                className="text-muted/20"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="56"
                stroke="url(#gradient)"
                strokeWidth="4"
                fill="transparent"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: progress / 100 }}
                transition={{ duration: 0.3 }}
                style={{
                  pathLength: progress / 100,
                }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--accent))" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold gradient-text">{Math.round(progress)}%</span>
            </div>
          </div>

          {/* Loading Status */}
          <motion.p
            key={loadingText}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-lg font-medium text-foreground mb-4"
          >
            {loadingText}
          </motion.p>

          {/* Data Stream Bars */}
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={`bar-${i}`}
                className="w-1 bg-gradient-primary rounded-full"
                animate={{
                  height: [4, Math.random() * 24 + 8, 4],
                }}
                transition={{
                  duration: Math.random() * 2 + 1,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: "easeInOut"
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
