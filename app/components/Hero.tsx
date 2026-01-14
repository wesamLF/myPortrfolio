'use client'
import HeroBody from './HeroBody'
import Contact from './Contact'
import { motion } from 'framer-motion'

const Hero = () => {
    return (
        <section className="min-h-screen relative flex flex-col lg:flex-row  w-full   ">

            <motion.div
                className="lg:w-[40%] max-h-55 md:max-h-85 lg:max-h-117.5 sticky top-0 gap-6 bg-primary overflow-hsidden"
                initial={{ height: 75 }}      // start collapsed
                animate={{ height: "100vh" }} // expand to full viewport height
                transition={{ duration: 1, ease: "easeInOut" }}
            >
                <div className="flex flex-col justify-between items-end h-full px-6 pt-8">
                    {/* Navbar */}
                    <nav className="flex justify-between items-center px-2 top-0 z-20">
                        <ul className="flex gap-12 text-light">
                            <li>
                                <a href="#projects" className="hover:text-orange transition">
                                    Projects
                                </a>
                            </li>
                            <li>
                                <a href="#skills" className="hover:text-orange transition">
                                    Skills
                                </a>
                            </li>
                            <li>
                                <a href="#about" className="hover:text-orange transition">
                                    About
                                </a>
                            </li>
                        </ul>
                    </nav>

                    {/* Name */}
                    <div className="text-[55px]  md:text-[95px]  xl:text-[125px] font-bold text-light tracking-[8px] gap-[-10px] leading-[1.05] flex flex-col justify-end items-end">
                        <span>WESAM</span>
                        <span>LAFI</span>
                    </div>
                </div>

                {/* Contact Component */}
                <div className='px-8 py-8  md:py-4 bg-primary md:bg-transparent text-dark lg:px-0'>
                    <Contact />
                </div>
            </motion.div>

            <div className="lg:w-[60%] pt-42 px-8 md:px-18 xl:px-46">
                <HeroBody />


            </div>

        </section>
    )
}

export default Hero