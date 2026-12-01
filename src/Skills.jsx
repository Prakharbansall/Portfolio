import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaWordpress,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiTypescript,
  SiSass,
  SiBootstrap,
  SiPostman,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { MdDevices } from "react-icons/md";
import { TbApi } from "react-icons/tb";
import { skillGroups } from "./data/site";
import SectionHeading from "./components/SectionHeading";

const icons = {
  html: FaHtml5,
  css: FaCss3Alt,
  js: FaJs,
  react: FaReact,
  ts: SiTypescript,
  tailwind: SiTailwindcss,
  sass: SiSass,
  bootstrap: SiBootstrap,
  responsive: MdDevices,
  node: FaNodeJs,
  express: SiExpress,
  api: TbApi,
  mongo: SiMongodb,
  sql: SiMysql,
  git: FaGitAlt,
  github: FaGithub,
  vscode: VscVscode,
  postman: SiPostman,
  wordpress: FaWordpress,
};

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="The stack I use to ship"
          description="Grouped the way I actually work: interface first, then APIs, data, and the tools around them."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="card p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-white mb-5">{group.title}</h3>
              <ul className="grid grid-cols-2 gap-3">
                {group.items.map((item) => {
                  const Icon = icons[item.icon];
                  return (
                    <li
                      key={item.name}
                      className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-slate-200"
                    >
                      {Icon ? <Icon className="text-xl text-cyan-300 shrink-0" aria-hidden="true" /> : null}
                      <span>{item.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
