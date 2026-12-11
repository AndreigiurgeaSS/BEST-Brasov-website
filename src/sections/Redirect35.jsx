import { motion } from "framer-motion";
import { HeartHandshake, CalendarClock, ArrowUpRight, Lock } from "lucide-react";
import { useTranslation } from "react-i18next";

// Schimbă în `true` pe 1 Ianuarie și înapoi în `false` după 25 Mai
const IS_FORM_OPEN = false;

// Link-ul extern către formularul de 3,5% (ex: redirectioneaza.ro/best-brasov)
const FORM_35_URL = "https://redirectioneaza.ro/"; // <-- Pune aici link-ul final când e gata

const Redirect35 = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#4F0028] via-[#380316] to-[#1e0404] border border-white/10 dark:border-rose-500/20 p-8 sm:p-12 shadow-2xl text-white"
        >
          {/* Glow subtil în fundal */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(251,113,133,0.22) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Stânga: Explicația */}
            <div className="lg:col-span-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-rose-200 text-xs font-bold uppercase tracking-wider mb-5">
                <HeartHandshake size={15} />
                <span>{t("redirect35.badge")}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight mb-4">
                {t("redirect35.titleStart")}{" "}
                <span className="text-rose-300">{t("redirect35.titleHighlight")}</span>{" "}
                {t("redirect35.titleEnd")}
              </h2>

              <p className="text-rose-100/85 text-sm sm:text-base leading-relaxed mb-5 max-w-2xl mx-auto lg:mx-0">
                {t("redirect35.description")}
              </p>

              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-rose-200/90 bg-black/25 border border-white/10 px-4 py-2 rounded-xl">
                <CalendarClock size={16} className="text-rose-300 shrink-0" />
                <span>{t("redirect35.period")}</span>
              </div>
            </div>

            {/* Dreapta: Cardul cu procentul + Butonul */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center bg-black/25 border border-white/10 rounded-3xl p-6 sm:p-7 text-center">
              <span className="text-5xl sm:text-6xl font-black text-rose-300 tracking-tight leading-none mb-2">
                3,5%
              </span>
              <p className="text-xs font-bold uppercase tracking-widest text-white/75 mb-6">
                {t("redirect35.zeroCost")}
              </p>

              {IS_FORM_OPEN ? (
                <>
                  <a
                    href={FORM_35_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-[#4F0028] hover:bg-rose-50 font-black text-sm uppercase tracking-wider shadow-lg hover:-translate-y-0.5 transition-all group"
                  >
                    <span>{t("redirect35.openBtn")}</span>
                    <ArrowUpRight
                      size={17}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                  <p className="mt-2.5 text-[11px] text-rose-200/80 leading-snug">
                    {t("redirect35.openNote")}
                  </p>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white/60 font-bold text-sm cursor-not-allowed select-none"
                  >
                    <Lock size={16} />
                    <span>{t("redirect35.closedBtn")}</span>
                  </button>
                  <p className="mt-2.5 text-[11px] text-rose-200/70 leading-snug">
                    {t("redirect35.closedNote")}
                  </p>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Redirect35;