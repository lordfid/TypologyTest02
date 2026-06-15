import { motion } from 'motion/react';
import { Award, Layers, HelpCircle, Activity } from 'lucide-react';

type StartScreenProps = {
  hasSavedAnswers: boolean;
  totalQuestions: number;
  onStart: () => void;
  onResume: () => void;
  onReset: () => void;
};

export function StartScreen({ hasSavedAnswers, totalQuestions, onStart, onResume, onReset }: StartScreenProps) {
  return (
    <main className="startScreen max-w-4xl mx-auto px-4 py-16 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="heroCard p-6 md:p-12 overflow-hidden relative"
      >
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-radial from-[var(--accentSoft)] to-transparent opacity-45 pointer-events-none rounded-full blur-3xl transform translate-x-20 -translate-y-20" />

        <p className="eyebrow flex items-center gap-2">
          <Activity size={14} className="animate-pulse" />
          KUALIFIKASI INSTRUMEN INTEGRATIF PENYINGKAP BATIN
        </p>
        
        <h1 className="text-4xl md:text-6xl font-sans font-bold tracking-tight text-[var(--text)] mt-4 mb-6 leading-tight">
          Tes Kepribadian <span className="text-gradient">Mendalam</span>
        </h1>
        
        <p className="heroText text-lg md:text-xl text-[var(--muted)] leading-relaxed mb-8">
          Jelajahi dinamika batiniah tersembunyi lewat 30 situasi hidup terpadu. Ungkap pola kognitif, motivasi bawah sadar, topeng ego, respon saat krisis, hingga relasi intim secara komprehensif.
        </p>

        <div className="noticeBox mb-10 flex gap-4 items-start text-sm leading-relaxed border-l-4 border-[var(--accent)]">
          <Award size={20} className="text-[var(--accent)] shrink-0 mt-0.5" />
          <div>
            <strong>Catatan Interpretatif:</strong> Instrumen ini dirancang secara independen berdasarkan integrasi teoretis fungsi kognitif Jung (MBTI), dinamika krisis Enneagram, Instinctual Stacking, dan Psychosophy. Hasil dibaca sebagai bahasa kemungkinan, bukan diagnosis mutlak.
          </div>
        </div>

        <div className="statsGrid grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 text-center sm:text-left">
          <div className="statItem">
            <div className="flex items-center gap-2 mb-1 justify-center sm:justify-start">
              <HelpCircle size={16} className="text-[var(--accent)]" />
              <strong>{totalQuestions}</strong>
            </div>
            <span>Situasi Hidup Holistik</span>
          </div>
          <div className="statItem">
            <div className="flex items-center gap-2 mb-1 justify-center sm:justify-start">
              <Layers size={16} className="text-[var(--accent)]" />
              <strong>32+</strong>
            </div>
            <span>Aspek Kepribadian Dibedah</span>
          </div>
          <div className="statItem">
            <div className="flex items-center gap-2 mb-1 justify-center sm:justify-start">
              <award-icon size={16} className="text-[var(--accent)]" />
              <strong>400+</strong>
            </div>
            <span>Bobot Sinyal Batin Lintas Sektoral</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[var(--line)]">
          <button
            id="start-test-btn"
            className="primaryBtn flex-1 py-4 text-center font-bold tracking-wide transition-all shadow-md active:scale-95"
            type="button"
            onClick={onStart}
          >
            Mulai Penjelajahan
          </button>
          
          {hasSavedAnswers && (
            <button
              id="resume-test-btn"
              className="secondaryBtn flex-1 py-4 font-bold tracking-wide transition-all shadow-sm active:scale-95"
              type="button"
              onClick={onResume}
            >
              Lanjutkan Sesi Sebelumnya
            </button>
          )}

          {hasSavedAnswers && (
            <button
              id="clear-answers`btn"
              className="ghostBtn py-4 px-6 text-sm font-semibold hover:text-red-500 hover:border-red-500/20 active:scale-95"
              type="button"
              onClick={onReset}
            >
              Hapus Progress
            </button>
          )}
        </div>
      </motion.div>
    </main>
  );
}
