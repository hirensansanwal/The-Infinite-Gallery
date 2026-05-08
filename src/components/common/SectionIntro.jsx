import { motion } from 'framer-motion'

export function SectionIntro({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
  className = '',
}) {
  const alignClasses = align === 'left' ? 'items-start text-left' : 'items-center text-center'
  const titleColor = tone === 'dark' ? 'text-gallery-white' : 'text-gallery-ink'
  const copyColor = tone === 'dark' ? 'text-white/68' : 'text-gallery-muted'

  return (
    <motion.div
      className={`mx-auto flex max-w-3xl flex-col gap-4 ${alignClasses} ${className}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow ? (
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gallery-gold">
          {eyebrow}
        </span>
      ) : null}
      <h2 className={`balanced-title font-display text-4xl leading-tight md:text-6xl ${titleColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`max-w-2xl text-sm leading-7 md:text-base ${copyColor}`}>{description}</p>
      ) : null}
    </motion.div>
  )
}
