import { motion } from 'motion/react';
import { Award, Trophy, Medal } from 'lucide-react';

const achievements = [
  {
    icon: Award,
    title: 'IYMC Mathematics Certificate',
    category: 'Mathematics',
    description: 'International Youth Math Challenge recognition for excellence in mathematics',
    year: '2024',
  },
  {
    icon: Award,
    title: 'AIMS Mathematics Certificate',
    category: 'Mathematics',
    description: 'African Institute for Mathematical Sciences certificate',
    year: '2024',
  },
  {
    icon: Trophy,
    title: 'Robotics Certificates',
    category: 'Technology',
    description: 'Multiple certificates in robotics design, programming, and competitions',
    year: '2023-2024',
  },
  {
    icon: Award,
    title: 'MUN Certificate',
    category: 'Leadership',
    description: 'Model United Nations conferences - Diplomacy, debate, and global leadership',
    year: '2024',
  },
];

export function Achievements() {
  return (
    <section className="py-20 px-6 bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Achievements & <span className="text-green-500">Certificates</span>
          </h2>
          <div className="w-20 h-1 bg-green-500 mb-12"></div>
        </motion.div>

        <div className="grid gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-green-500/5 rounded-2xl"></div>
                <div className="relative p-8 bg-white/5 rounded-2xl border border-white/10 hover:border-green-500/50 transition-all">
                  <div className="flex flex-col md:flex-row gap-6 items-start">
                    <div className="w-16 h-16 bg-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 text-green-500" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-white">{achievement.title}</h3>
                        <span className="px-3 py-1 bg-green-500/10 text-green-500 text-sm rounded-full border border-green-500/20">
                          {achievement.category}
                        </span>
                      </div>
                      <p className="text-gray-400 mb-4">{achievement.description}</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Medal className="w-4 h-4" />
                        <span>Achieved in {achievement.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 p-8 bg-green-500/10 rounded-2xl border border-green-500/20 text-center"
        >
          <img
            src="https://images.unsplash.com/photo-1581089778245-3ce67677f718?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoZW1hdGljcyUyMGJsYWNrYm9hcmQlMjBlcXVhdGlvbnMlMjBiZWF1dGlmdWx8ZW58MXx8fHwxNzcxODQwMTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Mathematics Excellence"
            className="w-full h-64 object-cover rounded-xl mb-6"
          />
          <h3 className="text-2xl font-bold text-white mb-3">Excellence in Mathematics</h3>
          <p className="text-gray-300 max-w-2xl mx-auto mb-6">
            Recognized internationally for outstanding performance in mathematics competitions,
            demonstrating strong analytical and problem-solving capabilities.
          </p>
          
          {/* Einstein Quote */}
          <div className="relative mt-8 p-6 bg-white/5 rounded-xl border border-green-500/30">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-4xl text-black">"</span>
            </div>
            <p className="text-lg text-green-400 italic mb-3 pt-4">
              "If you can't explain it simply, you don't understand it well enough"
            </p>
            <p className="text-gray-400 text-sm">— Albert Einstein</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}