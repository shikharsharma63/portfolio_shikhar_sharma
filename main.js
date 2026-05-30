// ===== CONFIGURATION =====
// Change this to your deployed backend URL (e.g. Render.com)
const API_BASE = "http://localhost:5000/api";

// ===== MOBILE MENU =====
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("open");
}

// ===== FETCH PROJECTS FROM BACKEND =====
async function loadProjects() {
  const grid = document.getElementById("projects-grid");
  try {
    const res = await fetch(`${API_BASE}/projects`);
    if (!res.ok) throw new Error("API not reachable");
    const projects = await res.json();
    renderProjects(projects);
  } catch (err) {
    // Fallback static data if backend not running
    const fallback = [
      {
        _id: "1",
        title: "Personal Portfolio Website",
        description: "Full-stack portfolio with React frontend, Express backend, and MongoDB for storing project data. Deployed on Vercel + Render.",
        stack: ["React.js", "Node.js", "Express", "MongoDB", "Vercel"],
        liveUrl: "#",
        githubUrl: "#",
        featured: true
      },
      {
        _id: "2",
        title: "DSA Problem Tracker",
        description: "Track solved DSA problems with tags, difficulty, and notes. Full CRUD with C++/Python solutions stored in MongoDB.",
        stack: ["React", "Express", "MongoDB"],
        liveUrl: "#",
        githubUrl: "#",
        featured: false
      },
      {
        _id: "3",
        title: "OS Scheduler Simulator",
        description: "Visualize CPU scheduling algorithms — FCFS, SJF, Round Robin, Priority. Built during OS exam prep.",
        stack: ["HTML/CSS/JS", "C++ Logic"],
        liveUrl: "#",
        githubUrl: "#",
        featured: false
      },
      {
        _id: "4",
        title: "Study Notes Generator",
        description: "Generates formatted Word/PDF study docs from structured JSON. Used for BCS401 and BAS401 exam prep.",
        stack: ["Python", "python-docx", "Flask"],
        liveUrl: "#",
        githubUrl: "#",
        featured: false
      }
    ];
    renderProjects(fallback);
  }
}

function renderProjects(projects) {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = "";

  projects.forEach((proj, idx) => {
    const card = document.createElement("div");
    card.className = "project-card" + (proj.featured ? " featured" : "");

    const stackHTML = proj.stack
      .map(s => `<span class="stack-badge">${s}</span>`)
      .join("");

    card.innerHTML = `
      <div class="project-num">0${idx + 1}${proj.featured ? " — Featured" : ""}</div>
      <div class="project-name">${proj.title}</div>
      <p class="project-desc">${proj.description}</p>
      <div class="project-stack">${stackHTML}</div>
      <div class="project-links">
        <a class="proj-link" href="${proj.liveUrl}" target="_blank">Live Demo ↗</a>
        <a class="proj-link" href="${proj.githubUrl}" target="_blank">GitHub ↗</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===== CONTACT FORM =====
async function submitForm(e) {
  e.preventDefault();
  const name    = document.getElementById("f-name").value.trim();
  const email   = document.getElementById("f-email").value.trim();
  const message = document.getElementById("f-msg").value.trim();
  const status  = document.getElementById("form-status");

  if (!name || !email || !message) {
    status.textContent = "Please fill in all fields.";
    status.style.color = "#c84b2f";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });

    if (res.ok) {
      status.textContent = "✓ Message sent! I'll get back to you soon.";
      status.style.color = "#2ecc71";
      document.getElementById("contact-form").reset();
    } else {
      throw new Error("Server error");
    }
  } catch {
    status.textContent = "Message received (offline mode — connect backend to enable email).";
    status.style.color = "#999";
    document.getElementById("contact-form").reset();
  }
}

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      document.querySelector(".nav-links").classList.remove("open");
    }
  });
});

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  loadProjects();
});
