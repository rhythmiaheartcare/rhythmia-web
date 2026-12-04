import { motion } from 'framer-motion'

/* The research behind the formula, as two headline figures. Shared by the
   homepage's evidence strip and the evidence page so they always agree.
   "People studied", not "patients": many of the studies are population
   cohorts of healthy people. */
const FIGURES = [
    ['50+', 'published studies behind the formula'],
    ['1M+', 'people studied across that research'],
]

export default function EvidenceFigures({ animateOnView = true }) {
    const motionProps = animateOnView
        ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' } }
        : { animate: { opacity: 1, y: 0 } }

    return (
        <motion.div
            className="evidence-figures"
            initial={{ opacity: 0, y: 20 }}
            {...motionProps}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
            <p className="evidence-figures-intro">
                Every ingredient and dose in Rhythmia was chosen from the research:
            </p>
            <dl className="evidence-stats is-pair">
                {FIGURES.map(([num, label]) => (
                    <div key={num}>
                        <dt>{num}</dt>
                        <dd>{label}</dd>
                    </div>
                ))}
            </dl>
        </motion.div>
    )
}
