import React from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaUtensils,
  FaAward,
  FaStar
} from "react-icons/fa";
import "./Hero.css";
import HeroImage from "../../assets/logo.png";

function Hero() {
  return (
    <section className="hero">

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <div className="hero-container">

        {/* Left Side */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <motion.span
            className="hero-badge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            🕉️ चौक, वाराणसी • बनारसी स्वाद की पहचान
          </motion.span>

          <h1>
            बनारस का
            <span> असली स्वाद</span>
          </h1>

          <h2>
            गरमा-गरम कचौड़ी, जलेबी और समोसा
          </h2>

          <p>
            श्री हरि ओम जलपान में आपका स्वागत है।
            वर्षों से हम बनारस के पारंपरिक स्वाद को
            अपने ग्राहकों तक पहुँचा रहे हैं।
            ताज़ी कचौड़ी-सब्जी, कुरकुरी जलेबी,
            स्वादिष्ट समोसे और अन्य व्यंजन
            शुद्ध सामग्री एवं पारंपरिक विधि से तैयार किए जाते हैं।
          </p>

          <div className="hero-buttons">

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="primary-btn"
            >
              अभी ऑर्डर करें
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="secondary-btn"
            >
              मेन्यू देखें
            </motion.button>

          </div>

          <div className="hero-stats">

            <div className="stat-card">
              <FaUsers />
              <h3>5000+</h3>
              <p>संतुष्ट ग्राहक</p>
            </div>

            <div className="stat-card">
              <FaUtensils />
              <h3>20+</h3>
              <p>स्वादिष्ट व्यंजन</p>
            </div>

            <div className="stat-card">
              <FaAward />
              <h3>25+</h3>
              <p>विश्वास के वर्ष</p>
            </div>

          </div>

        </motion.div>

        {/* Right Side */}

        <motion.div
          className="hero-image-section"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="glass-circle"></div>

          <motion.img
            src={HeroImage}
            alt="श्री हरि ओम जलपान"
            className="hero-image"
            animate={{
              y: [0, -15, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity
            }}
          />

          <motion.div
            className="floating-card card1"
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity
            }}
          >
            🥨 ताज़ी जलेबी
          </motion.div>

          <motion.div
            className="floating-card card2"
            animate={{
              y: [0, 10, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity
            }}
          >
            🥟 गरमा-गरम समोसा
          </motion.div>

          <motion.div
            className="floating-card card3"
            animate={{
              y: [0, -15, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity
            }}
          >
            🍛 कचौड़ी-सब्जी
          </motion.div>

          <motion.div
            className="rating-card"
            animate={{
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity
            }}
          >
            <FaStar />
            <span>4.9 रेटिंग</span>
          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;