import "reflect-metadata"; // Required for TypeORM decorators
import express from "express";
import cors from "cors";

// Safely load .env variables if present
try {
  if (typeof (process as any).loadEnvFile === "function") {
    (process as any).loadEnvFile();
  }
} catch {
  // .env file not present or already loaded in container environment
}

import { registerRoutes } from "./routes";
import { log, serveStatic, setupVite } from "./vite";
import { initializeDatabase } from "./db";

const app = express();

// Determine port (strictly 3000 for dev server as required by the environment)
function resolvePort(): number {
  const portArgIndex = process.argv.indexOf("--port");
  if (portArgIndex !== -1 && process.argv[portArgIndex + 1]) {
    const parsed = parseInt(process.argv[portArgIndex + 1], 10);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  const pArgIndex = process.argv.indexOf("-p");
  if (pArgIndex !== -1 && process.argv[pArgIndex + 1]) {
    const parsed = parseInt(process.argv[pArgIndex + 1], 10);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  // In development, always bind to port 3000 to match reverse proxy and runtime spec
  if (process.env.NODE_ENV !== "production") {
    return 3000;
  }
  // In production container mode, check PORT environment variable
  if (process.env.PORT) {
    const parsed = parseInt(process.env.PORT, 10);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  return 3000;
}
const port = resolvePort();

// Trust proxy for secure cookies and accurate headers behind reverse proxy
app.set("trust proxy", 1);

// Middleware
app.use(cors({
  origin: true,
  credentials: true,
}));
app.use((req, res, next) => {
  // Google Recommended Security Best Practices (OWASP & Lighthouse 100)
  res.setHeader(
    "Content-Security-Policy",
    "frame-ancestors 'self' https://sites.google.com https://*.google.com https://*.googleusercontent.com https://*.run.app;"
  );
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");

  // Performance Optimization: Cache-Control Strategy
  if (req.path.startsWith("/api")) {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  } else if (req.path.match(/\.(js|css|png|jpg|jpeg|gif|svg|woff2?|ico|webp)$/)) {
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  }
  next();
});
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

// API Health check endpoints (critical for Cloud Run, Nginx and AI Studio health probes)
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime(), timestamp: new Date().toISOString() });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Global exception and rejection logging
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection in server process:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception in server process:", error);
});

// Initialize database and start server
async function startServer() {
  console.log(`[Startup] Beginning server initialization on port ${port}...`);
  try {
    // 1. Initialize database connection
    console.log("[Startup] Initializing SQLite database connection...");
    try {
      const dbInitialized = await initializeDatabase();
      if (dbInitialized) {
        console.log("[Startup] SQLite database connection initialized successfully.");
        // Run database seeding safely in background
        import("./seed").then(({ seedDatabase }) => {
          seedDatabase().catch((seedErr) => {
            console.warn("[Startup] Notice: Background database seeding:", seedErr);
          });
        }).catch((err) => {
          console.warn("[Startup] Could not load seed module:", err);
        });
      } else {
        console.warn("[Startup] Database initialization failed, server will continue with in-memory fallbacks.");
      }
    } catch (dbErr) {
      console.error("[Startup] Database initialization error:", dbErr);
    }

    // 2. Register application routes
    console.log("[Startup] Registering application routes and middlewares...");
    const server = await registerRoutes(app);
    console.log("[Startup] Routes registered successfully.");

    // Server error handler
    server.on("error", (err: any) => {
      if (err.code === "EADDRINUSE") {
        console.error(`[Server Error] Port ${port} is already in use by another process.`);
        process.exit(1);
      } else {
        console.error("[Server Error] Server encounter unexpected error:", err);
      }
    });

    // Middleware to buffer web requests during Vite warm-up without failing health checks
    let isViteReady = false;
    const viteReadyWaiters: Array<() => void> = [];

    app.use((req, res, next) => {
      if (req.path.startsWith("/api") || req.path === "/health") {
        return next();
      }
      if (isViteReady || process.env.NODE_ENV === "production") {
        return next();
      }
      const timeoutId = setTimeout(() => {
        if (!res.headersSent) {
          res.status(503).send("Dev server is warming up, please reload in a few seconds...");
        }
      }, 25000);

      viteReadyWaiters.push(() => {
        clearTimeout(timeoutId);
        if (!res.headersSent) {
          next();
        }
      });
    });

    // 3. Start HTTP server binding to 0.0.0.0:port IMMEDIATELY so health probes succeed
    await new Promise<void>((resolve) => {
      server.listen(port, "0.0.0.0", () => {
        console.log(`[Startup Ready] Server is listening on http://0.0.0.0:${port}`);
        console.log(`  ➜  Local:   http://localhost:${port}/`);
        console.log(`  ➜  Network: http://0.0.0.0:${port}/`);
        resolve();
      });
    });

    // 4. Serve static files in production or setup Vite in development
    if (process.env.NODE_ENV === "production") {
      console.log("[Startup] Serving static client build assets...");
      serveStatic(app);
      isViteReady = true;
    } else {
      console.log("[Startup] Setting up Vite development middleware in background...");
      await setupVite(app, server);
      console.log("[Startup] Vite development middleware attached and ready.");
      isViteReady = true;
      while (viteReadyWaiters.length > 0) {
        const waiter = viteReadyWaiters.shift();
        if (waiter) waiter();
      }
    }

    // Graceful shutdown handling
    let isShuttingDown = false;
    const gracefulShutdown = (signal: string) => {
      if (isShuttingDown) return;
      isShuttingDown = true;
      console.log(`[Shutdown] Received ${signal}. Closing HTTP server gracefully...`);

      server.close(() => {
        console.log("[Shutdown] HTTP server closed cleanly.");
        process.exit(0);
      });

      // Force terminate after 4 seconds if pending connections linger
      setTimeout(() => {
        console.warn("[Shutdown] Force exiting after timeout.");
        process.exit(0);
      }, 4000).unref();
    };

    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
    process.on("SIGINT", () => gracefulShutdown("SIGINT"));

  } catch (err) {
    console.error("[Startup Fatal] Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
