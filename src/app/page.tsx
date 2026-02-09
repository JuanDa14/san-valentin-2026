"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const messages = [
  "Mi chinita linda, eres mi complemento perfecto, mi mejor amiga y el regalo más hermoso que la vida me pudo dar. Gracias por existir, mi amor. 💕✨",

  "Mi princesita hermosa, a tu lado todo se siente más ligero, más bonito y lleno de magia. Contigo cada día es una bendición. 💖",

  "Mi amorchi precioso, me haces querer ser una mejor persona cada día. Tu amor me inspira a crecer y ser mi mejor versión. 🌟💗",

  "Mi corazón, amo cada abrazo tuyo, cada sonrisa que ilumina mi mundo y cada pequeño detalle que me regalas con tanto cariño. 🥰💝",

  "Mi vida, tu risa es mi sonido favorito en el universo y estar entre tus brazos es mi lugar más seguro. Eres mi hogar. 🏡💓",

  "Mi chinita bella, gracias por caminar a mi lado, por creer en nosotros y por llenar mis días de amor y felicidad. 👫💞",

  "Mi princesita del alma, tus ojos me recuerdan cada día que el amor verdadero sí existe y que lo encontré en ti. 👀✨💕",

  "Mi amorchi lindo, contigo aprendí que los pequeños momentos son los más importantes y que en cada detalle está tu amor. 💖",

  "Mi corazón hermoso, eres mi paz en medio del caos, mi impulso para seguir adelante y la mejor decisión de mi vida. 💪💗",

  "Mi vida entera, quiero seguir creando recuerdos mágicos contigo, hoy, mañana y siempre. Te amo infinitamente. 💝♾️",

  "Mi chinita preciosa, sé que no siempre es fácil entendernos, pero cada día elegimos amarnos, elegirnos y luchar por nosotros. Eso es lo que más amo de lo nuestro: que siempre nos elegimos. 💑💕",

  "Mi princesita adorada, lo que iniciamos en un simple momento se ha convertido en mi mayor deseo, en mi sueño más bonitos y en el futuro que quiero construir a tu lado para siempre. 💍💖✨"
];

const heartPalette = ["#ff4f87", "#ff7eb6", "#ffd6a5", "#ff9aa2", "#d42c4b"];

function HeartsRain() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: 6 + Math.random() * 4,
        size: 18 + Math.random() * 20,
        color: heartPalette[index % heartPalette.length],
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart-float"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}px`,
            color: heart.color,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  const [step, setStep] = useState<"cards" | "question" | "yes">("cards");
  const [revealed, setRevealed] = useState<boolean[]>(
    () => new Array(messages.length).fill(false),
  );
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const revealedCount = revealed.filter(Boolean).length;
  const allRead = revealedCount === messages.length;

  useEffect(() => {
    if (!hasInteracted || !audioRef.current) return;
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => undefined);
  }, [hasInteracted]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = 0.4;
  }, []);

  const revealCard = (index: number) => {
    setHasInteracted(true);
    setRevealed((prev) =>
      prev.map((value, current) => (current === index ? true : value)),
    );
  };

  const moveNoButton = () => {
    setNoPosition({
      x: Math.random() * 180 - 90,
      y: Math.random() * 80 - 40,
    });
  };

  const toggleAudio = async () => {
    setHasInteracted(true);
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (_) {
        setIsPlaying(false);
      }
      return;
    }

    audioRef.current.pause();
    setIsPlaying(false);
  };

  return (
    <div className="relative min-h-screen px-6 py-10 sm:px-10 lg:px-16">
      <audio ref={audioRef} src="/audio/valentin.mp3" loop
      
      />

      <header className="mx-auto mb-10 flex max-w-5xl flex-col gap-4 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[color:var(--valentine-red)]">
          Para mi persona favorita
        </p>
        <h1 className="text-4xl font-semibold text-[color:var(--valentine-plum)] sm:text-5xl lg:text-6xl">
          Hecho con todo mi corazón y amor. 💖
        </h1>
        <p className="mx-auto max-w-2xl text-base text-[color:var(--valentine-plum)]/70 sm:text-lg">
          Abre cada carta y siente lo mucho que te amo. Cuando termines, tengo una
          pregunta especial.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={toggleAudio}
            className="rounded-full border border-[color:var(--valentine-rose)] px-5 py-2 text-sm font-semibold text-[color:var(--valentine-rose)] transition hover:bg-[color:var(--valentine-rose)] hover:text-white"
          >
            {isPlaying ? "Pausar musica" : "Reproducir musica"}
          </button>
          {/* <span className="text-xs text-[color:var(--valentine-plum)]/60">
            Usa un audio en `public/audio/valentin.mp3`
          </span> */}
        </div>
      </header>

      <AnimatePresence mode="wait">
        {step === "cards" && (
          <motion.section
            key="cards"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mx-auto flex max-w-6xl flex-col gap-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[color:var(--valentine-red)]">
                Cartas leidas: {revealedCount}/{messages.length} 💖
              </p>
              {allRead && (
                <motion.button
                  type="button"
                  onClick={() => setStep("question")}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-full bg-[color:var(--valentine-red)] px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-[color:var(--valentine-red)]/40"
                >
                  Siguiente
                </motion.button>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {messages.map((message, index) => {
                const isOpen = revealed[index];
                return (
                  <motion.button
                    key={message}
                    type="button"
                    onClick={() => revealCard(index)}
                    className={`glass-card relative flex min-h-[300px] w-full flex-col justify-between rounded-3xl p-6 text-left transition ${isOpen
                        ? "border-[color:var(--valentine-red)]"
                        : "hover:-translate-y-1"
                      }`}
                    style={{ perspective: 1000 }}
                    initial={{ opacity: 0, y: 30, rotate: -2 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <motion.div
                      className="h-full w-full"
                      animate={{ rotateY: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.6, ease: "easeInOut" }}
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <div
                        className="absolute inset-0 flex h-full w-full flex-col justify-between"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase tracking-[0.2em] text-[color:var(--valentine-rose)]">
                            Carta {index + 1}
                          </span>
                          <span className="text-lg text-[color:var(--valentine-rose)]">&lt;3</span>
                        </div>
                        <p className="mt-4 text-base font-medium text-[color:var(--valentine-plum)]">
                          Toca para abrime
                        </p>
                        <span className="text-xs text-[color:var(--valentine-plum)]/60">
                          Haz click para leer
                        </span>
                      </div>
                      <div
                        className="absolute inset-0 flex h-full w-full flex-col justify-between"
                        style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase tracking-[0.2em] text-[color:var(--valentine-rose)]">
                            Carta {index + 1}
                          </span>
                          <span className="text-lg text-[color:var(--valentine-rose)]">&lt;3</span>
                        </div>
                        <p className="mt-4 text-base font-medium text-[color:var(--valentine-plum)]">
                          {message}
                        </p>
                        <span className="text-xs text-[color:var(--valentine-plum)]/60">
                          Gracias por leerme :3
                        </span>
                      </div>
                    </motion.div>
                  </motion.button>
                );
              })}
            </div>
            {allRead && (
                <motion.button
                  type="button"
                  onClick={() => setStep("question")}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-full bg-[color:var(--valentine-red)] px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-[color:var(--valentine-red)]/40"
                >
                  Siguiente
                </motion.button>
              )}
          </motion.section>
        )}

        {step === "question" && (
          <motion.section
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center"
          >
            <div className="glass-card w-full max-w-3xl rounded-[32px] p-8 sm:p-12">
              <Image
                src="/gifs/valentin-1.gif"
                alt="San Valentin"
                width={208}
                height={208}
                unoptimized
                className="mx-auto mb-6 h-52 w-52 rounded-3xl object-cover"
              />
              <h2 className="text-3xl font-semibold text-[color:var(--valentine-plum)] sm:text-4xl">
                Mi amor, me gustaria pregutarte si quieres ser mi San Valentin? 🥹
              </h2>
              <p className="mt-3 text-base text-[color:var(--valentine-plum)]/70">
                Tengo el corazon lleno de amor por ti. Elige tu respuesta. 
              </p>
              <div className="relative mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
                <motion.button
                  type="button"
                  onClick={() => setStep("yes")}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full bg-[color:var(--valentine-red)] px-8 py-3 text-lg font-semibold text-white shadow-lg shadow-[color:var(--valentine-red)]/40"
                >
                  Si
                </motion.button>
                <div className="relative h-16 w-44">
                  <motion.button
                    type="button"
                    onMouseEnter={moveNoButton}
                    onFocus={moveNoButton}
                    onTouchStart={moveNoButton}
                    onClick={moveNoButton}
                    animate={{ x: noPosition.x, y: noPosition.y }}
                    transition={{ type: "spring", stiffness: 220, damping: 12 }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[color:var(--valentine-rose)] px-8 py-3 text-lg font-semibold text-[color:var(--valentine-rose)]"
                  >
                    No
                  </motion.button>
                </div>
              </div>
              {/* <p className="mt-6 text-xs text-[color:var(--valentine-plum)]/60">
                Usa un gif en `public/gifs/valentin-1.gif`
              </p> */}
            </div>
          </motion.section>
        )}

        {step === "yes" && (
          <motion.section
            key="yes"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 text-center"
          >
            <HeartsRain />
            <div className="glass-card w-full max-w-3xl rounded-[32px] p-8 sm:p-12">
              <Image
                src="/gifs/valentin-2.gif"
                alt="Gracias por decir que si"
                width={208}
                height={208}
                unoptimized
                className="mx-auto mb-6 h-52 w-52 rounded-3xl object-cover"
              />
              <h2 className="text-3xl font-semibold text-[color:var(--valentine-plum)] sm:text-4xl">
               Sabia que ibas a decir que si! 🥰
              </h2>
              <p className="mt-4 text-base text-[color:var(--valentine-plum)]/70">
                Prometo cuidarte, amarte y celebrar cada momento contigo. Eres mi
                mejor regalo. 😘❤️
              </p>
              <p className="mt-6 text-sm font-semibold text-[color:var(--valentine-red)]">
                Te amo con todo mi corazon. Mi chinita preciosa.
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
