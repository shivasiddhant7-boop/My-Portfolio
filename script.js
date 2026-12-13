
// =========================================
// SHIVA KHATRI - PORTFOLIO VERSION 2.0
// =========================================

// 1. THEME SWITCHER
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const html = document.documentElement;

// Light mode is the default.
// A previously selected theme is restored from localStorage.
function applyTheme(theme) {
  html.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme || "light");

themeToggle.addEventListener("click", () => {
  const currentTheme = html.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  applyTheme(newTheme);
  localStorage.setItem("portfolio-theme", newTheme);
});


// 2. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navItems.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});


// 3. TYPING ANIMATION
const typingText = document.getElementById("typingText");

const roles = [
  "AI Engineer",
  "Web Developer",
  "Technology Explorer",
  "Creative Thinker"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    typingText.textContent = currentRole.substring(0, characterIndex + 1);
    characterIndex++;

    if (characterIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 1300);
      return;
    }
  } else {
    typingText.textContent = currentRole.substring(0, characterIndex - 1);
    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// 4. SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


// 5. PROJECT FILTERS
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach(card => {
      const category = card.dataset.category;
      const shouldShow =
        selectedFilter === "all" || category === selectedFilter;

      card.classList.toggle("hidden", !shouldShow);
    });
  });
});


// 6. GITHUB INTEGRATION
// Public profile and public repositories are fetched from GitHub.
// Change this value if your GitHub username changes.

const GITHUB_USERNAME = "shivasiddhant7-boop";

const githubAvatar = document.getElementById("githubAvatar");
const githubName = document.getElementById("githubName");
const githubUsername = document.getElementById("githubUsername");
const githubBio = document.getElementById("githubBio");

const repoCount = document.getElementById("repoCount");
const followerCount = document.getElementById("followerCount");
const followingCount = document.getElementById("followingCount");

const reposGrid = document.getElementById("reposGrid");
const githubNote = document.getElementById("githubNote");

async function loadGitHubProfile() {
  const profileURL = `https://api.github.com/users/${GITHUB_USERNAME}`;
  const reposURL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`;

  try {
    // Fetch profile and repositories together.
    const [profileResponse, reposResponse] = await Promise.all([
      fetch(profileURL),
      fetch(reposURL)
    ]);

    if (!profileResponse.ok) {
      throw new Error("GitHub profile could not be found.");
    }

    if (!reposResponse.ok) {
      throw new Error("Repositories could not be loaded.");
    }

    const profile = await profileResponse.json();
    const repositories = await reposResponse.json();

    // Display profile information.
    githubAvatar.src = profile.avatar_url;
    githubAvatar.alt = `${profile.login}'s GitHub avatar`;

    githubName.textContent = profile.name || profile.login;
    githubUsername.textContent = `@${profile.login}`;
    githubUsername.href = profile.html_url;

    githubBio.textContent = profile.bio || "Learning, creating and exploring technology.";

    repoCount.textContent = profile.public_repos;
    followerCount.textContent = profile.followers;
    followingCount.textContent = profile.following;

    // Display repositories.
    reposGrid.innerHTML = "";

    if (repositories.length === 0) {
      reposGrid.innerHTML =
        '<p class="github-message">No public repositories yet. Check back later!</p>';
    } else {
      repositories.forEach(repo => {
        const card = document.createElement("article");
        card.className = "repo-card glass-card";

        const title = document.createElement("h4");
        title.textContent = `📁 ${repo.name}`;

        const description = document.createElement("p");
        description.textContent =
          repo.description || "No description provided yet.";

        const meta = document.createElement("div");
        meta.className = "repo-meta";

        const language = document.createElement("span");
        language.textContent = repo.language || "Other";

        const stars = document.createElement("span");
        stars.textContent = `⭐ ${repo.stargazers_count}`;

        const link = document.createElement("a");
        link.href = repo.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View Repository ↗";

        meta.append(language, stars);
        card.append(title, description, meta, link);
        reposGrid.appendChild(card);
      });
    }

    githubNote.textContent = "Profile data retrieved from the GitHub public API.";

  } catch (error) {
    console.error("GitHub error:", error);

    githubName.textContent = "GitHub profile unavailable";
    githubBio.textContent =
      "Please check your internet connection or GitHub username.";

    reposGrid.innerHTML =
      '<p class="github-message">Unable to load repositories right now. Visit GitHub directly to see available projects.</p>';

    githubNote.textContent =
      "GitHub data could not be loaded. You can still visit the profile using the link above.";
  }
}

loadGitHubProfile();


// 7. BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 450);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// 8. ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}


// 9. AUTOMATIC COPYRIGHT YEAR
document.getElementById("currentYear").textContent =
  new Date().getFullYear();
