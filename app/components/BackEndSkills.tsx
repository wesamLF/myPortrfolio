import { SiGo, SiNodedotjs, SiTypescript } from "react-icons/si";
import { LuServerCog } from "react-icons/lu"; // generic server/API icon
import Title from "./Title";
const BackEndSkills = () => {
    return (
        <div className="space-y-8">
            <Title title="Back-End Skills:" />

            {/* Logos Row */}
            <div className="flex gap-10 flex-wrap">
                {/* Go */}
                <div className="flex flex-col items-center gap-2">
                    <SiGo className="w-10 h-10 text-[#00ADD8] hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">Go</span>
                </div>

                {/* Node.js */}
                <div className="flex flex-col items-center gap-2">
                    <SiNodedotjs className="w-10 h-10 text-[#339933] hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">Node.js</span>
                </div>

                {/* TypeScript */}
                <div className="flex flex-col items-center gap-2">
                    <SiTypescript className="w-10 h-10 text-[#3178C6] hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">TypeScript</span>
                </div>

                {/* REST API */}
                <div className="flex flex-col items-center gap-2">
                    <LuServerCog className="w-10 h-10 text-primary hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">REST API</span>
                </div>
            </div>
        </div>
    )
}

export default BackEndSkills