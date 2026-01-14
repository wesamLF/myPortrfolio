import { SiPostgresql, SiMongodb, SiGit, SiGithub, SiAmazon } from "react-icons/si";
import Title from "./Title";




export default function DbAndToolsSkill() {
  return (
    <div className="space-y-8">
      <Title title="Database & Tools:" />

      {/* Logos Row */}
      <div className="flex gap-10 flex-wrap">
        {/* PostgreSQL */}
        <div className="flex flex-col items-center gap-2">
          <SiPostgresql className="w-10 h-10 text-[#336791] hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-gray-dark">PostgreSQL</span>
        </div>

        {/* MongoDB */}
        <div className="flex flex-col items-center gap-2">
          <SiMongodb className="w-10 h-10 text-[#47A248] hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-gray-dark">MongoDB</span>
        </div>

        {/* Git */}
        <div className="flex flex-col items-center gap-2">
          <SiGit className="w-10 h-10 text-[#F05032] hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-gray-dark">Git</span>
        </div>

        {/* GitHub */}
        <div className="flex flex-col items-center gap-2">
          <SiGithub className="w-10 h-10 text-[#181717] hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-gray-dark">GitHub</span>
        </div>

        {/* AWS */}
        <div className="flex flex-col items-center gap-2">
          <SiAmazon className="w-10 h-10 text-[#FF9900] hover:scale-110 transition-transform" />
          <span className="text-sm font-medium text-gray-dark">AWS</span>
        </div>
      </div>
    </div>
  );
}
