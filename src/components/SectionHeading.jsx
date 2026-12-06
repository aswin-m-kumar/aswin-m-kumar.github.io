export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  className = '',
}) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-line" aria-hidden="true" />
        <p className="technical-label-lime">{eyebrow}</p>
      </div>

      <h2
        id={id}
        className="mt-5 max-w-4xl text-section font-medium text-ink"
      >
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-5 max-w-2xl text-fluid text-muted">{subtitle}</p>
      ) : null}
    </div>
  )
}
