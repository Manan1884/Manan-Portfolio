import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const programmingSkills = [
    { name: "Python", level: 85 },
    { name: "Java", level: 75 },
    { name: "JavaScript", level: 90 },
    { name: "TypeScript", level: 80 },
  ];

  const frontendSkills = [
    { name: "React.js", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "Tailwind CSS", level: 85 },
  ];

  const backendSkills = [
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 75 },
  ];

  const databaseSkills = [
    { name: "MySQL", level: 80 },
    { name: "MongoDB", level: 75 },
  ];

  const toolsSkills = [
    { name: "Git", level: 85 },
    { name: "GitHub", level: 85 },
    { name: "VS Code", level: 90 },
    { name: "Postman", level: 80 },
  ];

  const cloudSkills = [
    { name: "Vercel", level: 85 },
    { name: "Render", level: 75 },
    { name: "Hugging Face Spaces", level: 70 },
  ];

  return (
    <section
      id="about"
      className="min-h-screen py-20 pt-32"
    >
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
          {" "}
          About Me
        </h2>

        <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
          <p className="text-gray-300 mb-6 leading-relaxed">
            Motivated Master of Computer Applications (MCA) student specializing
            in Artificial Intelligence and Machine Learning, with a strong
            academic foundation in Computer Applications from a completed BCA
            degree. Currently developing proficiency in programming, data
            structures, software development, and AI/ML technologies. Committed
            to continuous learning and the application of analytical and technical
            skills to address real-world challenges in collaborative professional
            environments.
          </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4 text-center"> Programming Languages</h3>
                <div className="space-y-3">
                  {programmingSkills.map((skill, key) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-blue-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4 text-center"> Frontend</h3>
                <div className="space-y-3">
                  {frontendSkills.map((skill, key) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-blue-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4 text-center"> Backend</h3>
                <div className="space-y-3">
                  {backendSkills.map((skill, key) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-blue-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4 text-center"> Databases</h3>
                <div className="space-y-3">
                  {databaseSkills.map((skill, key) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-blue-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4 text-center"> Tools & Technologies</h3>
                <div className="space-y-3">
                  {toolsSkills.map((skill, key) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-blue-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all border border-white/10">
                <h3 className="text-xl font-bold mb-4 text-center"> Cloud & Deployment</h3>
                <div className="space-y-3">
                  {cloudSkills.map((skill, key) => (
                    <div key={key}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-blue-400">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all mt-8">
            <h3 className="text-xl font-bold mb-6 text-center"> 📅 Timeline </h3>
            <div className="relative">
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 to-cyan-400"></div>
              
              <div className="space-y-8">
                <div className="relative pl-12 md:pl-0">
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900"></div>
                  <div className="md:w-1/2 md:pr-8 md:text-right">
                    <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                      <span className="text-blue-400 text-sm font-semibold">09/2025 – Present</span>
                      <h4 className="font-bold text-lg mt-1">Master of Computer Applications (MCA)</h4>
                      <p className="text-gray-400 text-sm">DY Patil University, Belapur CBD</p>
                      <p className="text-gray-300 text-sm mt-2">Specialization in Artificial Intelligence and Machine Learning</p>
                    </div>
                  </div>
                </div>

                <div className="relative pl-12 md:pl-0">
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-cyan-500 rounded-full border-4 border-gray-900"></div>
                  <div className="md:w-1/2 md:ml-auto md:pl-8">
                    <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                      <span className="text-blue-400 text-sm font-semibold">02/2025 – 03/2026</span>
                      <h4 className="font-bold text-lg mt-1">MERN Stack Developer Intern</h4>
                      <p className="text-gray-400 text-sm">Minimalistic Technology, Mumbai</p>
                      <p className="text-gray-300 text-sm mt-2">Developed full-stack web applications using React.js, Next.js, Node.js, TypeScript, and MongoDB Atlas. Built responsive UIs, RESTful APIs, and deployed on Vercel/Render.</p>
                    </div>
                  </div>
                </div>

                <div className="relative pl-12 md:pl-0">
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900"></div>
                  <div className="md:w-1/2 md:pr-8 md:text-right">
                    <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                      <span className="text-blue-400 text-sm font-semibold">08/2022 – 06/2025</span>
                      <h4 className="font-bold text-lg mt-1">Bachelor of Computer Applications (BCA)</h4>
                      <p className="text-gray-400 text-sm">Tilak Maharashtra Vidyapeeth, Pune</p>
                      <p className="text-gray-300 text-sm mt-2">Completed with distinction. Strong foundation in programming, databases, networking, and web development.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all mt-8">
            <h3 className="text-xl font-bold mb-4 text-center"> 🚀 Hackathons </h3>
            <div className="space-y-4 text-gray-300">
              <div>
                <h4 className="font-semibold">
                  Build and Grow AI Hackathon 2.0
                </h4>
                <p className="text-sm text-gray-400 mb-2">
                  Google Developer Group (GDG) Cloud Mumbai & GDG Cloud Pune | Team Gray Matter
                </p>
                <p className="text-sm text-gray-400 mb-2">
                  24/01/26 – 25/01/26 | Mumbai
                </p>
                <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                  <li>Participated as a member of Team Gray Matter in the Build and Grow AI Hackathon 2.0</li>
                  <li>Collaborated with teammates to develop an AI-based solution in a competitive hackathon environment</li>
                  <li>Applied problem-solving, teamwork, and software development skills to deliver a solution within strict time constraints</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all mt-8">
            <h3 className="text-xl font-bold mb-4 text-center"> 📜 Certificates </h3>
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
            <h3 className="text-xl font-bold mb-4 text-center"> 🏆 Awards </h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                <strong> Code Clash – Secure (2nd Runner-Up) </strong> - Tech
                Committee, DY Patil School of Humanities and Sciences (20/11/2025)
              </li>
            </ul>
          </div>
        </div>
    </section>
  );
};
