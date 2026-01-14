import React from 'react'
import Title from './Title'
import { SiAstro, SiNextdotjs, SiReact, SiTailwindcss,SiFigma } from 'react-icons/si'

const FrontEndSkills = () => {
    return (
        <div className="space-y-8">
            <Title title="Front-End Skills:" />

            <div className="flex gap-10 flex-wrap">
                <div className="flex flex-col items-center gap-2">
                    <SiReact className="w-10 h-10 text-[#61DAFB] hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">React</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <SiNextdotjs className="w-10 h-10 text-black hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">Next.js</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <SiAstro className="w-10 h-10 text-[#FF5D01] hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">Astro</span>
                </div>

                <div className="flex flex-col items-center gap-2">
                    <SiTailwindcss className="w-10 h-10 text-[#06B6D4] hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">Tailwind</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                    <SiFigma className="w-10 h-10 text-[#06B6D4] hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-gray-dark">Figma</span>
                </div>
            </div>
        </div>
    )
}

export default FrontEndSkills