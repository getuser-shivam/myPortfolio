import { AppDataSource } from "./db";
import { Developer } from "./entities/Developer";
import { Theme } from "./entities/Theme";
import { PortfolioSection } from "./entities/PortfolioSection";
import { SiteSettings } from "./entities/SiteSettings";

const defaultThemes = [
  {
    name: "resend-dark",
    displayName: "Resend Dark",
    colors: {
      background: "hsl(0, 0%, 0%)",
      foreground: "hsl(0, 0%, 98%)",
      primary: "hsl(0, 0%, 100%)",
      primaryForeground: "hsl(0, 0%, 4%)",
      secondary: "hsl(240, 5%, 10%)",
      secondaryForeground: "hsl(0, 0%, 98%)",
      accent: "hsl(240, 5%, 15%)",
      accentForeground: "hsl(0, 0%, 100%)",
      card: "hsl(240, 6%, 5%)",
      cardForeground: "hsl(0, 0%, 98%)",
      border: "hsl(240, 4%, 16%)",
      input: "hsl(240, 4%, 12%)",
      ring: "hsl(0, 0%, 100%)",
      muted: "hsl(240, 5%, 10%)",
      mutedForeground: "hsl(240, 5%, 65%)",
      dark: "hsl(0, 0%, 0%)",
      darkBlue: "hsl(240, 6%, 6%)",
      darkNavy: "hsl(240, 6%, 10%)",
      cyan: "hsl(0, 0%, 95%)",
      text: "hsl(0, 0%, 98%)",
    },
    fonts: {
      heading: "'Outfit', sans-serif",
      body: "'Plus Jakarta Sans', sans-serif",
      code: "JetBrains Mono, monospace"
    },
    animations: {
      transition: "0.2s",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
    isActive: true,
    isDefault: true,
  },
  {
    name: "obsidian-fintech",
    displayName: "FinTech Obsidian & Electric Cyan",
    colors: {
      background: "hsl(240, 10%, 4%)",
      foreground: "hsl(0, 0%, 98%)",
      primary: "hsl(0, 0%, 100%)",
      secondary: "hsl(240, 6%, 10%)",
      accent: "hsl(240, 6%, 15%)",
      dark: "hsl(240, 10%, 2%)",
      darkBlue: "hsl(220, 25%, 8%)",
      darkNavy: "hsl(220, 25%, 12%)",
      cyan: "hsl(188, 92%, 50%)",
      text: "hsl(0, 0%, 98%)",
    },
    fonts: {
      heading: "'Outfit', sans-serif",
      body: "'Plus Jakarta Sans', sans-serif",
      code: "JetBrains Mono, monospace"
    },
    animations: {
      transition: "0.2s",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
    isActive: true,
    isDefault: true,
  },
  {
    name: "minimal-light",
    displayName: "Minimal Light",
    colors: {
      background: "hsl(0, 0%, 98%)",
      foreground: "hsl(240, 10%, 3.9%)",
      primary: "hsl(221, 83%, 53%)",
      secondary: "hsl(210, 40%, 96%)",
      accent: "hsl(210, 40%, 96%)",
      dark: "hsl(240, 10%, 3.9%)",
      darkBlue: "hsl(221, 83%, 53%)",
      darkNavy: "hsl(221, 60%, 40%)",
      cyan: "hsl(221, 83%, 53%)",
      text: "hsl(240, 10%, 3.9%)",
    },
    fonts: {
      heading: "Inter, sans-serif",
      body: "Inter, sans-serif",
      code: "JetBrains Mono, monospace"
    },
    animations: {
      transition: "0.4s",
      easing: "ease-in-out",
    },
    isActive: false,
    isDefault: false,
  },
  {
    name: "professional-grey",
    displayName: "Professional Grey",
    colors: {
      background: "hsl(220, 15%, 12%)",
      foreground: "hsl(210, 20%, 98%)",
      primary: "hsl(180, 50%, 65%)",
      secondary: "hsl(220, 15%, 18%)",
      accent: "hsl(180, 50%, 65%)",
      dark: "hsl(220, 15%, 8%)",
      darkBlue: "hsl(220, 15%, 10%)",
      darkNavy: "hsl(220, 15%, 15%)",
      cyan: "hsl(180, 50%, 65%)",
      text: "hsl(210, 20%, 98%)",
    },
    fonts: {
      heading: "Outfit, sans-serif",
      body: "Plus Jakarta Sans, sans-serif",
      code: "JetBrains Mono, monospace"
    },
    animations: {
      transition: "0.25s",
      easing: "ease-in-out",
    },
    isActive: false,
    isDefault: false,
  },
  {
    name: "cyberpunk-cyan",
    displayName: "Cyberpunk Cyan",
    colors: {
      background: "hsl(240, 10%, 4%)",
      foreground: "hsl(180, 100%, 95%)",
      primary: "hsl(188, 95%, 52%)",
      secondary: "hsl(240, 8%, 12%)",
      accent: "hsl(188, 85%, 49%)",
      dark: "hsl(240, 10%, 2%)",
      darkBlue: "hsl(220, 30%, 8%)",
      darkNavy: "hsl(220, 30%, 12%)",
      cyan: "hsl(188, 95%, 52%)",
      text: "hsl(180, 20%, 90%)",
    },
    fonts: {
      heading: "Outfit, sans-serif",
      body: "Plus Jakarta Sans, sans-serif",
      code: "JetBrains Mono, monospace"
    },
    animations: {
      transition: "0.2s",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    },
    isActive: false,
    isDefault: false,
  },
  {
    name: "emerald-obsidian",
    displayName: "Emerald Obsidian",
    colors: {
      background: "hsl(160, 20%, 4%)",
      foreground: "hsl(150, 30%, 96%)",
      primary: "hsl(158, 64%, 52%)",
      secondary: "hsl(160, 15%, 10%)",
      accent: "hsl(158, 64%, 52%)",
      dark: "hsl(160, 20%, 2%)",
      darkBlue: "hsl(160, 25%, 7%)",
      darkNavy: "hsl(160, 20%, 11%)",
      cyan: "hsl(158, 64%, 52%)",
      text: "hsl(150, 15%, 85%)",
    },
    fonts: {
      heading: "Outfit, sans-serif",
      body: "Plus Jakarta Sans, sans-serif",
      code: "JetBrains Mono, monospace"
    },
    animations: {
      transition: "0.25s",
      easing: "ease-out",
    },
    isActive: false,
    isDefault: false,
  },
];

const defaultSections = [
  {
    sectionKey: "hero",
    title: "Hero Section",
    content: {
      name: "Shivam Singh",
      title: "Full-Stack & FinTech .NET Software Engineer",
      subtitle: "4.5+ Years continuous full-time production tenure engineering high-throughput ASP.NET Core 8 Three-tier & Clean Architecture APIs, Capital Market Systems (Unit Purchase, SIP, DRIP), Regional Payment Gateways, and Reactive Web Applications.",
      description: "Software Engineer specializing in ASP.NET Core (.NET 8), Three-tier Architecture, Clean Architecture, CQRS, MS SQL Server, PostgreSQL, Bootstrap, Knockout.js, and React / Next.js.",
      cta: {
        primary: "Recruiter Match Engine",
        secondary: "4.5-Yr Verified Experience",
      },
      contact: {
        email: "getuser.shivam@gmail.com",
        phone: "+977 9827611505",
      },
      items: [
        { title: "Welcome", description: "Portfolio hero section." }
      ],
    },
    isActive: true,
    sortOrder: 1,
  },
  {
    sectionKey: "about",
    title: "About Section",
    content: {
      title: "About Me",
      description: "Passionate software engineer with expertise in full-stack development and a focus on creating innovative solutions for capital market and financial applications.",
      expertise: [
        {
          title: "Capital Market Software",
          description: "Specialized in mutual fund software development with focus on Unit Purchase, SIP & DRIP.",
        },
        {
          title: "Full Stack Development",
          description: "Proficient in .NET, React, Python, Java, and modern web technologies.",
        },
        {
          title: "UI/UX Design",
          description: "Experience with Material UI, Tailwind CSS, Bootstrap, Adobe XD, and Figma.",
        },
        {
          title: "Database Management",
          description: "Expert in MySQL, SQL Server, PostgreSQL with optimized performance solutions.",
        },
      ],
      achievements: [
        "Payment Gateway Integration (Khalti, Esewa, Connect IPS)",
        "Android VPN App Development with GCP",
        "Email Service Solutions (Gmail, Office365)",
        "RESTful API Design & Implementation",
      ],
      items: [
        { title: "About", description: "Portfolio about section." }
      ],
    },
    isActive: true,
    sortOrder: 2,
  },
];

const defaultSettings = [
  {
    key: "site_title",
    value: JSON.stringify("Shivam Singh - Software Engineer Portfolio"),
    description: "Main site title displayed in browser tabs and SEO",
  },
  {
    key: "site_description",
    value: JSON.stringify("Software Engineer specializing in Full Stack Development with .NET, React, and modern web technologies. Expert in capital market software and financial applications."),
    description: "Site description for SEO and social media sharing",
  },
  {
    key: "contact_email",
    value: JSON.stringify("getuser.shivam@gmail.com"),
    description: "Primary contact email address",
  },
  {
    key: "contact_phone",
    value: JSON.stringify("+977 9827611505"),
    description: "Primary contact phone number",
  },
  {
    key: "social_links",
    value: JSON.stringify({
      linkedin: "https://www.linkedin.com/in/getuser-shivam?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      github: "https://github.com/getuser-shivam",
      portfolio: "https://shivam.my",
    }),
    description: "Social media profile links",
  },
];

export async function seedDatabase() {
  try {
    console.log("Starting database seeding...");

    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    // Create default developer account if none exists
    const devRepo = AppDataSource.getRepository(Developer);
    const existingDev = await devRepo.findOne({
      where: [
        { email: "admin@portfolio.dev" },
        { username: "admin" }
      ]
    });
    if (!existingDev) {
      try {
        await devRepo.save({
          username: "admin",
          password: "admin123", // In production, this should be hashed
          email: "admin@portfolio.dev",
          isActive: true,
        });
        console.log("Created default developer account");
      } catch (err: any) {
        if (!err.message?.includes("UNIQUE constraint failed")) {
          console.warn("Notice during developer seeding:", err.message);
        }
      }
    }

    // Create default themes if not exist
    const themeRepo = AppDataSource.getRepository(Theme);
    const existingThemes = await themeRepo.find();
    const existingThemeNames = new Set(existingThemes.map(t => t.name));
    for (const theme of defaultThemes) {
      if (!existingThemeNames.has(theme.name)) {
        await themeRepo.save(theme);
        console.log(`Created theme: ${theme.displayName}`);
      }
    }

    // Create default portfolio sections if not exist
    const sectionRepo = AppDataSource.getRepository(PortfolioSection);
    const existingSections = await sectionRepo.find();
    const existingSectionKeys = new Set(existingSections.map(s => s.sectionKey));
    for (const section of defaultSections) {
      if (!existingSectionKeys.has(section.sectionKey)) {
        await sectionRepo.save(section);
        console.log(`Created section: ${section.title}`);
      }
    }

    // Create default settings if not exist
    const settingsRepo = AppDataSource.getRepository(SiteSettings);
    const existingSettings = await settingsRepo.find();
    const existingSettingKeys = new Set(existingSettings.map(s => s.key));
    for (const setting of defaultSettings) {
      if (!existingSettingKeys.has(setting.key)) {
        await settingsRepo.save(setting);
        console.log(`Created setting: ${setting.key}`);
      }
    }

    console.log("Database seeding completed successfully!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}