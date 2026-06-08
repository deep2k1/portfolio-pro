interface SectionLabelProps {
  label: string
  title: string
  subtitle?: string
}

export default function SectionLabel({ label, title, subtitle }: SectionLabelProps) {
  return (
    <div className="mb-14">
      <p className="text-xs text-accent-green uppercase tracking-[0.15em] font-medium mb-3">
        {label}
      </p>
      <h2 className="font-syne font-bold text-4xl md:text-5xl text-white tracking-tight leading-tight mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-base font-light max-w-lg">{subtitle}</p>
      )}
    </div>
  )
}
