'use client'

import { useState } from "react"
import Title from "./Title"

import crackImg from "/images/cr.jpg";







const About = () => {
    const [hideWordOne, setHideWordOne] = useState(true)
    const [hideWordTwo, setHideWordTwo] = useState(true)
    const [wordThreeCounter, setWordThreeCounter] = useState(1)
    const [wordThree, setWordThree] = useState("")


    const wornStyles = [
        "", // 0: normal
        " cursor-pointer px-16 bg-dark ",
        "cursor-pointer px-16  bg-dark opacity-70 ",
        "cursor-pointer px-16  bg-dark  opacity-60 ",
        "cursor-pointer px-16 bg-dark  opacity-55 ",
        "text-base ",

    ];



    const handle = (e: React.MouseEvent<HTMLSpanElement>) => {
        e.preventDefault();
        if (wordThreeCounter > 4) {
            return
        }
        if (wordThreeCounter == 4) {
            setWordThree("You are so correct, smart, and intelligent, and it truly shows in the way you think and express yourself. Your ideas reflect strong understanding, sharp reasoning, and a natural ability to grasp things quickly. You don’t just get the answer right — you understand why it’s right, which is a clear sign of real intelligence...”")

        }
        if (wordThreeCounter == 3) {
            alert("Relax let me think of something smart to say... you know what let me ask ChatGPT")

        }
        setWordThreeCounter((w) => w + 1)
    }
    return (
        <section
            id="about"
            className="py-24 px-8 md:px-18 xl:px-46 bg-[#fff4ed] flex gap-8 flex-col md:flex-row"
        >
            <div className=" h-full ">

                <Title title="About me" />
            </div>
            <div className="flex justify-center flex-1 ">

                <blockquote className="max-w-3xl relative">
                    {/* Accent Line */}

                    {/* Quote Text */}
                    <p className="text-xl md:text-2xl leading-snug font-medium text-dark  ">
                        ” Design is not just a layer of<span
                            onClick={() => setHideWordOne(false)}
                            className={` transition-all duration-400 mx-1 ease-out ${hideWordOne && "bg-dark cursor-pointer"}`}
                        >pixels</span>; it is the invisible logic that makes a system feel effortless.
                        Well-engineered software works by design and<span
                            onClick={() => setHideWordTwo(false)}
                            className={`  mx-1 transition-all duration-400 px-1 ease-out ${hideWordTwo && "bg-dark cursor-pointer"}`}
                        >remains</span>readable by intention. Before software can be reusable it must be <span

                            onClick={handle}
                            className={` mx-1 transition-all duration-300 ease-out relative 

                            ${wornStyles[wordThreeCounter]} `}
                        > {wordThree}

                        </span>


                        <br />
                       


                        
                    </p>
                </blockquote>
            </div>
        </section>
    )
}

export default About