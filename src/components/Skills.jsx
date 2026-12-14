import { FaCode, FaDatabase, FaJava, FaPython, FaTools } from 'react-icons/fa';
import { SiC, SiMysql } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { profileData } from '../data/profileData';

const skillIconMap = {
  Java: FaJava,
  Python: FaPython,
  C: SiC,
  SQL: FaDatabase,
  'VS Code': VscVscode,
  MySQL: SiMysql,
};

export default function Skills() {
  const { skills } = profileData;

  return (
    <section id="skills" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">
            <FaCode /> Technical Skills
          </span>
          <h2 className="section-title">Programming Languages &amp; Tools</h2>
          <p className="section-subtitle">
            Core technical stack and development tools used across academic coursework, internship
            projects, and problem solving.
          </p>
        </div>

        <div className="skills-banner">
          <div className="skills-banner-icon">
            <FaCode />
          </div>
          <p>{skills.description}</p>
        </div>

        <div className="skills-group">
          <h3 className="skills-group-title">
            <FaCode color="#6d28d9" /> Programming Languages
          </h3>
          <div className="skills-grid">
            {skills.programmingLanguages.map((skill) => {
              const Icon = skillIconMap[skill.name] || FaCode;
              return (
                <article key={skill.name} className="skill-card">
                  <div className="skill-icon-box">
                    <Icon />
                  </div>
                  <h4 className="skill-name">{skill.name}</h4>
                  <span className="skill-category">{skill.category}</span>
                  <p className="skill-focus">{skill.focus}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="skills-group">
          <h3 className="skills-group-title">
            <FaTools color="#6d28d9" /> Frameworks &amp; Tools
          </h3>
          <div className="skills-grid skills-grid--tools">
            {skills.frameworksAndTools.map((tool) => {
              const Icon = skillIconMap[tool.name] || FaTools;
              return (
                <article key={tool.name} className="skill-card">
                  <div className="skill-icon-box">
                    <Icon />
                  </div>
                  <h4 className="skill-name">{tool.name}</h4>
                  <span className="skill-category">{tool.category}</span>
                  <p className="skill-focus">{tool.focus}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
