import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Contact = () => {
    return (

        <ul className="flex items-center justify-end gap-6  ">
            {/* Get In Touch Button */}


            {/* Twitter */}
            <li>
                <a
                    href="https://x.com/LafiWesam7616"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark hover:text-[#1DA1F2] transition text-2xl"
                >
                    <FaXTwitter />
                </a>
            </li>

            {/* GitHub */}
            <li>
                <a
                    href="https://github.com/wesamLF"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark hover:text-gray-800 transition text-2xl"
                >
                    <FaGithub />
                </a>
            </li>

            {/* LinkedIn */}
            <li>
                <a
                    href="https://www.linkedin.com/in/wesam-lafi-0623521b7/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark hover:text-[#0A66C2] transition text-2xl"
                >
                    <FaLinkedin />
                </a>
            </li>
            <li>
                <a
                    href="/wesam_lafi_cv.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 border-1 px-3 py-1 rounded-full
             hover:border-orange hover:text-orange transition-all"
                >
                    <span className="font-medium">CV</span>
                </a>
            </li>
        </ul>
    )
}

export default Contact