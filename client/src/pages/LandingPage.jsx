import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Check,
  TrendingUp,
  ScanLine,
  CheckCircle2,
  BellRing,
  Wallet,
  Receipt,
  PenLine,
  FileText,
  Users,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/cn.js";

import AILogo from "@/components/layout/AILogo";
import SkipLink from "@/components/ui/SkipLink";
import LandingNav from "@/components/landing/LandingNav";
import HeroSection from "@/components/landing/HeroSection";
import MarqueeSection from "@/components/landing/MarqueeSection";
import AISection from "@/components/landing/AISection";
import CoreSection from "@/components/landing/CoreSection";
import CTASection from "@/components/landing/CTASection";
import LandingFooter from "@/components/landing/LandingFooter";



const TEAL = "#0d9488";
const TEAL_DARK = "#0f766e";

export default function LandingPage() {
  useEffect(() => {
    const prev = document.documentElement.getAttribute("data-theme");
    document.documentElement.setAttribute("data-theme", "light");
    return () => {
      if (prev) document.documentElement.setAttribute("data-theme", prev);
    };
  }, []);

  return (
    <div className="min-h-dvh bg-white text-[#0c1a17] overflow-x-clip antialiased">
      <SkipLink />
      <LandingNav />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <HeroSection />
        <MarqueeSection />
        <AISection />
        <CoreSection />
        <CTASection />
      </main>

      <LandingFooter />
    </div>
  );
}