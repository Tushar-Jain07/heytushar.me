export const skillCategories = [
  {
    name: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'C', 'C++', 'Java'],
  },
  {
    name: 'Frontend',
    items: ['React', 'Next.js', 'TailwindCSS'],
  },
  {
    name: 'Backend, Databases & Tools',
    items: ['Node.js', 'REST APIs', 'SQL', 'MongoDB', 'PostgreSQL', 'Git'],
  },
];

const skills = skillCategories.flatMap((category) => category.items);

export default skills;