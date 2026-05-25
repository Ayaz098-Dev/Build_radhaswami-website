import './Hero.css'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="hero-section">
     <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="hero-card"
     >

        <h2 className="gradient-text">
          Humanity For Better World
        </h2>

        <p>
        Helping Humanity Through Spiritual Wisdom,
        Service & Community Empowerment.
      </p>
      </motion.div>
    </section>
  )
}

export default Hero