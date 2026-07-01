import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

type Testimonial = {
  quote: string;
  name: string;
  designation: string;
  src: string;
};

export const AnimatedTestimonials = ({
  testimonials,
  autoplay = false,
}: {
  testimonials: Testimonial[];
  autoplay?: boolean;
}) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const isActive = (index: number) => {
    return index === active;
  };

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, 6000);
      return () => clearInterval(interval);
    }
  }, [autoplay]);

  const randomRotateY = (index: number) => {
    const rot = [3, -2, 4, -4, 2, -3];
    return rot[index % rot.length];
  };

  return (
    <div className="max-w-sm md:max-w-5xl mx-auto antialiased font-sans px-4 md:px-8 py-8">
      <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
        {/* Image column */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-full max-w-sm aspect-square md:aspect-auto">
            <AnimatePresence mode="popLayout">
              {testimonials.map((testimonial, index) => (
                isActive(index) && (
                  <motion.div
                    key={testimonial.name}
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                      rotate: randomRotateY(index),
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotate: 0,
                      y: 0,
                      zIndex: 10,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                      rotate: randomRotateY(index),
                      y: -10,
                      zIndex: 0,
                    }}
                    transition={{
                      duration: 0.4,
                      ease: "easeOut",
                    }}
                    className="absolute inset-0"
                  >
                    <img
                      src={testimonial.src}
                      alt={testimonial.name}
                      className="h-full w-full rounded-3xl object-cover object-center shadow-xl border border-neutral-200 dark:border-neutral-800"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Text column */}
        <div className="md:col-span-7 flex flex-col justify-between py-2 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{
                y: 15,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: -15,
                opacity: 0,
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
            >
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
                {testimonials[active].name}
              </h3>
              <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mt-1 uppercase tracking-wider">
                {testimonials[active].designation}
              </p>
              <div className="relative mt-6">
                <span className="absolute -top-6 -left-2 text-6xl text-emerald-500/20 font-serif select-none pointer-events-none">“</span>
                <p className="text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed italic relative z-10">
                  {testimonials[active].quote.split(" ").map((word, index) => (
                    <motion.span
                      key={index}
                      initial={{
                        filter: "blur(4px)",
                        opacity: 0,
                        y: 3,
                      }}
                      animate={{
                        filter: "blur(0px)",
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.2,
                        delay: index * 0.01,
                      }}
                      className="inline-block"
                    >
                      {word}&nbsp;
                    </motion.span>
                  ))}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-4 pt-8 md:pt-6">
            <button
              onClick={handlePrev}
              aria-label="Previous Testimonial"
              className="h-11 w-11 rounded-full bg-neutral-100 dark:bg-neutral-800/80 flex items-center justify-center border border-neutral-200 dark:border-neutral-700 hover:border-emerald-500 dark:hover:border-emerald-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 group transition-all duration-200 cursor-pointer"
            >
              <IconArrowLeft className="h-5 w-5 text-neutral-700 dark:text-neutral-300 group-hover:-translate-x-0.5 transition-transform duration-200" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Testimonial"
              className="h-11 w-11 rounded-full bg-neutral-100 dark:bg-neutral-800/80 flex items-center justify-center border border-neutral-200 dark:border-neutral-700 hover:border-emerald-500 dark:hover:border-emerald-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 group transition-all duration-200 cursor-pointer"
            >
              <IconArrowRight className="h-5 w-5 text-neutral-700 dark:text-neutral-300 group-hover:translate-x-0.5 transition-transform duration-200" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
