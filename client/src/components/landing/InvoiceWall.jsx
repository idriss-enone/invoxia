import { motion } from "framer-motion";
import { cn } from "@/lib/cn.js";
import { useReducedMotion } from "@/hooks/useMediaQuery";
import {
  InvoiceCard,
  RevenueCard,
  PaymentCard,
  ReceiptCard,
  ReminderCard,
  PaidCard,
  ClientCard,
  StatCard2,
  ExpenseCard,
} from "./WallCards";



function ScrollColumn({ cards, duration, direction, className }) {
  const reduce = useReducedMotion();

  const doubled = [...cards, ...cards];
  const from = direction === "up" ? "0%" : "-50%";
  const to = direction === "up" ? "-50%" : "0%";

  return (
    <div className={cn("w-[228px] shrink-0", className)}>
      <motion.div
        className="flex flex-col gap-3.5"
        animate={reduce ? { y: 0 } : { y: [from, to] }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration, repeat: Infinity, ease: "linear" }
        }
      >
        {doubled.map((c, i) => (
          <div key={i}>{c}</div>
        ))}
      </motion.div>
    </div>
  );
}

export default function InvoiceWall() {
  const colA = [
    <InvoiceCard key="a1" />,
    <RevenueCard key="a2" />,
    <PaymentCard key="a3" />,
  ];
  const colB = [
    <ReceiptCard key="b1" />,
    <ReminderCard key="b2" />,
    <PaidCard key="b3" />,
  ];
  const colC = [
    <ClientCard key="a1" />,
    <StatCard2 key="a2" />,
    <ExpenseCard key="a3" />,
  ];

  return (
    <div
      aria-hidden="true"
      className="relative h-[600px] overflow-hidden pointer-events-none select-none"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
      }}
    >
      <div className="absolute inset-0 flex justify-center gap-4">
        <ScrollColumn cards={colA} direction="up" duration={30} />
        <ScrollColumn cards={colB} direction="down" duration={36} />
        <ScrollColumn
          cards={colC}
          direction="up"
          duration={44}
          className="hidden xl:block"
        />
      </div>
    </div>
  );
}
