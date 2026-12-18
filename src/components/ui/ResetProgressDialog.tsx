"use client";

import { AlertTriangle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useGame } from "@/lib/game-context";

interface ResetProgressDialogProps {
  open: boolean;
  onClose: () => void;
}

export function ResetProgressDialog({ open, onClose }: ResetProgressDialogProps) {
  const { resetProgress } = useGame();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-center bg-ink-deep/60 p-4 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-title"
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-md rounded-lg border border-rule bg-paper p-6 shadow-2xl"
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.2, ease: [0.22, 0.61, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-stamp/12 text-stamp">
                <AlertTriangle size={18} />
              </span>
              <div>
                <p className="label-cap text-[0.6rem] text-mute">Konfirmasi tindakan</p>
                <h2 id="reset-title" className="mt-1 font-display text-lg font-extrabold text-ink">
                  Reset seluruh progres?
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Tutup dialog"
                className="ml-auto rounded-md p-1.5 text-mute transition hover:bg-paper-2 hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-mute">
              Nama pemain, total XP, status kelima misi, skor, dan seluruh lencana pencapaian akan
              dihapus dari penyimpanan peramban. Tindakan ini tidak dapat dibatalkan.
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                onClick={onClose}
                className="rounded-md border border-rule bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-paper-2"
              >
                Batal
              </button>
              <button
                onClick={() => {
                  resetProgress();
                  onClose();
                }}
                className="rounded-md bg-stamp px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-95"
              >
                Ya, hapus progres
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
