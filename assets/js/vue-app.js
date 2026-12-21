const { createApp } = Vue;

createApp({
  data() {
    return {
      darkMode: false,
      mobileMenuOpen: false,
      profile: {
        name: "Aldrin Caballero",
        role: "Full-Stack Web Developer",
        intro:
          "Full-stack web developer building business applications with Laravel, Vue.js, PHP, and modern web technologies.",
      },
      typedText: "",
      typingPhrases: [
        "Full-Stack Web Developer",
        "PHP & Laravel Developer",
        "Vue.js Developer",
        "ERP & Business Applications",
        "AI-Assisted Software Development",
      ],
      currentPhraseIndex: 0,
      currentCharIndex: 0,
      isDeleting: false,
      typingSpeed: 100,

      about: {
        description:
          "I am a full-stack web developer working as a Junior Software Engineer, with earlier freelance experience building web applications. I work with Laravel, Vue.js, CodeIgniter, PHP, and JavaScript.",
        subDescription:
          "My work spans frontend and backend development, database integration, and REST APIs. I value clear communication, maintainable code, and close collaboration with developers and QA.",
      },

      experience: [
        {
          role: "Junior Software Engineer",
          company: "OrangeApps, Inc.",
          duration: "July 2025 – Present",
          current: true,
          description:
            "Develop and maintain ERP applications using Laravel, Vue.js, and CodeIgniter, contributing across frontend and backend work. Use AI-assisted tools such as Cursor and OpenAI Codex to speed up implementation and build task-specific developer tools when needed. Review pull requests, collaborate with developers and QA, and present website demos to clients onsite when needed.",
          tech: [
            { name: "Laravel", icon: "fab fa-laravel" },
            { name: "Vue.js", icon: "fab fa-vuejs" },
            { name: "MySQL", icon: "fas fa-database" },
            { name: "REST API", icon: "fas fa-plug" },
            { name: "Git", icon: "fab fa-git-alt" },
            { name: "Github", icon: "fab fa-github-alt" },
            { name: "Figma", icon: "fab fa-figma" },
            { name: "Cursor", icon: "fas fa-wand-magic-sparkles" },
            { name: "OpenAI Codex", icon: "fas fa-wand-magic-sparkles" },
          ],
        },
        {
          role: "Freelance Full-Stack Developer",
          company: "Self-Employed",
          duration: "January 2022 – June 2025",
          description:
            "Built custom web applications for clients, including management systems and reservation platforms. Handled interface development, backend logic, database integration, and project requirements.",
          tech: [
            { name: "Laravel", icon: "fab fa-laravel" },
            { name: "PHP", icon: "fab fa-php" },
            { name: "MySQL & Prisma", icon: "fas fa-database" },
            {
              name: "Node.js & Express.js",
              icon: "fab fa-node-js",
              color: "#339933",
            },
            { name: "React", icon: "fab fa-react" },
            { name: "Vue.js", icon: "fab fa-vuejs" },
            {
              name: "JavaScript & TypeScript",
              icon: "fab fa-js",
              color: "#3178c6",
            },
            { name: "Git", icon: "fab fa-git-alt" },
            { name: "Github", icon: "fab fa-github-alt" },
            { name: "Figma", icon: "fab fa-figma" },
          ],
        },
      ],

      skills: [
        { name: "Laravel", icon: "fab fa-laravel", color: "#ff2d20" },
        { name: "Vue.js", icon: "fab fa-vuejs", color: "#42b883" },
        { name: "React", icon: "fab fa-react", color: "#61dafb" },
        { name: "PHP", icon: "fab fa-php", color: "#777bb4" },
        { name: "MySQL", icon: "fas fa-database", color: "#00758f" },
        { name: "JavaScript", icon: "fab fa-js", color: "#f7df1e" },
        { name: "TypeScript", icon: "fab fa-js", color: "#3178c6" },
        { name: "Node.js", icon: "fab fa-node-js", color: "#339933" },
        { name: "Express.js", icon: "fas fa-server", color: "#000000" },
        { name: "Prisma", icon: "fas fa-database", color: "#0c344b" },
        { name: "CSS3", icon: "fab fa-css3-alt", color: "#1572b6" },
        { name: "Tailwind CSS", icon: "fas fa-wind", color: "#38B2AC" },
        { name: "Git", icon: "fab fa-git-alt", color: "#F05032" },
        { name: "GitHub", icon: "fab fa-github", color: "#181717" },
        { name: "Figma", icon: "fab fa-figma", color: "#F24E1E" },
        { name: "Bootstrap", icon: "fab fa-bootstrap", color: "#7952B3" },
        { name: "jQuery", icon: "fas fa-code", color: "#0769ad" },
        { name: "PHP Mailer", icon: "fas fa-envelope", color: "#00758f" },
        { name: "Face-api.js", icon: "fas fa-smile", color: "#6C63FF" },
        { name: "REST API", icon: "fas fa-plug", color: "#4A90E2" },
        { name: "AI-Assisted Development", icon: "fas fa-wand-magic-sparkles", color: "#7c3aed" },
        { name: "Cursor", icon: "fas fa-code", color: "#0f172a" },
        { name: "OpenAI Codex", icon: "fas fa-robot", color: "#10a37f" },
      ],

      projects: [
        {
          title: "XAMPP Database Toolkit",
          description:
            "A Windows utility for importing 1 GB+ school SQL dumps into local XAMPP with checkpointed, resumable processing. Built after large command-line imports failed, it is now used by coworkers to speed up local testing and database troubleshooting. Includes a SQL console and development-data sanitizer.",
          url: "https://github.com/aldrin112602/XAMPP-Database-Toolkit",
          repository: "https://github.com/aldrin112602/XAMPP-Database-Toolkit",
          tags: ["Python", "MySQL / MariaDB", "XAMPP", "PyInstaller"],
        },
        {
          title: "WebInn | School Management System",
          description:
            "A Laravel-based system with face recognition attendance, QR code scanning, and grading for students, teachers, admins, and counselors. Built with TensorFlow.js and Face-api.js.",
          url: "https://github.com/aldrin112602/WebInn",
          repository: "https://github.com/aldrin112602/WebInn",
          tags: [
            "Laravel 11",
            "Face-api.js",
            "TensorFlow.js",
            "Tailwind.css",
            "JavaScript",
          ],
        },
        {
          title: "Tingloy Ferry Reservation System",
          description:
            "Ferry reservation platform with account creation, ticket booking, multiple payment options, group booking, automated passenger tracking, and email notifications.",
          url: "https://github.com/aldrin112602/Tingloy-Ferry-Reservation-System",
          repository:
            "https://github.com/aldrin112602/Tingloy-Ferry-Reservation-System",
          tags: ["Laravel 12", "React", "TypeScript", "Tailwind.css"],
        },
        {
          title: "Cookpal Front-end | Personal Recipe App",
          description:
            "Mobile app built with Ionic and React, powered by a Laravel API. Explore, save, and create recipes with meal planning features.",
          url: "https://github.com/aldrin112602/CookPal",
          repository: "https://github.com/aldrin112602/CookPal",
          tags: ["Ionic", "React", "Laravel API", "TypeScript", "Tailwind.css"],
        },
        {
          title: "Cookpal Backend API",
          description:
            "Laravel API for the Cookpal mobile app, supporting recipe browsing and user features such as saving and creating recipes.",
          url: "https://github.com/aldrin112602/CookPal-API",
          repository: "https://github.com/aldrin112602/CookPal-API",
          tags: ["Ionic", "React", "Laravel API", "TypeScript", "Tailwind.css"],
        },
        {
          title: "Mail API",
          description:
            "Web API for sending emails via HTTP requests with custom sender, subject, and body content. Built with Node.js and Express for contact forms and notifications.",
          url: "https://github.com/aldrin112602/mail-api-v1",
          repository: "https://github.com/aldrin112602/mail-api-v1",
          tags: ["Node.js", "Express", "REST API", "Render"],
        },
        {
          title: "Inntayan Cabin Reservation System",
          description:
            "Cabin reservation system with a user-friendly interface for booking and managing reservations for both guests and admins.",
          url: "https://github.com/aldrin112602/inntayan-cabin-reservation",
          repository:
            "https://github.com/aldrin112602/inntayan-cabin-reservation",
          tags: ["PHP", "Bootstrap", "jQuery", "PHP Mailer"],
        },
        {
          title: "PIMS",
          description:
            "A comprehensive population information management system that enables registration of residents, automated record keeping, demographic analysis, and reporting. Built to improve efficiency, accuracy, and accessibility of population data for local governance.",
          url: "https://github.com/aldrin112602/Population-Information-Management-System",
          repository:
            "https://github.com/aldrin112602/Population-Information-Management-System",
          tags: ["PHP", "Bootstrap", "jQuery", "PHP Mailer"],
        },
      ],

      contact: {
        email: "caballeroaldrin02@gmail.com",
      },
    };
  },
  computed: {
    experienceDuration() {
      const start = new Date(2025, 6, 1);
      const now = new Date();
      let totalMonths =
        (now.getFullYear() - start.getFullYear()) * 12 +
        now.getMonth() -
        start.getMonth();

      if (now.getDate() < start.getDate()) totalMonths--;
      totalMonths = Math.max(0, totalMonths);

      const years = Math.floor(totalMonths / 12);
      const months = totalMonths % 12;
      const parts = [];
      if (years) parts.push(`${years} year${years === 1 ? "" : "s"}`);
      if (months || !years) parts.push(`${months} month${months === 1 ? "" : "s"}`);
      return parts.join(" ");
    },
    stats() {
      return [
        { label: "Professional Experience", value: this.experienceDuration },
        { label: "Featured Projects", value: String(this.projects.length) },
      ];
    },
  },
  methods: {
    toggleTheme() {
      this.darkMode = !this.darkMode;
      if (this.darkMode) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    },

    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen;
    },

    closeMobileMenu() {
      this.mobileMenuOpen = false;
    },

    typeText() {
      const currentPhrase = this.typingPhrases[this.currentPhraseIndex];

      if (!this.isDeleting) {
        if (this.currentCharIndex < currentPhrase.length) {
          this.typedText = currentPhrase.substring(
            0,
            this.currentCharIndex + 1,
          );
          this.currentCharIndex++;
          setTimeout(() => this.typeText(), this.typingSpeed);
        } else {
          setTimeout(() => {
            this.isDeleting = true;
            this.typeText();
          }, 2000);
        }
      } else {
        if (this.currentCharIndex > 0) {
          this.typedText = currentPhrase.substring(
            0,
            this.currentCharIndex - 1,
          );
          this.currentCharIndex--;
          setTimeout(() => this.typeText(), 50);
        } else {
          this.isDeleting = false;
          this.currentPhraseIndex =
            (this.currentPhraseIndex + 1) % this.typingPhrases.length;
          setTimeout(() => this.typeText(), 500);
        }
      }
    },
  },
  mounted() {
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      this.darkMode = true;
      document.documentElement.classList.add("dark");
    } else {
      this.darkMode = false;
      document.documentElement.classList.remove("dark");
    }

    this.typeText();
  },
}).mount("#app");
