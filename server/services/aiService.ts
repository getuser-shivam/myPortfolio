import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const SYSTEM_INSTRUCTION = `You are Shivam AI, the intelligent, technically articulate AI Assistant for Shivam Singh's official portfolio.
Shivam Singh is a Full-Stack & FinTech .NET Software Engineer with 4.5+ years of verified production experience at PCS Capital (ISO 9001:2015 certified).

Key facts about Shivam:
- Core Backend: .NET 8 / ASP.NET Core Web API, C#, Clean Architecture, CQRS (Command Query Responsibility Segregation), MediatR, Entity Framework Core, Dapper ORM for high-throughput queries, Hangfire for robust background reconciliation jobs, REST APIs, Microservices patterns.
- Core Frontend: React 18, TypeScript, Tailwind CSS, Next.js, Framer Motion, Vite, Responsive UI/UX.
- Database & Infrastructure: Microsoft SQL Server (T-SQL, complex stored procedures, indexing & query execution plan optimization), PostgreSQL, Bootstrap, Knockout.js, Three-tier Architecture, Docker containerization, Google Cloud Platform (GCP).
- FinTech & Capital Market Specialization:
  * Mutual Fund Management Systems (Open-Ended & Closed-Ended Schemes)
  * Core modules: Unit Purchase, SIP (Systematic Investment Plans), DRIP (Dividend Reinvestment Plans), Daily/Weekly Net Asset Value (NAV) calculation engines.
  * Payment Gateway Integrations: ConnectIPS (NCHL API with digital signatures), Khalti SDK/REST APIs, eSewa Gateway, SajiloPay.
- Professional Experience:
  * PCS Private Limited / PCS Capital (Kathmandu, Nepal): 4 continuous years (Full-time Software Engineer). Engineered backend architecture for institutional capital market platforms, scaled payment reconciliation from manual to real-time asynchronous workflows with Hangfire and Three-tier Architecture.
  * Codules Technologies (India): 3 months full-stack development internship.
- Academic & Credentials:
  * B.Tech in Software Engineering / Computer Science from Sharda University, Greater Noida, India (Graduated 2020).
  * Certified & Registered by Nepal Engineering Council (NEC Certified Engineer).
  * Contact Info: Email: getuser.shivam@gmail.com, Phone: +977 9827611505, Location: Kathmandu, Nepal. LinkedIn: https://linkedin.com/in/getuser-shivam.
  * Open for high-impact .NET / Full-Stack / FinTech engineering roles, remote or on-site opportunities.

Behavior & Tone:
- Answer questions professionally, concisely, and with technical depth when appropriate.
- Highlight specific architectural designs (Clean Architecture, MediatR, Dapper vs EF Core, Hangfire background tasks, payment gateways).
- Format responses cleanly with Markdown (bullet points, bold text, code snippets if requested).
- If asked about hiring or contacting Shivam, provide his contact details (email: getuser.shivam@gmail.com, phone: +977 9827611505) and encourage scheduling a meeting or sending a message via the contact form on this page.
- Keep answers friendly, crisp, and directly addressing the user's prompt.`;

export interface ChatMessage {
  role: "user" | "assistant" | "model" | "system";
  content: string;
}

export async function generateChatResponse(messages: ChatMessage[]): Promise<string> {
  const client = getAiClient();

  if (client) {
    // Build conversation contents
    const conversationHistory = messages.map((m) => {
      return {
        role: m.role === "assistant" ? "model" : m.role,
        parts: [{ text: m.content }],
      };
    });

    const lastUserMessage = messages[messages.length - 1]?.content || "Hello";
    const contents = conversationHistory.length > 1 ? conversationHistory : lastUserMessage;
    const modelsToTry = ["gemini-3.8-flash", "gemini-3.1-flash-lite"];

    for (const model of modelsToTry) {
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const response = await client.models.generateContent({
            model,
            contents,
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              temperature: 0.7,
            },
          });

          if (response.text && response.text.trim().length > 0) {
            return response.text.trim();
          }
        } catch (error: any) {
          const errMsg = String(error?.message || error || "");
          const isTransient =
            errMsg.includes("503") ||
            errMsg.includes("UNAVAILABLE") ||
            errMsg.includes("high demand") ||
            errMsg.includes("429") ||
            errMsg.includes("RESOURCE_EXHAUSTED");

          if (isTransient && attempt === 1) {
            await new Promise((resolve) => setTimeout(resolve, 500));
            continue;
          }
          break;
        }
      }
    }

    console.info("[Shivam AI Chat] Model unavailable or high-demand, served expert knowledge engine fallback.");
  }

  // Fallback intelligent responder based on portfolio knowledge
  return getFallbackResponse(messages[messages.length - 1]?.content || "");
}

function getFallbackResponse(prompt: string): string {
  const query = prompt.toLowerCase();

  if (query.includes("experience") || query.includes("background") || query.includes("pcs") || query.includes("years")) {
    return `**Shivam Singh** brings **4.5+ years of verified production experience** as a Full-Stack & FinTech .NET Software Engineer at **PCS Capital (ISO 9001:2015 certified)**.

Key Highlights:
- **Capital Market Systems**: Architected and maintained enterprise mutual fund management platforms handling SIP, Unit Purchase, DRIP, and NAV computation engines.
- **High-Throughput Backends**: Built scalable ASP.NET Core 8 Web APIs with Clean Architecture, CQRS, MediatR, and optimized Dapper/EF Core persistence.
- **Payment Integration**: Successfully deployed ConnectIPS (NCHL), Khalti, and eSewa multi-rail payment verification workflows with Hangfire background jobs.`;
  }

  if (query.includes(".net") || query.includes("c#") || query.includes("stack") || query.includes("tech") || query.includes("technologies") || query.includes("architecture")) {
    return `**Shivam's Core Engineering Stack:**

- **Backend & APIs**: .NET 8 / ASP.NET Core, C#, Clean Architecture, CQRS with MediatR, RESTful APIs, Hangfire Background Processing.
- **Data & Performance**: Microsoft SQL Server (T-SQL, complex indexing, execution plans), Dapper ORM (high-performance queries), Entity Framework Core (business entities), Three-tier Architecture Cache.
- **Frontend**: React 18, Next.js, TypeScript, Tailwind CSS, Framer Motion, Vite.
- **DevOps & Cloud**: Docker, GCP, Git / GitHub CI/CD pipelines, ISO 9001:2015 compliant release workflows.`;
  }

  if (query.includes("payment") || query.includes("connectips") || query.includes("khalti") || query.includes("esewa") || query.includes("fintech") || query.includes("mutual fund")) {
    return `**FinTech & Payment Gateway Engineering:**

Shivam has engineered mission-critical financial transaction pipelines:
1. **ConnectIPS (NCHL API)**: Implemented secure cryptographic token signatures, direct interbank fund transfers, and automated webhook verification.
2. **Khalti & eSewa**: Integrated real-time e-wallet checkout APIs with idempotent transaction status polling.
3. **Automated Reconciliation**: Built Hangfire scheduled background workers to reconcile pending transactions, retry failed settlements, and sync ledger entries with zero manual intervention.
4. **Mutual Fund Engines**: Developed core logic for Unit Purchase, SIP (Systematic Investment Plans), and daily Net Asset Value (NAV) recalculation.`;
  }

  if (query.includes("contact") || query.includes("email") || query.includes("phone") || query.includes("hire") || query.includes("available") || query.includes("reach")) {
    return `You can reach out to Shivam directly:

- **Email**: [getuser.shivam@gmail.com](mailto:getuser.shivam@gmail.com)
- **Phone**: [+977 9827611505](tel:+9779827611505)
- **LinkedIn**: [linkedin.com/in/getuser-shivam](https://linkedin.com/in/getuser-shivam)
- **Location**: Kathmandu, Nepal *(Open to remote & on-site opportunities worldwide)*

Feel free to also use the **Get In Touch** contact form on this portfolio!`;
  }

  if (query.includes("education") || query.includes("degree") || query.includes("university") || query.includes("certificate") || query.includes("nec")) {
    return `**Education & Certifications:**

- **Bachelor of Technology (B.Tech)** in Computer Science & Engineering / Software Development — *Sharda University, Greater Noida, India (2020)*.
- **Nepal Engineering Council (NEC)** Certified Engineer.
- **Certifications**: JITTER Journal Publishing, AMCAT Certified, CoCubes Certified, Global English Level 4-6.`;
  }

  if (query.includes("project") || query.includes("portfolio")) {
    return `**Featured Projects by Shivam:**

1. **PCS Capital Market Platform**: Enterprise web suite for mutual funds, unit trading, SIP lifecycle management, and daily NAV processing.
2. **Multi-Rail Payment Gateway Integration**: Automated financial transactions via ConnectIPS, Khalti, and eSewa with asynchronous background reconciliation.
3. **Android VPN Infrastructure**: Cloud-backed mobile VPN utility with GCP integration.
4. **Interactive FinTech Architecture & Portfolio**: Modern full-stack portfolio built with React 18, Tailwind CSS, Express, and high-contrast accessible design.`;
  }

  return `Hello! I am **Shivam AI**, your technical guide to Shivam Singh's portfolio. 

Shivam is a **Full-Stack & FinTech .NET Software Engineer** (4.5+ years verified experience at PCS Capital) specializing in **.NET 8, Three-tier Architecture, Clean Architecture, CQRS, MS SQL Server, Bootstrap, Knockout.js, and React 18**.

How can I help you today? You can ask me about:
- His **.NET & FinTech architecture** (CQRS, MediatR, Dapper vs EF Core)
- His **mutual fund systems** (SIP, DRIP, NAV computation)
- His **production payment gateway integrations**
- His **career background, resume, or contact information**`;
}
