// script.js - Professional Portfolio with Chatbot

(function () {
  "use strict";

  /* ========== TYPING EFFECT ========== */
  const targetSpan = document.getElementById("typing-target");
  if (targetSpan) {
    const phrases = ["Full Stack Developer", "React Engineer", "ML Enthusiast"];
    let idx = 0,
      charIdx = 0,
      isDeleting = false;

    function typeEffect() {
      const current = phrases[idx];
      if (isDeleting) {
        targetSpan.textContent = current.substring(0, charIdx - 1);
        charIdx--;
      } else {
        targetSpan.textContent = current.substring(0, charIdx + 1);
        charIdx++;
      }

      if (!isDeleting && charIdx === current.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        idx = (idx + 1) % phrases.length;
        setTimeout(typeEffect, 300);
      } else {
        setTimeout(typeEffect, isDeleting ? 60 : 100);
      }
    }
    setTimeout(typeEffect, 500);
  }

  /* ========== MOBILE MENU TOGGLE ========== */
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");

  if (mobileMenu) {
    mobileMenu.addEventListener("click", () => {
      navLinks.classList.toggle("active");

      // Animate hamburger to X
      const bars = mobileMenu.querySelectorAll(".bar");
      if (navLinks.classList.contains("active")) {
        bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
        bars[1].style.opacity = "0";
        bars[2].style.transform = "rotate(-45deg) translate(7px, -7px)";
      } else {
        bars[0].style.transform = "none";
        bars[1].style.opacity = "1";
        bars[2].style.transform = "none";
      }
    });
  }

  // Close mobile menu when clicking a link
  if (mobileMenu) {
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        const bars = mobileMenu.querySelectorAll(".bar");
        bars[0].style.transform = "none";
        bars[1].style.opacity = "1";
        bars[2].style.transform = "none";
      });
    });
  }

  /* ========== INTERSECTION OBSERVER ========== */
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          // Fill progress bars
          const barSpan = entry.target.querySelector(".progress-bar span");
          if (barSpan && !barSpan.dataset.filled) {
            const parentBar = entry.target.querySelector(".progress-bar");
            const progress = parentBar?.dataset.progress || 70;
            barSpan.style.width = progress + "%";
            barSpan.dataset.filled = "true";
          }
        }
      });
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  reveals.forEach((r) => observer.observe(r));

  // Check visible elements on load
  window.addEventListener("load", () => {
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        el.classList.add("active");
        const barSpan = el.querySelector(".progress-bar span");
        if (barSpan && !barSpan.dataset.filled) {
          const parentBar = el.querySelector(".progress-bar");
          const progress = parentBar?.dataset.progress || 70;
          barSpan.style.width = progress + "%";
          barSpan.dataset.filled = "true";
        }
      }
    });
  });

  /* ========== SMOOTH SCROLL ========== */
  document
    .querySelectorAll(
      '.nav-links a, .btn-primary[href^="#"], .btn-secondary[href^="#"]'
    )
    .forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        if (targetId === "#") return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          window.scrollTo({
            top: targetEl.offsetTop - 80,
            behavior: "smooth",
          });
          history.pushState(null, null, targetId);
        }
      });
    });

  /* ========== CONTACT FORM ========== */
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✨ Thank you for your message! I'll get back to you soon.");
      form.reset();
    });
  }

  /* ========== DOWNLOAD RESUME - FIXED VERSION ========== */
  const downloadBtn = document.getElementById("download-resume");

  if (downloadBtn) {
    downloadBtn.addEventListener("click", function (e) {
      e.preventDefault();

      // Your Google Drive file ID - REPLACE WITH YOUR ACTUAL FILE ID
      const fileId = "1AptOTF-imYWG-cAJ6fbGjKXOujb9V_RU";

      // Method 1: Direct download link (works best)
      const driveUrl =
        "https://drive.google.com/file/d/1AptOTF-imYWG-cAJ6fbGjKXOujb9V_RU/view?usp=drivesdk";
      // Method 2: Preview link (user can download from there)
      // const previewUrl = `https://drive.google.com/file/d/${fileId}/view`;

      // Show downloading status
      const btn = e.currentTarget;
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Downloading...';
      btn.style.opacity = "0.8";
      btn.style.pointerEvents = "none";

      // Open in new tab (Google Drive will handle download)
      window.open(driveUrl, "_blank");

      // Reset button after 2 seconds
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.opacity = "1";
        btn.style.pointerEvents = "auto";
      }, 2000);
    });
  }

  /* ========== CHATBOT FUNCTIONALITY ========== */
  const chatbotToggle = document.getElementById("chatbot-toggle");
  const chatbotPanel = document.getElementById("chatbot-panel");
  const chatbotClose = document.getElementById("chatbot-close");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotSend = document.getElementById("chatbot-send");
  const chatbotMessages = document.getElementById("chatbot-messages");

  // Only initialize chatbot if all elements exist
  if (
    chatbotToggle &&
    chatbotPanel &&
    chatbotClose &&
    chatbotInput &&
    chatbotSend &&
    chatbotMessages
  ) {
    // Portfolio knowledge base
    const knowledgeBase = {
      skills:
        "Vinotha has strong skills in Web Development, JavaScript, React.js, SQL, Java, Python, and Machine Learning. She's also proficient with tools like VS Code, Figma, and Git.",
      experience:
        "Vinotha has completed internships at CodSoft (Java Programming), Cognifyz Technologies (UI/UX), and Ideal Formatic Solutions (Full Stack). She's built multiple projects including a car booking platform, grocery app, and a government service rating system.",
      projects:
        "Her key projects include: 1) Travel Car Booking (React, Material UI), 2) Fresh Green Grocery App (React, REST API), and 3) Public Pulse (React, Firebase, Machine Learning).",
      education:
        "Vinotha is a final-year Computer Science and Engineering student (2022-2026) with a CGPA of 8.4.",
      contact:
        "You can reach Vinotha via email at vinothaveerasamy21@gmail.com, LinkedIn, or GitHub. All links are in the contact section.",
      achievements:
        "Vinotha won First Prize in a UI/UX Design Competition and actively participates in technical symposiums.",
      internship:
        "She has completed internships at CodSoft (Java), Cognifyz Technologies (UI/UX), and Ideal Formatic Solutions (Full Stack).",
      resume:
        "You can download her resume by clicking the 'Download Resume' button in the home section.",
      location:
        "Vinotha is based in Chennai, India and is open to internships and 2026 roles.",
      hello: "Hello! How can I help you today?",
      hi: "Hi there! Ask me anything about Vinotha's skills, projects, or experience.",
      default:
        "I can help you with information about Vinotha's skills, projects, internships, achievements, education, and contact details. What would you like to know?",
    };

    function addMessage(message, isUser = false) {
      const messageDiv = document.createElement("div");
      messageDiv.className = isUser
        ? "message user-message"
        : "message bot-message";
      messageDiv.textContent = message;
      chatbotMessages.appendChild(messageDiv);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function getBotResponse(userInput) {
      const input = userInput.toLowerCase();

      // Check for keywords in knowledge base
      for (const [key, response] of Object.entries(knowledgeBase)) {
        if (input.includes(key)) {
          return response;
        }
      }

      // Check for greetings
      if (input.match(/\b(hello|hi|hey)\b/)) {
        return knowledgeBase.hello;
      }

      // Check for skills related terms
      if (input.match(/\b(skill|technologies|tech|stack|programming)\b/)) {
        return knowledgeBase.skills;
      }

      // Check for project related
      if (input.match(/\b(project|build|developed|created)\b/)) {
        return knowledgeBase.projects;
      }

      return knowledgeBase.default;
    }

    // Toggle chatbot
    chatbotToggle.addEventListener("click", () => {
      chatbotPanel.classList.toggle("active");
    });

    chatbotClose.addEventListener("click", () => {
      chatbotPanel.classList.remove("active");
    });

    // Send message function
    function sendMessage() {
      const message = chatbotInput.value.trim();
      if (message === "") return;

      addMessage(message, true);
      chatbotInput.value = "";

      // Simulate bot thinking
      setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response);
      }, 500);
    }

    // Send message on button click
    chatbotSend.addEventListener("click", sendMessage);

    // Send message on Enter key
    chatbotInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        sendMessage();
      }
    });
  }
})();
