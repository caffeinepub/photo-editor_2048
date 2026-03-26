import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const ORIGINAL_SRC =
  "/assets/uploads/img_20260326_062544-019d2b5e-1445-77cc-a06c-d41a4acb735b-1.jpg";
const EDITED_SRC = "/assets/generated/edited_photo_enhanced.dim_1080x1080.jpg";

export default function App() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="w-full py-6 px-4 flex items-center justify-center border-b border-border">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5 text-primary" />
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            एडिटेड फोटो
          </h1>
          <Sparkles className="w-5 h-5 text-primary" />
        </motion.div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 gap-12">
        {/* Hero edited photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative rounded-2xl overflow-hidden shadow-glow border border-border max-w-lg w-full"
          data-ocid="photo.card"
        >
          <img
            src={EDITED_SRC}
            alt="एडिटेड"
            className="w-full h-auto block object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-4 flex items-end justify-between">
            <span className="text-sm font-body text-white/80 font-medium">
              ✨ AI Enhanced
            </span>
            <a
              href={EDITED_SRC}
              download="edited_photo.jpg"
              data-ocid="photo.download_button"
            >
              <Button
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 font-body font-semibold"
              >
                <Download className="w-4 h-4" />
                डाउनलोड करें
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Before / After comparison */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-full max-w-3xl"
          aria-label="Before and After comparison"
        >
          <h2 className="text-center font-display font-semibold text-muted-foreground mb-6 uppercase tracking-widest text-sm">
            Before &amp; After
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Before */}
            <div className="flex flex-col gap-2" data-ocid="comparison.item.1">
              <div className="rounded-xl overflow-hidden border border-border">
                <img
                  src={ORIGINAL_SRC}
                  alt="पहले"
                  className="w-full h-auto block object-cover"
                />
              </div>
              <p className="text-center font-body text-muted-foreground text-sm font-medium tracking-wide">
                पहले (Original)
              </p>
            </div>

            {/* Arrow - only on desktop */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <ArrowRight className="w-6 h-6 text-primary" />
            </div>

            {/* After */}
            <div className="flex flex-col gap-2" data-ocid="comparison.item.2">
              <div className="rounded-xl overflow-hidden border border-border shadow-glow">
                <img
                  src={EDITED_SRC}
                  alt="बाद में"
                  className="w-full h-auto block object-cover"
                />
              </div>
              <p className="text-center font-body text-primary text-sm font-semibold tracking-wide">
                बाद में (Edited) ✨
              </p>
            </div>
          </div>
        </motion.section>

        {/* Download CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <a
            href={EDITED_SRC}
            download="edited_photo.jpg"
            data-ocid="cta.download_button"
          >
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 font-display font-bold text-base px-8 shadow-glow"
            >
              <Download className="w-5 h-5" />
              फोटो डाउनलोड करें
            </Button>
          </a>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-5 text-center text-muted-foreground text-xs font-body border-t border-border">
        © {new Date().getFullYear()}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 hover:text-foreground transition-colors"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
