import React, { useState, type JSX } from 'react'
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from 'react-icons/fa';

export type projectType =
    {
        name: string;
        description: string;
        images: string[];

        tech: {
            icon: JSX.Element;
            name: string;
        }[];
        github: string;
        live: string;
    }

const Project = ({ project, index }: { project: projectType, index: number }) => {

    const [currentImage, setCurrentImage] = useState(0);


    return (
        <motion.div
            key={project.name}
            className="bg-light rounded-xl shadow-md overflow-hidden flex flex-col"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
        >
            {/* Carousel */}
            <div className="relative w-full min-h-87.5 overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={currentImage}
                        src={project.images[currentImage]}
                        alt={project.name}
                        className="w-full h-full object-cover absolute"
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -40 }}
                        transition={{ duration: 0.4 }}
                    />
                </AnimatePresence>

                {/* Controls */}
                <button
                    onClick={() =>
                        setCurrentImage(
                            currentImage === 0
                                ? project.images.length - 1
                                : currentImage - 1
                        )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-primary/80 text-light w-8 h-8  flex justify-center items-center rounded-full"
                >
                    <FaArrowLeft size={12} />

                </button>

                <button
                    onClick={() =>
                        setCurrentImage(
                            currentImage === project.images.length - 1
                                ? 0
                                : currentImage + 1
                        )
                    }
                    className="absolute flex right-3 top-1/2 -translate-y-1/2 bg-primary/80 text-light w-8 h-8 justify-center items-center rounded-full"
                >
                    <FaArrowRight size={12} />

                </button>
            </div>

            {/* Card Content */}
            <div className="p-6 flex flex-col gap-4">
                <h3 className="text-xl font-semibold text-dark underline  decoration-primary  pb-1">{project.name}</h3>
                <p className="text-gray-dark text-sm">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-4 mt-2">
                    {project.tech.map((techItem) => (
                        <div
                            key={techItem.name}
                            className="flex flex-col items-center justify-between text-center gap-1 text-sm text-dark "
                        >
                            {techItem.icon}
                            <span>{techItem.name}</span>
                        </div>
                    ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 mt-4">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2  text-dark rounded-md text-sm hover:text-primary transition"
                    >
                        GitHub
                    </a>
                    <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative inline-flex items-center gap-2 px-4 py-2 border-2 border-orange text-orange rounded-md text-sm hover:bg-orange hover:text-primary transition"
                    >

                        Live Demo
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 animate-ping"></span>
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500"></span>
                        </span>
                    </a>
                </div>
            </div>
        </motion.div>
    )
}

export default Project