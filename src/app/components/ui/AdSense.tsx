import { useEffect } from "react";

interface AdSenseProps {
  adSlot?: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export function AdSense({
  adSlot = "default",
  adFormat = "auto",
  fullWidthResponsive = true,
  style,
  className = "",
}: AdSenseProps) {
  useEffect(() => {
    // Only execute script injection if we are in production
    if (!import.meta.env.DEV) {
      const timer = setTimeout(() => {
        try {
          // @ts-ignore
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (err) {
          console.error("AdSense push error:", err);
        }
      }, 200);

      return () => clearTimeout(timer);
    }
  }, []);

  if (import.meta.env.DEV) {
    // Beautiful placeholder for development mode to fit a premium theme
    return (
      <div
        className={`my-8 mx-auto w-full max-w-4xl p-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 flex flex-col items-center justify-center min-h-[140px] relative overflow-hidden transition-all duration-200 hover:border-[#1F9EB6]/40 hover:bg-[#BFEAF0]/5 ${className}`}
        style={style}
      >
        {/* Subtle decorative grid patterns */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <span className="absolute top-3 right-4 text-[9px] font-extrabold uppercase tracking-widest text-[#178A9F] bg-[#BFEAF0]/40 border border-[#BFEAF0]/60 px-2.5 py-1 rounded-full">
          AdSense Dev Placeholder
        </span>
        
        <div className="flex flex-col items-center gap-2 z-10 text-center">
          <div className="text-xs font-bold text-slate-400 tracking-wider uppercase">Advertisement Space</div>
          <div className="text-[11px] font-mono text-slate-500 bg-white px-3 py-1.5 rounded-lg border border-slate-100 shadow-sm">
            Slot: <span className="font-semibold text-slate-700">{adSlot}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`my-8 flex justify-center overflow-hidden w-full ${className}`} style={style}>
      <ins
        className="adsbygoogle"
        style={style || { display: "block" }}
        data-ad-client="ca-pub-9324527709917746"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
      />
    </div>
  );
}
