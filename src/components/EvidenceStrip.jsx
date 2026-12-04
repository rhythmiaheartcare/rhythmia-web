import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import EvidenceFigures from './EvidenceFigures'

/** The evidence, in brief: the page's introduction and the research behind the formula. */
export default function EvidenceStrip() {
    return (
        <section className="section" id="evidence" data-surface="ink">
            <div className="container">
                <motion.div
                    className="strip-head"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div>
                        <h2 className="section-heading">Evidence Behind Every Ingredient</h2>
                        <p className="lead">
                            The science behind every ingredient in Rhythmia Heart Care,
                            developed by expert cardiologists to support your heart&rsquo;s
                            electrical rhythm and muscle function.
                        </p>
                    </div>
                    <Link to="/evidence" className="btn btn-secondary">
                        See the evidence
                        <ArrowRight size={18} strokeWidth={2} />
                    </Link>
                </motion.div>

                <EvidenceFigures />
            </div>
        </section>
    )
}
