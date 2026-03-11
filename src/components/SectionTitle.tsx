interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}

export default function SectionTitle({ title, subtitle, align = "center" }: SectionTitleProps) {
  if (align === "left") {
    return (
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
          {title}
        </h2>
        <div className="flex-1 h-px bg-gray-200" />
      </div>
    );
  }

  return (
    <div className="text-center mb-10">
      <h2 className="text-xs font-black tracking-widest text-red-700 uppercase">
        — {title} —
      </h2>
      {subtitle && <p className="text-gray-500 text-sm max-w-2xl mx-auto mt-3">{subtitle}</p>}
    </div>
  );
}
