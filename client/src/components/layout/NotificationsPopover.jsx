import { useRef, useState } from "react";
import {
  Bell,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Send,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { IconButton } from "@/components/ui/IconButton";

export function NotificationsPopover() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  return (
    <div ref={rootRef} className="relative">
      <IconButton onClick={() => setOpen((v) => !v)} title="Notifications">
        <Bell size={16} />
      </IconButton>
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute right-0 top-[52px] z-40 w-[380px] rounded-3xl bg-[var(--surface)]border border-[var(--border)] shadow-hover overflow-hidden"
            role="dialog"
            aria-label="Notifications"
          >
            Cette aside arrive bientôt.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
