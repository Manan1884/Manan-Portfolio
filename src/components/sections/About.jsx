import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const frontendSkills = [
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
  ];

  const backendSkills = [
    "Node.js",
    "Express.js",
    "Python",
    "Java",
    "MySQL",
    "MongoDB",
  ];

  const otherSkills = [
    "Git",
    "GitHub",
    "VS Code",
    "Postman",
    "Vercel",
    "Render",
    "Hugging Face Spaces",
  ];

  const networkingSkills = [
    "LAN/WAN",
    "TCP/IP",
    "IPv4 Addressing",
    "Subnetting",
    "Default Gateway",
    "DNS",
    "DHCP",
    "Router Configuration",
    "URL Filtering",
    "Network Troubleshooting",
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            {" "}
            About Me
          </h2>

          <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-6">
              Motivated Master of Computer Applications (MCA) student specializing
              in Artificial Intelligence and Machine Learning, with a strong
              academic foundation in Computer Applications from a completed BCA
              degree. Currently developing proficiency in programming, data
              structures, software development, and AI/ML technologies. Committed
              to continuous learning and the application of analytical and technical
              skills to address real-world challenges in collaborative professional
              environments.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4"> Frontend</h3>
                <div className="grid grid-cols-2 gap-2">
                  {frontendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-2 rounded-full text-xs hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition animate-fade-in-up text-center"
                      style={{ animationDelay: `${key * 0.1}s`, opacity: 0 }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4"> Backend</h3>
                <div className="grid grid-cols-2 gap-2">
                  {backendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-2 rounded-full text-xs hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition animate-fade-in-up text-center"
                      style={{ animationDelay: `${key * 0.1}s`, opacity: 0 }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4"> Tools & Cloud</h3>
                <div className="grid grid-cols-2 gap-2">
                  {otherSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-2 rounded-full text-xs hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition animate-fade-in-up text-center"
                      style={{ animationDelay: `${key * 0.1}s`, opacity: 0 }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4"> Networking</h3>
                <div className="grid grid-cols-2 gap-2">
                  {networkingSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-2 rounded-full text-xs hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition animate-fade-in-up text-center"
                      style={{ animationDelay: `${key * 0.1}s`, opacity: 0 }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 🏫 Education </h3>
              <ul className="list-disc list-inside text-gray-300 space-y-4">
                <li>
                  <strong> Master of Computer Applications (MCA) </strong> - DY
                  Patil University, Belapur CBD (09/2025 – 07/2027)
                  <br />
                  <span className="text-sm text-gray-400">
                    Specialization in Artificial Intelligence and Machine Learning
                  </span>
                </li>
                <li>
                  <strong> Bachelor of Computer Applications (BCA) </strong> -
                  Tilak Maharashtra Vidyapeeth, Pune (08/2022 – 06/2025)
                  <br />
                  <span className="text-sm text-gray-400">
                    Completed with distinction
                  </span>
                </li>
              </ul>
            </div>
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4"> 💼 Work Experience </h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <h4 className="font-semibold">
                    {" "}
                    MERN Stack Developer Intern at Minimalistic Technology{" "}
                  </h4>
                  <p className="text-sm text-gray-400 mb-2">
                    Developed end-to-end full-stack web applications using React.js,
                    Next.js, JavaScript, TypeScript, Node.js, Tailwind CSS, and
                    MongoDB Atlas.
                  </p>
                  <p className="text-sm text-gray-400">
                    Built responsive login/signup pages, dashboards, and a personal
                    portfolio website with EmailJS integration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all mt-8">
            <h3 className="text-xl font-bold mb-4"> 📜 Certificates </h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                <strong> Diploma in Java Specialist </strong> - Computer Point,
                Dombivli East (Feb 2024 – May 2024)
              </li>
              <li>
                <strong> Diploma in Python Programming </strong> - Computer Point,
                Dombivli East (Jun 2024 – Sep 2024)
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all mt-8">
            <h3 className="text-xl font-bold mb-4"> 🏆 Awards </h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                <strong> Code Clash – Secure (2nd Runner-Up) </strong> - Tech
                Committee, DY Patil School of Humanities and Sciences (20/11/2025)
              </li>
            </ul>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
