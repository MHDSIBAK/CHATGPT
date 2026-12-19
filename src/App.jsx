import { useState } from "react";
import {
  Box,
  Download,
  Github,
  Eye,
  User,
  BriefcaseBusiness,
  Code2,
  Sparkles,
  Plus,
  Trash2,
  ExternalLink,
  Palette,
  Globe
} from "lucide-react";

import Scene3D from "./components/Scene3D";

const themes = [
  { name: "Purple", color: "#9665ff" },
  { name: "Blue", color: "#3b82f6" },
  { name: "Green", color: "#10b981" },
  { name: "Pink", color: "#ec4899" }
];

function App() {
  const [portfolio, setPortfolio] = useState({
    name: "Alex Morgan",
    role: "Creative Developer",
    bio: "I build immersive digital experiences by combining creative design, modern technology and interactive 3D visuals.",
    email: "hello@example.com",
    github: "https://github.com",
    website: "https://example.com",
    skills: ["React", "JavaScript", "Three.js", "UI/UX Design"],
    theme: "#9665ff"
  });

  const [newSkill, setNewSkill] = useState("");
  const [activeTab, setActiveTab] = useState("profile");

  const updateField = (field, value) => {
    setPortfolio((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const addSkill = () => {
    const skill = newSkill.trim();

    if (!skill || portfolio.skills.includes(skill)) return;

    updateField("skills", [...portfolio.skills, skill]);
    setNewSkill("");
  };

  const removeSkill = (skill) => {
    updateField(
      "skills",
      portfolio.skills.filter((item) => item !== skill)
    );
  };

  const exportPortfolio = () => {
    const safe = (value) =>
      String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]);

    const skills = portfolio.skills
      .map((skill) => `<span class="skill">${safe(skill)}</span>`)
      .join("");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${safe(portfolio.name)} | Portfolio</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#09090f;color:#fff;font-family:Arial,sans-serif;min-height:100vh}
main{max-width:950px;margin:auto;padding:70px 25px}
.hero{display:flex;align-items:center;justify-content:space-between;gap:40px;flex-wrap:wrap}
h1{font-size:clamp(40px,8vw,75px);margin:15px 0;color:${portfolio.theme}}
h2{font-size:22px;color:#aaa}
p{line-height:1.8;color:#b9b9c8;max-width:550px}
.orb{width:200px;height:200px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,${portfolio.theme},#25134a);box-shadow:0 0 80px ${portfolio.theme}66;animation:float 4s ease-in-out infinite}
@keyframes float{50%{transform:translateY(-18px) rotate(12deg)}}
.skills{display:flex;flex-wrap:wrap;gap:12px;margin:25px 0}
.skill{padding:12px 18px;border:1px solid ${portfolio.theme};border-radius:25px;color:#fff}
a{color:${portfolio.theme};text-decoration:none;margin-right:20px}
footer{margin-top:70px;color:#777;font-size:13px}
</style>
</head>
<body>
<main>
<section class="hero">
<div>
<h2>HELLO, I'M</h2>
<h1>${safe(portfolio.name)}</h1>
<h2>${safe(portfolio.role)}</h2>
<p>${safe(portfolio.bio)}</p>
<a href="mailto:${encodeURIComponent(portfolio.email)}">Contact me ↗</a>
<a href="${safe(portfolio.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
</div>
<div class="orb"></div>
</section>
<section>
<h2>MY SKILLS</h2>
<div class="skills">${skills}</div>
</section>
<footer>© ${new Date().getFullYear()} ${safe(portfolio.name)}. Built with Portify 3D.</footer>
</main>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "my-portfolio.html";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="app"
      style={{ "--accent": portfolio.theme }}
    >
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon"><Box size={21} /></span>
          <span>Portify<span className="brand-highlight">3D</span></span>
        </a>

        <div className="nav-actions">
          <a
            className="github-link"
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} />
            <span>GitHub</span>
          </a>

          <button className="download-btn" onClick={exportPortfolio}>
            <Download size={17} />
            Export Portfolio
          </button>
        </div>
      </header>

      <main className="workspace">
        <section className="intro">
          <div className="eyebrow">
            <Sparkles size={14} />
            OPEN SOURCE PORTFOLIO BUILDER
          </div>

          <h1>
            Your creativity.
            <br />
            <span>In another dimension.</span>
          </h1>

          <p>
            Design your digital identity with interactive 3D visuals.
            Customize your portfolio and export it in seconds.
          </p>
        </section>

        <div className="editor-layout">
          <section className="editor-panel">
            <div className="panel-heading">
              <div>
                <span className="section-label">WORKSPACE</span>
                <h2>Portfolio Editor</h2>
              </div>
              <Sparkles color="var(--accent)" size={21} />
            </div>

            <div className="tabs">
              <button
                className={activeTab === "profile" ? "active" : ""}
                onClick={() => setActiveTab("profile")}
              >
                <User size={15} /> Profile
              </button>

              <button
                className={activeTab === "skills" ? "active" : ""}
                onClick={() => setActiveTab("skills")}
              >
                <Code2 size={15} /> Skills
              </button>

              <button
                className={activeTab === "style" ? "active" : ""}
                onClick={() => setActiveTab("style")}
              >
                <Palette size={15} /> Style
              </button>
            </div>

            {activeTab === "profile" && (
              <div className="form-content">
                <label>
                  Full Name
                  <input
                    value={portfolio.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Your name"
                  />
                </label>

                <label>
                  Professional Title
                  <input
                    value={portfolio.role}
                    onChange={(e) => updateField("role", e.target.value)}
                    placeholder="e.g. Frontend Developer"
                  />
                </label>

                <label>
                  About You
                  <textarea
                    rows="5"
                    value={portfolio.bio}
                    onChange={(e) => updateField("bio", e.target.value)}
                    placeholder="Tell people about yourself..."
                  />
                </label>

                <label>
                  Email Address
                  <input
                    type="email"
                    value={portfolio.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="hello@example.com"
                  />
                </label>

                <label>
                  GitHub URL
                  <input
                    type="url"
                    value={portfolio.github}
                    onChange={(e) => updateField("github", e.target.value)}
                    placeholder="https://github.com/username"
                  />
                </label>
              </div>
            )}

            {activeTab === "skills" && (
              <div className="form-content">
                <label>Your Skills</label>

                <div className="skill-list">
                  {portfolio.skills.map((skill) => (
                    <div className="skill-item" key={skill}>
                      <span>{skill}</span>
                      <button
                        aria-label={`Remove ${skill}`}
                        onClick={() => removeSkill(skill)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="add-skill">
                  <input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") addSkill();
                    }}
                  />

                  <button onClick={addSkill} aria-label="Add skill">
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            )}

            {activeTab === "style" && (
              <div className="form-content">
                <label>Choose Accent Color</label>

                <div className="theme-options">
                  {themes.map((theme) => (
                    <button
                      key={theme.name}
                      className={`theme-option ${
                        portfolio.theme === theme.color ? "selected" : ""
                      }`}
                      onClick={() => updateField("theme", theme.color)}
                      title={theme.name}
                      aria-label={theme.name}
                      style={{ background: theme.color }}
                    />
                  ))}
                </div>

                <p className="hint">
                  Select a color to customize your portfolio's visual identity.
                </p>
              </div>
            )}

            <div className="editor-footer">
              <span><span className="status-dot" /> Changes update live</span>
              <button onClick={exportPortfolio}>
                Export <Download size={15} />
              </button>
            </div>
          </section>

          <section className="preview-panel">
            <div className="preview-header">
              <div>
                <span className="section-label">LIVE PREVIEW</span>
                <h2>Your digital identity</h2>
              </div>
              <span className="preview-badge">
                <Eye size={14} /> Live
              </span>
            </div>

            <div className="portfolio-preview">
              <div className="preview-top">
                <span className="preview-logo">
                  <Box size={17} /> PORTFOLIO
                </span>
                <span className="preview-menu">● ● ●</span>
              </div>

              <div className="preview-hero">
                <div className="preview-copy">
                  <div className="preview-tag">
                    <span /> AVAILABLE FOR OPPORTUNITIES
                  </div>

                  <h2>Hello, I'm</h2>
                  <h1 style={{ color: portfolio.theme }}>
                    {portfolio.name || "Your Name"}
                  </h1>
                  <h3>{portfolio.role || "Your Professional Title"}</h3>

                  <p>{portfolio.bio || "Your introduction goes here."}</p>

                  <a
                    className="contact-button"
                    href={`mailto:${portfolio.email}`}
                  >
                    Let's Connect <ExternalLink size={14} />
                  </a>
                </div>

                <div className="preview-3d">
                  <Scene3D />
                  <span className="floating-tag tag-one">✦ Creative</span>
                  <span className="floating-tag tag-two">3D / Web</span>
                </div>
              </div>

              <div className="preview-skills">
                <span className="section-label">TECHNOLOGIES & SKILLS</span>
                <div className="preview-skill-list">
                  {portfolio.skills.map((skill) => (
                    <span
                      key={skill}
                      style={{ borderColor: `${portfolio.theme}66` }}
                    >
                      {skill}
                    </span>
                  ))}
                  {portfolio.skills.length === 0 && (
                    <span>Add your skills in the editor.</span>
                  )}
                </div>
              </div>

              <div className="preview-bottom">
                <span>© {new Date().getFullYear()} {portfolio.name}</span>
                <span>DESIGNED WITH PORTIFY 3D ✦</span>
              </div>
            </div>

            <div className="preview-note">
              <Eye size={16} />
              This is your live preview. Changes appear automatically.
            </div>
          </section>
        </div>

        <footer className="site-footer">
          <div>
            <strong>PORTIFY 3D</strong>
            <span>Made for the next generation of creators.</span>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={16} /> Open source project
          </a>
        </footer>
      </main>
    </div>
  );
}

export default App;
