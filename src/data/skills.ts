export interface SkillGroup { name: string; items: string[] }

export const skills: SkillGroup[] = [
  { name: 'Languages', items: ['Python', 'C', 'C++', 'JavaScript', 'Dart', 'R', 'SQL'] },
  { name: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Transformers', 'NLP', 'Time series', 'Data mining'] },
  { name: 'Systems', items: ['Model compilation', 'Graph optimization', 'C inference runtimes', 'Memory planning', 'ROS 2'] },
  { name: 'Security', items: ['Applied cryptography', 'Cryptanalysis', 'Web security', 'OSINT', 'CTF challenge design', 'Reverse engineering'] },
  { name: 'Web and mobile', items: ['React', 'Node.js', 'Flutter', 'HTML', 'CSS'] },
  { name: 'Data and tools', items: ['ETL', 'NumPy', 'Jupyter', 'Git', 'Linux', 'Agile'] },
];
