import { motion } from 'motion/react';
import { School, MapPin, Sparkles } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="min-h-screen py-20 px-6 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            About <span className="text-green-500">Me</span>
          </h2>
          <div className="w-20 h-1 bg-green-500 mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/20 rounded-2xl blur-3xl"></div>
              <img
                src="https://images.squarespace-cdn.com/content/v1/5a820ae0e45a7c13e22de06c/0b74c161-b7ad-4a51-b202-cba4c840e6cc/D+HEADSHOT.jpg"
                alt="Djibril Mugisha"
                className="relative rounded-2xl w-full border border-green-500/20"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate computer programmer and problem-solver, currently studying at{' '}
              <span className="text-green-500 font-semibold">Liquidnet Family High School</span> in{' '}
              <span className="text-green-500 font-semibold">Agahozo Shalom Youth Village</span>.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              My journey in technology is driven by a desire to create innovative solutions that address
              real-world challenges in Rwanda and beyond. From winning science fairs to earning international
              mathematics and robotics certificates, I'm constantly pushing the boundaries of what's possible.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <School className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">Education</h3>
                  <p className="text-gray-400">Liquidnet Family High School</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <MapPin className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">Location</h3>
                  <p className="text-gray-400">Agahozo Shalom Youth Village, Rwanda</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/10">
                <Sparkles className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-white font-semibold mb-1">Passion</h3>
                  <p className="text-gray-400">Creating technology that solves Rwanda's challenges</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}