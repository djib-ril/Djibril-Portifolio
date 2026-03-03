import { motion } from 'motion/react';
import { Award, ExternalLink, Star, Github } from 'lucide-react';

export function Projects() {
  return (
    <section className="py-20 px-6 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Featured <span className="text-green-500">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-green-500 mb-12"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Winner Badge */}
          <div className="absolute -top-4 -right-4 z-20">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center border-4 border-[#0a0a0a]"
            >
              <div className="text-center">
                <Star className="w-6 h-6 text-black mx-auto mb-1" />
                <p className="text-black text-xs font-bold">1ST</p>
                <p className="text-black text-xs font-bold">PLACE</p>
              </div>
            </motion.div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-green-500/50 bg-white/5">
            <div className="absolute inset-0 bg-green-500/5"></div>
            
            <div className="relative grid md:grid-cols-2 gap-0">
              <div className="relative h-[400px]">
                <img
                  src="https://images.squarespace-cdn.com/content/v1/5a820ae0e45a7c13e22de06c/411897b7-f3a5-4f4d-a0e0-a59c4d0db6c5/MAIN.jpg?format=2500w"
                  alt="Mariana 01 Project"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0a]/50"></div>
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full mb-4 w-fit">
                  <Award className="w-4 h-4 text-green-500" />
                  <span className="text-green-500 text-sm font-semibold">Science Fair Winner</span>
                </div>

                <h3 className="text-4xl font-bold text-white mb-4">
                  Mariana <span className="text-green-500">01</span>
                </h3>

                <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                  My award-winning science fair project that tackles one of Rwanda's largest challenges.
                  Mariana 01 represents innovative thinking and practical solutions to real-world problems.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-400">First place winner at the school science fair</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-400">Addresses critical challenges in Rwanda</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-400">Featured in ASYV success stories</p>
                  </div>
                </div>

                <a
                  href="https://www.asyv.org/stories/2025/4/29/how-our-kids-are-tackling-rwandas-largest-challenges"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-black font-semibold rounded-lg hover:bg-green-400 transition-colors w-fit"
                >
                  Read Full Story
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Robotics Project */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 p-8 bg-white/5 rounded-2xl border border-white/10"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full mb-4">
                <span className="text-green-500 text-sm font-semibold">Robotics</span>
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Robotics Projects</h3>
              <p className="text-gray-300 leading-relaxed">
                Designed and built various robotics projects, earning multiple certificates for
                innovation in hardware integration, automation, and intelligent system design.
              </p>
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1562758778-e5638b5b6607?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdGljcyUyMGNvbXBldGl0aW9uJTIwc3R1ZGVudHN8ZW58MXx8fHwxNzcxNzQ1Nzk0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Robotics"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Visit More Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/djib-ril"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-green-500/50 text-white font-semibold rounded-lg hover:bg-green-500 hover:text-black transition-all group"
          >
            <Github className="w-5 h-5" />
            Visit More Projects
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}