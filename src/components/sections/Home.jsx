import { RevealOnScroll } from "../RevealOnScroll";
import { TypeAnimation } from "react-type-animation";

export const Home = ({ isDarkMode }) => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent leading-tight animate-gradient">
            Hi, I'm Manan Doshi
          </h1>

          <TypeAnimation
            sequence={[
              "Motivated Master of Computer Applications (MCA) student specializing in Artificial Intelligence and Machine Learning, with a strong foundation in software development, full-stack web development, and AI/ML technologies. Experienced in building scalable web applications using Python, Java, React, Next.js, Node.js, and MongoDB through academic projects and a one-year MERN Stack internship. Passionate about developing innovative, real-world software solutions and continuously expanding technical expertise.",
            ]}
            wrapper="p"
            speed={70}
            cursor={true}
            className={`${isDarkMode ? 'text-gray-400' : 'text-gray-700'} text-lg leading-7 mb-6 max-w-3xl mx-auto`}
          />

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className={`${isDarkMode ? 'border border-blue-500/50 text-blue-500 hover:bg-blue-500/10' : 'border border-blue-500 bg-blue-50 text-blue-600 hover:bg-blue-100'} py-3 px-6 rounded font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]`}
            >
              Contact Me
            </a>

            <a
              href="/Manan_Resume.pdf"
              download
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
            >
              Download CV
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};