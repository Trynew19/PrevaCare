import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    id: 1,
    title: "Feature No.1",
    heading: "AI-Powered Diagnostics",
    points: [
      "Instant disease detection from medical scans.",
      "Reduce human error with deep learning models.",
      "Faster patient triage in emergency rooms.",
      "Accessible anywhere via cloud hospitals."
    ],
    img: "https://aiwellnesshub.life/wp-content/uploads/2025/03/c217f923-5e27-4d65-ad66-05112b1916e1.webp"
  },
  {
    id: 2,
    title: "Feature No.2",
    heading: "Wearable Health Sensors",
    points: [
      "Continuous heart rate & oxygen monitoring.",
      "Predictive alerts for cardiac events.",
      "Seamless integration with health apps.",
      "Track sleep, stress, and hydration in real-time."
    ],
    img: "https://plus.unsplash.com/premium_photo-1664304773193-6ae2055228f0?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    title: "Feature No.3",
    heading: "Robotic Surgery Assistants",
    points: [
      "Microscopic precision with robotic arms.",
      "Minimally invasive procedures for quick recovery.",
      "AI assistance during complex operations.",
      "Worldwide access through remote telesurgery."
    ],
    img: "https://plus.unsplash.com/premium_photo-1664304394577-be16e7a1d1ac?q=80&w=1966&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 4,
    title: "Feature No.4",
    heading: "Telemedicine 2.0",
    points: [
      "High-quality video consultations.",
      "Remote prescriptions & instant e-pharmacy.",
      "Cross-device medical record synchronization.",
      "AI-chatbots assisting doctors 24/7."
    ],
    img: "https://plus.unsplash.com/premium_photo-1674116663183-cda597b56a84?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 5,
    title: "Feature No.5",
    heading: "Personalized Genomics",
    points: [
      "DNA-based health risk predictions.",
      "Tailored diet and lifestyle recommendations.",
      "Early detection of genetic disorders.",
      "Privacy-first storage of sensitive genomic data."
    ],
    img: "https://plus.unsplash.com/premium_photo-1676029884478-08c3617b4f76?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

// Animation Variants
const listVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.25,
      ease: "easeInOut"
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

export default function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);

  const prev = () =>
    setActive((a) => (a === 0 ? features.length - 1 : a - 1));
  const next = () =>
    setActive((a) => (a === features.length - 1 ? 0 : a + 1));

  // Scroll-driven switching
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top <= windowHeight * 0.5 && rect.bottom >= windowHeight * 0.5) {
        const progress = (windowHeight * 0.5 - rect.top) / rect.height;
        const index = Math.min(
          features.length - 1,
          Math.floor(progress * features.length)
        );
        setActive(index);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-white">
      <div style={{ height: `${features.length * 100}vh` }} className="relative">
        {/* Sticky showcase */}
        <div className="sticky top-0 h-screen flex items-center">
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-8 items-center w-full">

            {/* IMAGE PANEL */}
            <div className="flex flex-col items-center order-1 md:order-2">
              <motion.div
                className="w-44 h-[320px] sm:w-56 sm:h-[400px] border-4 border-black rounded-3xl overflow-hidden shadow-lg bg-black relative"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -80) {
                    next();
                  } else if (info.offset.x > 80) {
                    prev();
                  }
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={features[active].id}
                    src={features[active].img}
                    alt={features[active].heading}
                    className="absolute inset-0 w-full h-full object-cover"
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                </AnimatePresence>
              </motion.div>

              {/* DOTS NAV (mobile only) */}
              <div className="flex gap-2 mt-4 md:hidden">
                {features.map((_, idx) => (
                  <motion.button
                    key={idx}
                    onClick={() => setActive(idx)}
                    className="w-3 h-3 rounded-full"
                    animate={
                      active === idx
                        ? {
                            scale: [1, 1.3, 1],
                            backgroundColor: "#2563eb" // blue-600
                          }
                        : { scale: 1, backgroundColor: "#d1d5db" } // gray-300
                    }
                    transition={
                      active === idx
                        ? {
                            duration: 1.2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }
                        : { duration: 0.3 }
                    }
                  />
                ))}
              </div>
            </div>

            {/* LEFT CONTENT */}
            <div className="space-y-4 order-2 md:order-1 relative min-h-[220px] text-center md:text-left">
              <AnimatePresence mode="wait">
                <motion.div
                  key={features[active].id + "-text"}
                  layout
                  className="absolute md:static inset-0"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                >
                  <h4 className="text-blue-600 font-semibold tracking-wide">
                    {features[active].title}
                  </h4>
                  <h2 className="text-lg md:text-2xl font-bold text-gray-900">
                    {features[active].heading}
                  </h2>

                  <motion.ul
                    className="list-disc ml-5 md:ml-5 text-gray-600 text-sm space-y-1 text-left"
                    variants={listVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {features[active].points.map((p, idx) => (
                      <motion.li key={idx} variants={itemVariants}>
                        {p}
                      </motion.li>
                    ))}
                  </motion.ul>

                  {/* NAV BUTTONS */}
                  <div className="flex gap-6 pt-4 justify-center md:justify-start">
                    <button
                      onClick={prev}
                      className="text-blue-600 font-bold hover:underline"
                    >
                      ← Prev
                    </button>
                    <button
                      onClick={next}
                      className="text-blue-600 font-bold hover:underline"
                    >
                      Next →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT FEATURE LIST (desktop only) */}
            <div className="space-y-4 order-3 hidden md:block">
              <h3 className="text-gray-800 font-semibold">Feature Showcase</h3>
              <div className="flex flex-col space-y-3">
                {features.map((f, idx) => (
                  <button
                    key={f.id}
                    onClick={() => setActive(idx)}
                    className={`text-left border-l-2 pl-3 transition-all duration-300 ${
                      active === idx
                        ? "border-blue-500 text-blue-600 font-medium"
                        : "border-gray-300 text-gray-600 hover:text-black"
                    }`}
                  >
                    {f.heading}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
