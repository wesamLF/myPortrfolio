import { SiReact, SiNextdotjs, SiAstro, SiTailwindcss } from "react-icons/si";
import Title from './Title'
import FrontEndSkills from "./FrontEndSkills";
import BackEndSkills from "./BackEndSkills";
import DbAndToolsSkill from "./DbAndToolsSkill";

const HeroBody = () => {
    return (
        <div className='flex flex-col justify-center gap-22'>
            <div className="space-y-4">
                <Title title={'Full-Stack Web Developer'} />
                <p>Designing and developing web applications with Next.js and React, as well as building back-end systems using Go or Node.js.
                    Every aspect of the
                     application from UI/UX research to the last pixel on the screen,
                      from data modeling to the final API endpoint.</p>
            </div>
            <div className="space-y-4">

                <Title title={'Education'} />
                <p>“Bachelor’s Degree in Computer Science, Taibah University, Medina (2019–2023)”</p>
            </div>

            <FrontEndSkills />
            <BackEndSkills />
            <DbAndToolsSkill />
        </div>
    )
}

export default HeroBody