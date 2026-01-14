"use client";
import { useState } from "react";

import { FaTwitter, FaGithub, FaLinkedin, FaRegCopy, FaCheck } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
const ContactSection = () => {

    const [copied, setCopied] = useState(false);
    const email = "wesamlafi390@gmail.com";

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // reset after 2s
    };
    return (
        <section
            id="contact"
            className="my-24 py-48 bg-cream text-dark flex flex-col items-center text-center gap-6"
        >
            <h2 className="text-4xl font-bold">Get in Touch</h2>
            <p className="text-lg md:text-xl max-w-2xl">
                I’m currently looking for full-time opportunities. Reach out via email or connect with me on social media.
            </p>

            <button
                onClick={handleCopyEmail}
                className={`
        flex items-center gap-3 border-2 px-6 py-3 rounded-full cursor-pointer
        transition-all duration-200 ease-out
        ${copied
                        ? "border-green-700 text-green-700 bg-green-100"
                        : "border-dark-orange text-dark hover:bg-dark-orange/10 hover:text-dark-orange"
                    }
      `}
            >
                {/* Icon switches depending on state */}
                {copied ? <FaCheck className="text-green-700" /> : <FaRegCopy />}
                <span>{email}</span>
            </button>

            {/* Social Icons */}
            <div className="flex gap-6 mt-4 text-2xl text-dark">
                <a
                    href="https://x.com/LafiWesam7616"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange transition-colors"
                >
                    <FaXTwitter />
                </a>
                <a
                    href="https://github.com/wesamLF"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange transition-colors"
                >
                    <FaGithub />
                </a>
                <a
                    href="https://www.linkedin.com/in/wesam-lafi-0623521b7/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange transition-colors"
                >
                    <FaLinkedin />
                </a>
            </div>
        </section>
    )
}

export default ContactSection