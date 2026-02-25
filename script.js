const form = document.getElementById("form");
const preview = document.getElementById("preview");

form.addEventListener("input", updatePreview);
form.addEventListener("submit", generate);

function updatePreview() {
  const html = makePortfolioHTML();
  preview.srcdoc = html;
}

function generate(e) {
  e.preventDefault();

  const html = makePortfolioHTML();
  const zip = new JSZip();
  zip.file("index.html", html);
  zip.generateAsync({ type: "blob" })
    .then(blob => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "DevFolio.zip";
      link.click();
    });
}

function makePortfolioHTML() {
  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const bio = document.getElementById("bio").value;
  const skills = document.getElementById("skills").value.split(",");
  const projectsRaw = document.getElementById("projects").value.split("\n");
  const github = document.getElementById("github").value;
  const linkedin = document.getElementById("linkedin").value;
  const email = document.getElementById("email").value;
  const template = document.getElementById("template").value;

  const projects = projectsRaw.map(p => {
    const [title, desc, live, git] = p.split(" - ");
    return `
      <div class="project">
        <h3>${title || ""}</h3>
        <p>${desc || ""}</p>
        <p><a href="${live}">Live</a> | <a href="${git}">Code</a></p>
      </div>
    `;
  }).join("");

  const skillList = skills.map(s => `<li>${s.trim()}</li>`).join("");

  if (template === "modern") {
    return modernTemplate(name, role, bio, skillList, projects, github, linkedin, email);
  }
  return minimalTemplate(name, role, bio, skillList, projects, github, linkedin, email);
}
function modernTemplate(name, role, bio, skills, projects, github, linkedin, email) {
  return `
<html>
<head>
  <style>
    body { font-family: Arial; margin: 0; padding: 0; }
    header { background: #111; color: white; text-align: center; padding: 60px; }
    section { padding: 40px; }
    .skills ul { list-style: none; display: flex; gap: 10px; }
    .project { border: 1px solid #ddd; padding: 15px; margin: 12px 0; }
  </style>
</head>
<body>

<header>
  <h1>${name}</h1>
  <h2>${role}</h2>
  <p>${bio}</p>
  <p>
    <a href="${github}">GitHub</a> | 
    <a href="${linkedin}">LinkedIn</a> | 
    <a href="mailto:${email}">Email</a>
  </p>
</header>

<section class="skills">
  <h3>Skills</h3>
  <ul>${skills}</ul>
</section>

<section class="projects">
  <h3>Projects</h3>
  ${projects}
</section>

</body>
</html>
`;
}
function minimalTemplate(name, role, bio, skills, projects, github, linkedin, email) {
  return `
<html>
<head>
  <style>
    body { font-family: 'Segoe UI', sans-serif; margin: 30px; }
    .project { margin: 15px 0; }
  </style>
</head>
<body>

<h1>${name} - ${role}</h1>
<p>${bio}</p>

<h3>Skills</h3>
<ul>${skills}</ul>

<h3>Projects</h3>
${projects}

<p>Find me at:</p>
<p><a href="${github}">GitHub</a> | <a href="${linkedin}">LinkedIn</a></p>

</body>
</html>
`;
}