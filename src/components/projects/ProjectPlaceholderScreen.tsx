type ProjectPlaceholderScreenProps = {
  name: string;
  category: string;
  accent: string;
  variant?: "home" | "scan" | "control" | "audio" | "map" | "chart";
  label?: string;
};

export function ProjectPlaceholderScreen({
  name,
  category,
  accent,
  variant = "home",
  label = "Placeholder UI",
}: ProjectPlaceholderScreenProps) {
  return (
    <div
      className="flex h-full min-h-[420px] flex-col bg-[#0F1115] p-4 text-white"
      style={{
        backgroundImage: `radial-gradient(circle at top, ${accent}22, transparent 55%)`,
      }}
    >
      <div className="mb-4 flex items-center justify-between text-[10px] text-white/50">
        <span>9:41</span>
        <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] uppercase tracking-wider">
          {label}
        </span>
      </div>

      <div className="mb-3">
        <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: accent }}>
          {category}
        </p>
        <h3 className="mt-1 text-lg font-semibold">{name}</h3>
      </div>

      {variant === "home" ? (
        <>
          <div className="mb-3 rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="h-2 w-20 rounded bg-white/20" />
            <div className="mt-3 h-16 rounded-xl" style={{ background: `${accent}33` }} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="h-8 w-8 rounded-lg" style={{ background: `${accent}44` }} />
                <div className="mt-2 h-2 w-12 rounded bg-white/20" />
              </div>
            ))}
          </div>
        </>
      ) : null}

      {variant === "scan" ? (
        <div className="flex flex-1 flex-col items-center justify-center">
          <div
            className="flex h-40 w-40 items-center justify-center rounded-3xl border-2 border-dashed"
            style={{ borderColor: accent }}
          >
            <div className="h-1 w-24 rounded" style={{ background: accent }} />
          </div>
          <p className="mt-4 text-center text-xs text-white/60">Scan product barcode</p>
        </div>
      ) : null}

      {variant === "control" ? (
        <div className="space-y-3">
          {["Living Room", "Kitchen", "Bedroom"].map((room) => (
            <div
              key={room}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
            >
              <span className="text-sm">{room}</span>
              <span
                className="h-6 w-10 rounded-full"
                style={{ background: `${accent}66` }}
              />
            </div>
          ))}
        </div>
      ) : null}

      {variant === "audio" ? (
        <div className="flex flex-1 flex-col justify-center">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-center">
            <p className="text-sm text-white/70">Surah Al-Baqarah</p>
            <div className="mt-4 flex items-end justify-center gap-1">
              {[12, 22, 16, 28, 18, 24, 14, 20].map((h, i) => (
                <div
                  key={i}
                  className="w-2 rounded-full"
                  style={{ height: h, background: accent }}
                />
              ))}
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full" style={{ background: accent }} />
            </div>
          </div>
        </div>
      ) : null}

      {variant === "map" ? (
        <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-[#152033]">
          <div className="absolute inset-6 rounded-full border border-white/10" />
          <div className="absolute inset-12 rounded-full border border-white/10" />
          <div
            className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: accent }}
          />
          <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-black/50 p-3 backdrop-blur">
            <div className="h-2 w-24 rounded bg-white/30" />
            <div className="mt-2 h-2 w-16 rounded bg-white/15" />
          </div>
        </div>
      ) : null}

      {variant === "chart" ? (
        <div className="flex flex-1 flex-col justify-end rounded-2xl border border-white/10 bg-white/5 p-4">
          <svg viewBox="0 0 200 80" className="w-full">
            <path
              d="M0 40 Q 25 10, 50 35 T 100 30 T 150 45 T 200 20"
              fill="none"
              stroke={accent}
              strokeWidth="2"
            />
          </svg>
          <p className="mt-3 text-xs text-white/50">EEG signal visualization</p>
        </div>
      ) : null}

      <p className="mt-auto pt-4 text-center text-[9px] uppercase tracking-[0.18em] text-white/30">
        Placeholder UI
      </p>
    </div>
  );
}
