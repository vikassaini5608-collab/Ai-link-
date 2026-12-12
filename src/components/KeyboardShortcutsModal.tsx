import { Keyboard, X } from "lucide-react";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShortcutItem {
  keys: string[];
  label: string;
  description: string;
}

const SHORTCUT_ITEMS: ShortcutItem[] = [
  {
    keys: ["Space"],
    label: "Play / Pause",
    description: "Start, pause, or resume narration from the active segment",
  },
  {
    keys: ["Alt", "→"],
    label: "Next Segment",
    description: "Advance to the following narration segment",
  },
  {
    keys: ["Alt", "←"],
    label: "Previous Segment",
    description: "Restart the current segment or move to the previous one",
  },
  {
    keys: ["?"],
    label: "Keyboard Shortcuts",
    description: "Toggle this shortcuts reference modal",
  },
  {
    keys: ["Esc"],
    label: "Close Modal",
    description: "Dismiss the shortcuts dialog or active overlay",
  },
];

export function KeyboardShortcutsModal({
  isOpen,
  onClose,
}: KeyboardShortcutsModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="keyboard-shortcuts-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close keyboard shortcuts"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white dark:bg-[#161B22] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <Keyboard
              className="w-4 h-4 text-[#2B4C7E] dark:text-[#7DA6E8] shrink-0"
              aria-hidden="true"
            />
            <h2
              id="keyboard-shortcuts-title"
              className="text-base font-semibold text-slate-900 dark:text-slate-100"
            >
              Keyboard Shortcuts
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close keyboard shortcuts"
            className="min-h-[44px] min-w-[44px] -mr-2 inline-flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="divide-y divide-slate-100 dark:divide-slate-800/80 px-5 py-2">
          {SHORTCUT_ITEMS.map((item) => (
            <li
              key={item.label}
              className="flex items-center justify-between gap-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {item.label}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {item.keys.map((key, idx) => (
                  <span key={`${item.label}-${key}`} className="inline-flex items-center gap-1">
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-xs text-slate-400 dark:text-slate-500"
                      >
                        +
                      </span>
                    )}
                    <kbd className="min-w-[28px] px-2 py-1 text-center text-xs font-mono-num font-semibold rounded-lg bg-slate-100 dark:bg-[#0E1116] border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 shadow-2xs">
                      {key}
                    </kbd>
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <div className="px-5 py-3 bg-slate-50 dark:bg-[#0E1116]/70 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500 dark:text-slate-400">
          Shortcuts are paused while typing inside the story editor or text inputs.
        </div>
      </div>
    </div>
  );
}
