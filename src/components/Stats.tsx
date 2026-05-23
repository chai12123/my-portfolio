import { motion } from 'framer-motion'

const STATS = [
  { value: '8+', label: 'Years Experience' },
  { value: '60+', label: 'Projects Shipped' },
  { value: '100%', label: 'Committed' },
]

export default function Stats() {
  return (
    <section className="bg-bg py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="text-center py-8 border border-stroke rounded-3xl"
            >
              <div className="text-5xl md:text-6xl font-display italic text-text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
