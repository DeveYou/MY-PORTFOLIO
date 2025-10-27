import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  Code2,
  Database,
  Layout,
  Server,
  Smartphone,
  Cloud,
  GitBranch,
  Boxes,
} from 'lucide-react';

const skills = [
  { name: 'Frontend Development', icon: Layout, color: 'from-blue-500 to-cyan-500' },
  { name: 'Backend Development', icon: Server, color: 'from-purple-500 to-pink-500' },
  { name: 'Database Design', icon: Database, color: 'from-green-500 to-emerald-500' },
  { name: 'Mobile Development', icon: Smartphone, color: 'from-orange-500 to-red-500' },
  { name: 'Cloud Services', icon: Cloud, color: 'from-indigo-500 to-blue-500' },
  { name: 'Version Control', icon: GitBranch, color: 'from-pink-500 to-rose-500' },
  { name: 'API Development', icon: Code2, color: 'from-teal-500 to-cyan-500' },
  { name: 'DevOps', icon: Boxes, color: 'from-amber-500 to-orange-500' },
];

export const Skills = () => {
  const { t } = useTranslation();

  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{t('skills.title')}</h2>
          <p className="text-lg text-muted-foreground">{t('skills.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="relative group"
            >
              <div className="bg-card p-8 rounded-2xl border border-border card-hover h-full">
                <div className="relative mb-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${skill.color} p-4 shadow-lg`}
                  >
                    <skill.icon className="w-full h-full text-white" />
                  </motion.div>
                  <motion.div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity`}
                  />
                </div>
                <h3 className="text-lg font-semibold">{skill.name}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
