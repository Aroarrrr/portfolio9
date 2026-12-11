// ==========================================
// ALEX'S PORTFOLIO — PROJECT SETTINGS
// ==========================================

// Keep all video files inside the "videos" folder.

const projects = [
  {
    name: "Tic-Tac-Toe",
    mediaType: "video",
    image: "videos/video-1.mov",
    description: "My first website project.",
    type: "Web experience",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://aroarrrr.github.io/tic-tac-toe/",
    detailsUrl: "",
    tone: "#dce2d2",
    accent: "#a7bd8c"
  },
{
  name: "Image Slider",
  description: "My second website project.",
  type: "Interactive tool",
  tech: ["HTML", "CSS", "JavaScript"],
  image: "videos/video-2.mov",
  mediaType: "video",
  liveUrl: "https://aroarrrr.github.io/image-slider/",
  tone: "#dce2d2",
  accent: "#a7bd8c"
},
  {
    name: "Matching Game",
    mediaType: "video",
    image: "videos/video-3.mov",
    description: "My third website project.",
    type: "Web experience",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://aroarrrr.github.io/matching-game/",
    detailsUrl: "",
    tone: "#dce2d2",
    accent: "#a7bd8c"
  },
  {
    name: "Hangman",
    mediaType: "video",
    image: "videos/video-4.mov",
    description: "My fourth website project.",
    type: "Web experience",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://aroarrrr.github.io/hangman/",
    detailsUrl: "",
    tone: "#dce2d2",
    accent: "#a7bd8c"
  },
  {
    name: "To-Do List",
    mediaType: "video",
    image: "videos/video-5.mov",
    description: "My fifth website project.",
    type: "Web experience",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://aroarrrr.github.io/to-do-list/",
    detailsUrl: "",
    tone: "#dce2d2",
    accent: "#a7bd8c"
  },
  {
    name: "Quote App",
    mediaType: "video",
    image: "videos/video-6.mov",
    description: "My sixth website project.",
    type: "Web experience",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://aroarrrr.github.io/quote-app/",
    detailsUrl: "",
    tone: "#dce2d2",
    accent: "#a7bd8c"
  }
];

// ==========================================
// ABOUT SECTION VIDEO
// ==========================================

const ABOUT_VIDEO = "videos/video-7.mov";

// ==========================================
// HELPER FUNCTION
// ==========================================

const esc = value =>
  String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[character]));

// ==========================================
// PROJECT VIDEO PLAYBACK
// ==========================================

function attachHoverPlayback(video) {
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "auto";
  video.removeAttribute("controls");

  // Make the first frame available as soon as possible.
  video.addEventListener("loadeddata", () => {
    if (video.currentTime === 0) {
      video.currentTime = 0.01;
    }
  }, { once: true });

  // Play when the mouse enters the video.
  video.addEventListener("mouseenter", () => {
    video.play().catch(() => {});
  });

  // Pause when the mouse leaves.
  video.addEventListener("mouseleave", () => {
    video.pause();
  });
}

// ==========================================
// RENDER PROJECTS
// ==========================================

const grid = document.getElementById("projectGrid");

function renderProjects() {
  if (!grid) return;

  grid.innerHTML = projects.map((project, index) => `
    <article
      class="project-card reveal ${index === 0 ? "featured" : ""} ${index === 3 ? "offset" : ""}"
      data-project="${index}"
    >

      <div
        class="project-visual"
        id="visual-${index}"
        style="--art-bg:${esc(project.tone)};--mock-accent:${esc(project.accent)}"
      >

        ${
          project.image
            ? (
                project.mediaType === "video"
                  ? `
                    <video
                      src="${esc(project.image)}"
                      muted
                      loop
                      playsinline
                      preload="auto"
                      aria-label="Video preview of ${esc(project.name)}"
                    ></video>
                  `
                  : `
                    <img
                      src="${esc(project.image)}"
                      alt="Screenshot preview of ${esc(project.name)}"
                      loading="lazy"
                    >
                  `
              )
            : `
              <div class="visual-art">
                <div class="mock-window">
                  <div class="mock-bar"></div>
                  <div class="mock-lines"></div>
                  <div class="mock-lines short"></div>
                  <div class="mock-block"></div>
                </div>
                <span class="visual-label">
                  Project preview · 0${index + 1}
                </span>
              </div>
            `
        }

      </div>

      <div class="project-meta">
        <span class="project-index">0${index + 1} / 06</span>
        <span class="project-type">${esc(project.type)}</span>
      </div>

      <h3 class="project-name">${esc(project.name)}</h3>

      <p class="project-description">
        ${esc(project.description)}
      </p>

      <div class="tech-list">
        ${project.tech.map(technology =>
          `<span class="tag">${esc(technology)}</span>`
        ).join("")}
      </div>

      <div class="project-actions">

        ${
          project.liveUrl
            ? `
              <a
                class="text-link"
                href="${esc(project.liveUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                View live website ↗
              </a>
            `
            : `<span class="coming">Coming soon</span>`
        }

        <button
          class="text-link detail-btn"
          data-detail="${index}"
          type="button"
        >
          View details ↗
        </button>

      </div>

    </article>
  `).join("");

  // Activate video playback.
  document.querySelectorAll(".project-visual video")
    .forEach(attachHoverPlayback);

  // Activate project detail buttons.
  document.querySelectorAll("[data-detail]")
    .forEach(button => {
      button.addEventListener("click", () => {
        openDetails(Number(button.dataset.detail));
      });
    });

  observeReveals();
}

// ==========================================
// ABOUT VIDEO
// ==========================================

function setupAboutVideo() {
  const aboutPhoto = document.getElementById("aboutPhoto");

  if (!aboutPhoto) return;

  aboutPhoto.innerHTML = `
    <video
      class="about-video"
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      aria-label="Video beside Curious by Nature"
    >
      <source src="${esc(ABOUT_VIDEO)}" type="video/quicktime">
    </video>
  `;

  const video = aboutPhoto.querySelector("video");

  // Attempt autoplay. Browsers may restrict autoplay
  // if the video is not muted.
  video.play().catch(() => {});
}

// ==========================================
// PROJECT DETAILS POPUP
// ==========================================

function openDetails(index) {
  const project = projects[index];

  if (!project) return;

  const modal = document.getElementById("detailsModal");

  document.getElementById("modalEyebrow").textContent =
    `Project 0${index + 1} / ${project.type}`;

  document.getElementById("modalTitle").textContent =
    project.name;

  document.getElementById("modalDescription").textContent =
    project.description;

  document.getElementById("modalTech").innerHTML =
    project.tech.map(technology =>
      `<span class="tag">${esc(technology)}</span>`
    ).join("");

  const live = document.getElementById("modalLive");

  if (project.liveUrl) {
    live.href = project.liveUrl;
    live.hidden = false;
  } else {
    live.hidden = true;
  }

  modal.classList.add("open");
}

// ==========================================
// CLOSE PROJECT DETAILS
// ==========================================

const modal = document.getElementById("detailsModal");
const modalClose = document.getElementById("modalClose");

if (modalClose && modal) {
  modalClose.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  modal.addEventListener("click", event => {
    if (event.target === modal) {
      modal.classList.remove("open");
    }
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal) {
    modal.classList.remove("open");
  }
});

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      isOpen ? "true" : "false"
    );
  });

  document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

function observeReveals() {
  const elements = document.querySelectorAll(
    ".reveal:not(.visible)"
  );

  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => {
      element.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  elements.forEach(element => observer.observe(element));
}

// ==========================================
// FOOTER YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// START WEBSITE
// ==========================================

renderProjects();
setupAboutVideo();
observeReveals();