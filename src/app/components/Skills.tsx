import { motion } from 'motion/react';
import { Code2, Cpu, Calculator, Lightbulb } from 'lucide-react';

const skills = [
  {
    icon: Code2,
    title: 'Programming',
    description: 'Building innovative software solutions with modern technologies',
    items: ['Web Development', 'Software Engineering', 'Problem Solving'],
  },
  {
    icon: Cpu,
    title: 'Robotics',
    description: 'Designing and building intelligent robotic systems',
    items: ['Hardware Integration', 'Automation', 'System Design'],
  },
  {
    icon: Calculator,
    title: 'Mathematics',
    description: 'Strong foundation in mathematical concepts and applications',
    items: ['Competitive Math', 'Algorithms', 'Analytical Thinking'],
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Creating solutions for real-world challenges',
    items: ['Project Design', 'Research', 'Creative Solutions'],
  },
];

export function Skills() {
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
            My <span className="text-green-500">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-green-500 mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="p-6 bg-white/5 rounded-xl border border-white/10 hover:border-green-500/50 transition-all"
              >
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{skill.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{skill.description}</p>
                <ul className="space-y-2">
                  {skill.items.map((item) => (
                    <li key={item} className="text-gray-500 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
