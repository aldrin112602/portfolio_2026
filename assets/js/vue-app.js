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
          "I build and maintain multitenant school ERP systems and CMS-enabled school websites. My work includes clinic RFID tapping, guidance and evaluation modules, client-requested website features, and tools that help my team troubleshoot development workflows."
      },

      about: {
        description:
          "I am a full-stack web developer and Junior Software Engineer with freelance experience from 2022 to 2025. I build and maintain school ERP systems and CMS-enabled websites, working mainly with PHP, Laravel, CodeIgniter, Vue.js, JavaScript, and MySQL.",
        subDescription:
          "I also troubleshoot production issues, optimize database queries, review pull requests, and present website demos to clients online or onsite. I use AI-assisted development tools to support coding and testing workflows.",
      },

      education: "Bachelor of Science in Information Technology, East System Colleges of Rizal (2024–2025)",

      experience: [
        {
          role: "Junior Software Engineer",
          company: "OrangeApps, Inc.",
          duration: "July 2025 – Present",
          current: true,
          description:
            "Maintain a multitenant, multi-branch ERP used by multiple schools, resolving issues and shipping requested features for clinic (including RFID tapping), guidance, evaluation, canteen, online store, and events (sole developer). Optimized SQL queries, reducing query count by about 78%. Build CMS websites for individual schools and branches, mainly in CodeIgniter with some Laravel, from client requests and supplied designs; work includes a Bootstrap 5.3 redesign with role-based content approval and vulnerability fixes with the website security team. Review pull requests, collaborate with developers and QA, use AI-assisted tools for development and testing, and demo updates online or onsite.",
          tech: [
            { name: "Laravel", icon: "fab fa-laravel" },
            { name: "Vue.js 2", icon: "fab fa-vuejs" },
            { name: "CodeIgniter 3", icon: "fas fa-code" },
            { name: "MySQL", icon: "fas fa-database" },
            { name: "REST API", icon: "fas fa-plug" },
            { name: "Git", icon: "fab fa-git-alt" },
            { name: "Github", icon: "fab fa-github-alt" },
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
          ],
        },
      ],

      skills: [
        { name: "Laravel", icon: "fab fa-laravel", color: "#ff2d20" },
        { name: "Laravel Excel", icon: "fas fa-file-excel", color: "#217346" },
        { name: "CodeIgniter 3", icon: "fas fa-code", color: "#ef4223" },
        { name: "Vue.js 2", icon: "fab fa-vuejs", color: "#42b883" },
        { name: "React", icon: "fab fa-react", color: "#61dafb" },
        { name: "PHP", icon: "fab fa-php", color: "#777bb4" },
        { name: "Python", icon: "fab fa-python", color: "#3776ab" },
        { name: "MySQL", icon: "fas fa-database", color: "#00758f" },
        { name: "SQLite", icon: "fas fa-database", color: "#003b57" },
        { name: "JavaScript", icon: "fab fa-js", color: "#f7df1e" },
        { name: "TypeScript", icon: "fab fa-js", color: "#3178c6" },
        { name: "Node.js", icon: "fab fa-node-js", color: "#339933" },
        { name: "Express.js", icon: "fas fa-server", color: "#000000" },
        { name: "Ionic", icon: "fas fa-mobile-screen", color: "#3880ff" },
        { name: "Prisma", icon: "fas fa-database", color: "#0c344b" },
        { name: "Socket.IO", icon: "fas fa-plug", color: "#010101" },
        { name: "WebRTC", icon: "fas fa-video", color: "#333333" },
        { name: "Stripe (sandbox)", icon: "fab fa-stripe", color: "#635bff" },
        { name: "Element UI", icon: "fas fa-layer-group", color: "#409eff" },
        { name: "ACL / role permissions", icon: "fas fa-user-shield", color: "#334155" },
        { name: "dompdf", icon: "fas fa-file-pdf", color: "#dc2626" },
        { name: "CSS3", icon: "fab fa-css3-alt", color: "#1572b6" },
        { name: "Tailwind CSS", icon: "fas fa-wind", color: "#38B2AC" },
        { name: "Git", icon: "fab fa-git-alt", color: "#F05032" },
        { name: "GitHub", icon: "fab fa-github", color: "#181717" },
        { name: "Bootstrap", icon: "fab fa-bootstrap", color: "#7952B3" },
        { name: "Face-api.js", icon: "fas fa-smile", color: "#6C63FF" },
        { name: "REST API", icon: "fas fa-plug", color: "#4A90E2" },
        { name: "AI-Assisted Development", icon: "fas fa-wand-magic-sparkles", color: "#7c3aed" },
        { name: "Cursor", icon: "fas fa-code", color: "#0f172a" },
        { name: "OpenAI Codex", icon: "fas fa-robot", color: "#10a37f" },
        { name: "Claude", icon: "fas fa-wand-magic-sparkles", color: "#d97757" },
        { name: "Gemini", icon: "fas fa-wand-magic-sparkles", color: "#4285f4" },
        { name: "Groq / LLaMA 3", icon: "fas fa-wand-magic-sparkles", color: "#f55036" },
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
            "Laravel",
            "Face-api.js",
            "TensorFlow.js",
            "Tailwind.css",
            "JavaScript",
          ],
        },
        {
          title: "Tingloy Ferry Reservation System",
          description:
            "Laravel and React ferry reservation platform with payment options, group bookings, one-time QR boarding, passenger tracking, and email notifications.",
          url: "https://github.com/aldrin112602/Tingloy-Ferry-Reservation-System",
          repository:
            "https://github.com/aldrin112602/Tingloy-Ferry-Reservation-System",
          tags: ["Laravel", "React", "TypeScript", "Tailwind.css"],
        },
        {
          title: "JobCraft",
          description:
            "Node.js and Playwright tool that finds JobStreet listings by keyword, location, and salary; drafts tailored cover letters and application answers with Gemini; and waits for confirmation before submitting.",
          url: "https://github.com/aldrin112602/JobCraft",
          repository: "https://github.com/aldrin112602/JobCraft",
          tags: ["Node.js", "Playwright", "Gemini", "Telegram"],
        },
        {
          title: "OmeTV Clone",
          description:
            "Anonymous video chat with instant matching, skip-to-next, and real-time video filters with presets and sliders synchronized to the chat partner.",
          url: "https://github.com/aldrin112602/ometv-clone",
          repository: "https://github.com/aldrin112602/ometv-clone",
          tags: ["Node.js", "Express", "Socket.IO", "WebRTC", "TypeScript", "Vue 3"],
        },
        {
          title: "Auro Ride",
          description:
            "Bus tracking and transport application with a React and TypeScript frontend, Node.js backend, and Stripe payment integration in sandbox mode.",
          tags: ["React", "TypeScript", "Node.js", "Stripe (sandbox)"],
        },
      ],

      contact: {
        email: "caballeroaldrin02@gmail.com",
        phone: "0951 279 3354",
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

  },
}).mount("#app");
