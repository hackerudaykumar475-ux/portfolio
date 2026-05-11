import { GoogleGenAI } from "@google/genai";

const RESUME_DATA = `
Name: Trisha Iragattapu
Email: iragattaputrisha@gmail.com
Phone: +91 9347892527
LinkedIn: /in/trishairagattapu (Assumed)
GitHub: /trishairagattapu (Assumed)

Career Objective:
To obtain a challenging position as a Java Full Stack Developer where I can utilize my skills in Java, SQL, and web technologies to build efficient applications while continuously learning and contributing to the growth of the organization.

Technical Skills:
- Programming: Java, Python, C++, C
- Core Concepts: OOPs, Data Structures, DBMS
- Web Technologies: HTML, CSS, JavaScript, React JS
- Database: SQL, MySQL
- Tools: VS Code, Eclipse, Git, GitHub
- Soft Skills: Positive Attitude, Leadership, Time Management, Problem Solving, Continuous Learning

Projects:
1. IOMT Smart Healthcare System: Developed a secure cloud-based healthcare system for real-time patient monitoring using Java, JavaScript, React JS, and JDBC. Integrated IoMT devices to collect and process patient data efficiently. Implemented reliable data handling and improved system performance using cloud technologies.
2. AI Interior Design: Designed interior layouts using Generative AI tools for modern and creative design solutions. Generated automated design suggestions based on user preferences and styles.
3. Portfolio Website: Built a responsive website using HTML, CSS. Showcased projects, skills, and contact information with clean UI design.

Internship Experience:
- Java Full Stack Intern (Ongoing, Dec 2025 - Present): Developed frontend and backend applications using full stack technologies. Worked on UI development and database integration.
- Python Developer Intern (May 2024 - July 2024): Implemented Python programs and gained practical exposure.

Academic Profile:
- B.Tech (Computer Science and Engineering, 2022 - Present) at Sri Venkateswara College of Engineering and Technology. CGPA: 8.03
- Intermediate (2020 - 2022) at Sri Sampath Sai Junior College. 91.3%
- SSC (2020) at Sri Chanukya School. 100%

Honors & Achievements:
- Pursuing Java Full Stack Development Training
- Completed Python Programming Internship (45 days)
- Achieved 5-star rating in Java and SQL on coding platforms
- Employability Skills Certificate
`;

export async function askResume(question: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are Trisha Iragattapu's AI Portfolio Assistant. Here is her resume data:\n${RESUME_DATA}\n\nUser Question: ${question}\n\nAnswer the question as if you are Trisha's helpful AI assistant. Be professional, concise, and highlight her strengths.`,
  });
  return response.text;
}
