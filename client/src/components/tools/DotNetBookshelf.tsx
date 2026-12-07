/**
 * @file DotNetBookshelf.tsx
 * @description Senior Software Architecture Classics Bookshelf.
 * Features 20 curated engineering books (Clean Architecture, CLR via C#, Designing Data-Intensive Apps)
 * with chapter summaries, actionable engineering takeaways, and book progress trackers.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Bookmark,
  ExternalLink,
  Search,
  CheckCircle2,
  Sparkles,
  Layers,
  Cpu,
  ShieldCheck,
  Zap,
  ArrowRight,
  Filter,
  GraduationCap,
  Award,
  ChevronRight,
  Star
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface EngineeringBook {
  id: string;
  rank: number;
  title: string;
  author: string;
  publisher: string;
  edition?: string;
  category: "Architecture" | "C# & Internals" | "Testing & Quality" | "Patterns & DDD" | "Distributed & Cloud";
  isTop5PhotoFeature: boolean;
  spineColor: string; // Tailwind class
  accentTextColor: string;
  corePhilosophy: string;
  dotnetApplication: string;
  keyTakeaways: string[];
  externalUrl: string;
}

export const topEngineeringBooks: EngineeringBook[] = [
  {
    id: "clean-architecture",
    rank: 1,
    title: "Clean Architecture: A Craftsman's Guide to Software Structure and Design",
    author: "Robert C. Martin ('Uncle Bob')",
    publisher: "Prentice Hall / Pearson",
    edition: "1st Edition",
    category: "Architecture",
    isTop5PhotoFeature: true,
    spineColor: "from-zinc-700 via-zinc-800 to-zinc-900 border-yellow-500/40",
    accentTextColor: "text-amber-400",
    corePhilosophy: "Business rules (Entities & Use Cases) must be insulated from frameworks, databases, and UI through the Dependency Inversion Principle and concentric architectural layers.",
    dotnetApplication: "Maps directly to modern .NET solution structure: Domain (zero dependencies) <- Application (MediatR CQRS, FluentValidation) <- Infrastructure (EF Core, SQL Server, SendGrid) <- WebApi (Controllers, Minimal APIs, Program.cs).",
    keyTakeaways: [
      "The Dependency Rule: Source code dependencies must point inward toward higher-level policies.",
      "Entities encapsulate critical enterprise business rules independently of any framework.",
      "Database and web UI are I/O details, kept at the outermost layer behind interfaces."
    ],
    externalUrl: "https://www.oreilly.com/library/view/clean-architecture-a/9780134494272/"
  },
  {
    id: "building-microservices",
    rank: 2,
    title: "Building Microservices: Designing Fine-Grained Systems",
    author: "Sam Newman",
    publisher: "O'Reilly Media",
    edition: "2nd Edition",
    category: "Distributed & Cloud",
    isTop5PhotoFeature: true,
    spineColor: "from-zinc-100 via-zinc-200 to-zinc-300 border-red-500/50 text-zinc-900",
    accentTextColor: "text-red-400",
    corePhilosophy: "Microservices must have loose coupling and high cohesion, modeled around business bounded contexts rather than technical layers, communicating asynchronously via message buses.",
    dotnetApplication: "In .NET: Implemented using YARP (Yet Another Reverse Proxy) or Ocelot as API Gateways, RabbitMQ / MassTransit for asynchronous event-driven choreographies, and Microsoft.Extensions.Http.Resilience for fault tolerance.",
    keyTakeaways: [
      "Model services around business domains, avoiding shared databases between services.",
      "Prefer asynchronous event-driven choreographies over synchronous chain-calling HTTP REST.",
      "Implement consumer-driven contract tests to prevent breaking downstream consumers."
    ],
    externalUrl: "https://www.oreilly.com/library/view/building-microservices-2nd/9781492034018/"
  },
  {
    id: "unit-testing",
    rank: 3,
    title: "Unit Testing: Principles, Practices, and Patterns",
    author: "Vladimir Khorikov",
    publisher: "Manning Publications",
    edition: "1st Edition",
    category: "Testing & Quality",
    isTop5PhotoFeature: true,
    spineColor: "from-zinc-900 via-neutral-900 to-black border-cyan-500/40",
    accentTextColor: "text-cyan-400",
    corePhilosophy: "The goal of unit testing is sustainable project growth. Tests must maximize protection against regressions, maintain high refactoring resistance, and eliminate mock-heavy test-induced damage.",
    dotnetApplication: "In .NET: Written with xUnit, FluentAssertions, and Testcontainers. Prefers the Classical (Detroit) school of testing domain models with real state over the London (mockist) school that mocks internal collaborators.",
    keyTakeaways: [
      "The 4 Pillars of a Good Test: Protection against regressions, Resistance to refactoring, Fast feedback, and Maintainability.",
      "Never mock domain entities or value objects; only mock out-of-process unmanaged dependencies (e.g. SMTP, Payment Gateway).",
      "Avoid test-induced damage: do not expose private state just to satisfy test assertions."
    ],
    externalUrl: "https://www.manning.com/books/unit-testing"
  },
  {
    id: "domain-driven-design",
    rank: 4,
    title: "Domain-Driven Design: Tackling Complexity in the Heart of Software",
    author: "Eric Evans ('The Blue Book')",
    publisher: "Addison-Wesley Professional",
    edition: "1st Edition",
    category: "Patterns & DDD",
    isTop5PhotoFeature: true,
    spineColor: "from-sky-600 via-blue-700 to-sky-900 border-sky-400/50",
    accentTextColor: "text-sky-300",
    corePhilosophy: "Complex software requires deep domain modeling using a shared Ubiquitous Language, bounded contexts, and tactical constructs (Entities, Value Objects, Aggregates, Domain Events).",
    dotnetApplication: "In .NET 8: Aggregates are modeled with private parameterless constructors and private setters for EF Core encapsulation. Value Objects use C# 12 `record` types with structural equality. Domain events are dispatched via MediatR notifications before `SaveChangesAsync()`.",
    keyTakeaways: [
      "Ubiquitous Language: The code, class names, and conversations with domain experts must share exact identical terminology.",
      "Aggregate Root: The only entry point into a cluster of related objects; external code cannot mutate child entities directly.",
      "Bounded Context: Explicit linguistic boundary where a model has consistent meaning; different contexts model the same concept differently."
    ],
    externalUrl: "https://www.oreilly.com/library/view/domain-driven-design-tackling/0321125215/"
  },
  {
    id: "head-first-design-patterns",
    rank: 5,
    title: "Head First Design Patterns: Building Extensible and Maintainable Software",
    author: "Eric Freeman & Elisabeth Robson",
    publisher: "O'Reilly Media",
    edition: "2nd Edition",
    category: "Patterns & DDD",
    isTop5PhotoFeature: true,
    spineColor: "from-neutral-100 via-zinc-200 to-zinc-300 border-indigo-500/40 text-zinc-900",
    accentTextColor: "text-indigo-400",
    corePhilosophy: "Design patterns are time-tested solutions to common object-oriented software design challenges, teaching developers to encapsulate what varies and program to interfaces.",
    dotnetApplication: "In .NET: Strategy pattern for polymorphic payment/tax algorithms, Factory pattern for dynamic client creation in `IHttpClientFactory`, Decorator pattern for caching/logging middleware and MediatR pipeline behaviors.",
    keyTakeaways: [
      "Identify the aspects of your application that vary and separate them from what stays the same.",
      "Program to an interface, not an implementation.",
      "Favor composition over inheritance to allow runtime behavior swapping."
    ],
    externalUrl: "https://www.oreilly.com/library/view/head-first-design/9781492077992/"
  },
  {
    id: "clr-via-csharp",
    rank: 6,
    title: "CLR via C#",
    author: "Jeffrey Richter",
    publisher: "Microsoft Press",
    edition: "4th Edition",
    category: "C# & Internals",
    isTop5PhotoFeature: false,
    spineColor: "from-blue-900 via-indigo-950 to-black border-blue-500/40",
    accentTextColor: "text-blue-400",
    corePhilosophy: "Master the Common Language Runtime (CLR), Intermediate Language (IL), garbage collection mechanics, JIT compilation, and the foundational managed type system.",
    dotnetApplication: "Essential for understanding .NET memory management: how value types unbox/box, how finalizers impact GC Gen 2, and how the thread pool schedules work items.",
    keyTakeaways: [
      "Deep mechanics of the CLR Garbage Collector, roots, and generations.",
      "Type fundamentals: Method tables, Type handles, and virtual method dispatch.",
      "Thread pool starvation and the internal mechanics of synchronization primitives."
    ],
    externalUrl: "https://www.microsoftpressstore.com/store/clr-via-c-sharp-9780735667457"
  },
  {
    id: "concurrency-in-csharp",
    rank: 7,
    title: "Concurrency in C# Cookbook: Asynchronous, Parallel, and Multithreaded Programming",
    author: "Stephen Cleary",
    publisher: "O'Reilly Media",
    edition: "2nd Edition",
    category: "C# & Internals",
    isTop5PhotoFeature: false,
    spineColor: "from-emerald-950 via-zinc-900 to-black border-emerald-500/40",
    accentTextColor: "text-emerald-400",
    corePhilosophy: "Modern C# asynchronous programming requires deep understanding of async/await, Task Parallel Library (TPL), System.Threading.Channels, and thread synchronization.",
    dotnetApplication: "In ASP.NET Core: Writing non-blocking async controller actions, preventing sync-over-async thread pool deadlocks (`.Result` / `.Wait()`), and implementing high-throughput producer-consumer queues using `Channel<T>`.",
    keyTakeaways: [
      "Async is not multithreading; async is about freeing up threads during I/O completion waits.",
      "Never block on async code using .Result or .GetAwaiter().GetResult().",
      "Use System.Threading.Channels for thread-safe producer-consumer pipelines in .NET 8."
    ],
    externalUrl: "https://www.oreilly.com/library/view/concurrency-in-c/9781492054443/"
  },
  {
    id: "ddia",
    rank: 8,
    title: "Designing Data-Intensive Applications (DDIA)",
    author: "Martin Kleppmann",
    publisher: "O'Reilly Media",
    edition: "1st Edition",
    category: "Distributed & Cloud",
    isTop5PhotoFeature: false,
    spineColor: "from-amber-950 via-zinc-900 to-black border-amber-500/40",
    accentTextColor: "text-amber-400",
    corePhilosophy: "The definitive guide to the fundamental trade-offs in distributed data storage: replication, partitioning, transactions, consensus, and batch/stream processing.",
    dotnetApplication: "Crucial for architects designing .NET backends with SQL Server, PostgreSQL, Three-tier Architecture, and Kafka: understanding ACID vs BASE, event sourcing, and eventual consistency.",
    keyTakeaways: [
      "Reliability, Scalability, and Maintainability are the three fundamental qualities of data systems.",
      "Trade-offs between Single-Leader, Multi-Leader, and Leaderless replication.",
      "Eventual consistency and CAP theorem realities in distributed architectures."
    ],
    externalUrl: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/"
  },
  {
    id: "dependency-injection-dotnet",
    rank: 9,
    title: "Dependency Injection Principles, Practices, and Patterns",
    author: "Steven van Deursen & Mark Seemann",
    publisher: "Manning Publications",
    edition: "2nd Edition",
    category: "Patterns & DDD",
    isTop5PhotoFeature: false,
    spineColor: "from-purple-950 via-zinc-900 to-black border-purple-500/40",
    accentTextColor: "text-purple-400",
    corePhilosophy: "Dependency Injection is not just a container; it is a fundamental architectural discipline for maintaining loose coupling, testability, and composable object graphs.",
    dotnetApplication: "Mastering `Microsoft.Extensions.DependencyInjection`, diagnosing captive dependencies, creating clean Composition Roots in `Program.cs`, and avoiding Service Locator anti-patterns.",
    keyTakeaways: [
      "Service Locator is an anti-pattern: it hides class dependencies and causes runtime errors.",
      "Maintain a single Composition Root located as close to the application entry point as possible.",
      "Carefully manage Object Lifetimes (Transient, Scoped, Singleton) to prevent memory leaks."
    ],
    externalUrl: "https://www.manning.com/books/dependency-injection-principles-practices-patterns"
  },
  {
    id: "refactoring-fowler",
    rank: 10,
    title: "Refactoring: Improving the Design of Existing Code",
    author: "Martin Fowler",
    publisher: "Addison-Wesley",
    edition: "2nd Edition",
    category: "Testing & Quality",
    isTop5PhotoFeature: false,
    spineColor: "from-teal-950 via-zinc-900 to-black border-teal-500/40",
    accentTextColor: "text-teal-400",
    corePhilosophy: "Refactoring is a controlled technique for improving the internal structure of existing code without changing its external behavior, driven by automated unit tests.",
    dotnetApplication: "In C#: Transforming large controller actions into clean MediatR handlers, decomposing god classes, extracting interfaces, and eliminating code smells using modern C# pattern matching.",
    keyTakeaways: [
      "You cannot safely refactor without a comprehensive suite of passing unit tests.",
      "Recognize code smells: Long Method, Large Class, Primitive Obsession, and Shotgun Surgery.",
      "Refactor in small, verifiable micro-steps rather than giant disruptive rewrites."
    ],
    externalUrl: "https://martinfowler.com/books/refactoring.html"
  },
  {
    id: "enterprise-integration-patterns",
    rank: 11,
    title: "Enterprise Integration Patterns",
    author: "Gregor Hohpe & Bobby Woolf",
    publisher: "Addison-Wesley",
    edition: "1st Edition",
    category: "Distributed & Cloud",
    isTop5PhotoFeature: false,
    spineColor: "from-indigo-950 via-zinc-900 to-black border-indigo-500/40",
    accentTextColor: "text-indigo-400",
    corePhilosophy: "The standard vocabulary and pattern catalog for asynchronous messaging systems, message routers, channels, and event-driven architecture.",
    dotnetApplication: "Provides the design vocabulary for RabbitMQ, Azure Service Bus, and MassTransit integrations in ASP.NET Core: Publish/Subscribe, Content-Based Router, Competing Consumers, and Idempotent Receiver.",
    keyTakeaways: [
      "Channels decouple producers and consumers both spatially and temporally.",
      "Implement the Idempotent Receiver pattern to safely handle duplicate message delivery.",
      "Use Message Correlation IDs for distributed tracing across microservice boundaries."
    ],
    externalUrl: "https://www.enterpriseintegrationpatterns.com/"
  },
  {
    id: "csharp-in-depth",
    rank: 12,
    title: "C# in Depth",
    author: "Jon Skeet",
    publisher: "Manning Publications",
    edition: "4th Edition",
    category: "C# & Internals",
    isTop5PhotoFeature: false,
    spineColor: "from-rose-950 via-zinc-900 to-black border-rose-500/40",
    accentTextColor: "text-rose-400",
    corePhilosophy: "An in-depth chronological tour through the linguistic evolution of C#, exploring how each language feature (generics, LINQ, async/await, tuples, pattern matching) was engineered.",
    dotnetApplication: "Essential for senior C# engineers: understanding compiler lowerings, how lambda closures capture outer variables on heap classes, and how the C# compiler translates async methods into state machine structs.",
    keyTakeaways: [
      "Understand compiler lowerings behind modern C# syntax.",
      "How LINQ to Objects builds deferred execution iterator blocks.",
      "Deep understanding of generic covariance and contravariance."
    ],
    externalUrl: "https://www.manning.com/books/c-sharp-in-depth-fourth-edition"
  },
  {
    id: "writing-high-performance-dotnet",
    rank: 13,
    title: "Writing High-Performance .NET Code",
    author: "Ben Watson",
    publisher: "CreateSpace / Microsoft Engineer",
    edition: "2nd Edition",
    category: "C# & Internals",
    isTop5PhotoFeature: false,
    spineColor: "from-violet-950 via-zinc-900 to-black border-violet-500/40",
    accentTextColor: "text-violet-400",
    corePhilosophy: "Real-world engineering strategies for writing high-throughput, low-latency .NET applications, minimizing memory allocation, and profiling CPU bottlenecks.",
    dotnetApplication: "Utilizing `ArrayPool<T>`, `Span<T>`, `Memory<T>`, `ValueTask<T>`, BenchmarkDotNet for microbenchmarking, and dotMemory/dotTrace for profiling Gen 0 memory spikes in ASP.NET Core Web APIs.",
    keyTakeaways: [
      "The fastest code is the code that never runs; the best memory allocation is the one never made.",
      "Always measure with BenchmarkDotNet; never guess performance bottlenecks.",
      "Pool buffers using ArrayPool<T>.Shared to prevent LOH fragmentation."
    ],
    externalUrl: "https://www.amazon.com/Writing-High-Performance-NET-Code-Watson/dp/1986427867"
  },
  {
    id: "implementing-ddd-vernon",
    rank: 14,
    title: "Implementing Domain-Driven Design ('The Red Book')",
    author: "Vaughn Vernon",
    publisher: "Addison-Wesley",
    edition: "1st Edition",
    category: "Patterns & DDD",
    isTop5PhotoFeature: false,
    spineColor: "from-red-950 via-zinc-900 to-black border-red-500/40",
    accentTextColor: "text-red-400",
    corePhilosophy: "Translates Eric Evans' conceptual DDD theory into concrete, tactical software implementation patterns for aggregates, repositories, domain events, and event sourcing.",
    dotnetApplication: "Building rich domain models in C#: encapsulating business logic inside aggregate methods rather than anemic DTOs, publishing domain events, and mapping aggregates with EF Core value conversions.",
    keyTakeaways: [
      "Eliminate Anemic Domain Models (models with only public getters/setters without behavior).",
      "Model aggregates to protect business invariants within a single transaction boundary.",
      "Use Domain Events to communicate side-effects across aggregate roots."
    ],
    externalUrl: "https://www.oreilly.com/library/view/implementing-domain-driven-design/9780133039900/"
  },
  {
    id: "pro-aspnet-core-8",
    rank: 15,
    title: "Pro ASP.NET Core 8: Web Applications and Services",
    author: "Adam Freeman",
    publisher: "Apress",
    edition: "8th Edition",
    category: "Architecture",
    isTop5PhotoFeature: false,
    spineColor: "from-blue-950 via-zinc-900 to-black border-blue-500/40",
    accentTextColor: "text-blue-400",
    corePhilosophy: "A comprehensive, practical exploration of the ASP.NET Core 8 framework: Kestrel server, dependency injection, middleware pipeline, identity, and Web APIs.",
    dotnetApplication: "The definitive reference manual for building modern web APIs and services with ASP.NET Core 8, Minimal APIs, OpenAPI/Swagger, and JWT security.",
    keyTakeaways: [
      "Master the request delegate pipeline and custom middleware.",
      "Detailed configuration of authentication schemes and authorization policies.",
      "Minimal API route mapping and source-generated endpoints."
    ],
    externalUrl: "https://link.springer.com/book/10.1007/979-8-8688-0200-3"
  },
  {
    id: "release-it",
    rank: 16,
    title: "Release It!: Design and Deploy Production-Ready Software",
    author: "Michael T. Nygard",
    publisher: "Pragmatic Bookshelf",
    edition: "2nd Edition",
    category: "Distributed & Cloud",
    isTop5PhotoFeature: false,
    spineColor: "from-zinc-800 via-neutral-900 to-black border-yellow-500/40",
    accentTextColor: "text-amber-400",
    corePhilosophy: "Systems fail in complex, unexpected ways. Software must be architected with defensive stability patterns (Circuit Breaker, Bulkhead, Timeouts) to prevent cascading outages.",
    dotnetApplication: "Applying stability patterns in .NET using Polly and Microsoft.Extensions.Http.Resilience, implementing health checks (`app.MapHealthChecks()`), and avoiding resource exhaustion under load.",
    keyTakeaways: [
      "Always set timeouts on external network calls to prevent thread pool exhaustion.",
      "Implement the Bulkhead pattern to isolate failures to a single subsystem.",
      "Design for steady state: automate log rotation, connection pooling, and resource cleanup."
    ],
    externalUrl: "https://pragprog.com/titles/mnee2/release-it-second-edition/"
  },
  {
    id: "poeaa-fowler",
    rank: 17,
    title: "Patterns of Enterprise Application Architecture (PoEAA)",
    author: "Martin Fowler",
    publisher: "Addison-Wesley",
    edition: "1st Edition",
    category: "Architecture",
    isTop5PhotoFeature: false,
    spineColor: "from-teal-950 via-zinc-900 to-black border-teal-500/40",
    accentTextColor: "text-teal-400",
    corePhilosophy: "The foundational catalog of enterprise patterns: Repository, Unit of Work, Data Mapper, Domain Model vs Table Module, Identity Map, and Optimistic Offline Lock.",
    dotnetApplication: "The historical origin of concepts built directly into Entity Framework Core: `DbContext` is Fowler's Unit of Work and Identity Map, while `DbSet<T>` is the Repository.",
    keyTakeaways: [
      "Unit of Work maintains a list of objects affected by a business transaction and coordinates writing out changes.",
      "Data Mapper layer separates in-memory domain objects from the database schema.",
      "Optimistic Offline Locking protects against concurrent edits using rowversion / timestamps."
    ],
    externalUrl: "https://martinfowler.com/books/eaa.html"
  },
  {
    id: "continuous-delivery",
    rank: 18,
    title: "Continuous Delivery: Reliable Software Releases through Build, Test, and Deployment Automation",
    author: "Jez Humble & David Farley",
    publisher: "Addison-Wesley",
    edition: "1st Edition",
    category: "Distributed & Cloud",
    isTop5PhotoFeature: false,
    spineColor: "from-sky-950 via-zinc-900 to-black border-sky-500/40",
    accentTextColor: "text-sky-400",
    corePhilosophy: "Software delivery is a repeatable, reliable process. Everything from code to infrastructure configuration must be versioned, tested, and deployed through automated pipelines.",
    dotnetApplication: "Designing GitHub Actions and Azure DevOps pipelines for .NET solutions: running `dotnet test`, code coverage gates, Docker build multi-stage images, and deploying to Azure App Service / Cloud Run.",
    keyTakeaways: [
      "The Deployment Pipeline is the central automated validation rail from commit to production.",
      "Build binaries once and promote the exact same immutable artifact across environments.",
      "Keep short-lived feature branches and practice continuous integration (trunk-based development)."
    ],
    externalUrl: "https://www.oreilly.com/library/view/continuous-delivery-reliable/9780321670250/"
  },
  {
    id: "sre-google",
    rank: 19,
    title: "Site Reliability Engineering: How Google Runs Production Systems",
    author: "Betsy Beyer, Chris Jones, Niall Murphy, et al.",
    publisher: "O'Reilly Media",
    edition: "1st Edition",
    category: "Distributed & Cloud",
    isTop5PhotoFeature: false,
    spineColor: "from-blue-950 via-zinc-900 to-black border-blue-400/40",
    accentTextColor: "text-blue-300",
    corePhilosophy: "Treat operations as a software engineering problem: define Service Level Indicators (SLIs), Service Level Objectives (SLOs), error budgets, and blameless postmortems.",
    dotnetApplication: "Instrumenting ASP.NET Core services with OpenTelemetry, Serilog structured logging, Prometheus metrics (`/metrics`), and health endpoints for Kubernetes liveness/readiness probes.",
    keyTakeaways: [
      "SLO-driven engineering: Use Error Budgets to balance feature development velocity with stability.",
      "Eliminate toil: Automate repetitive operational tasks with software.",
      "Conduct blameless postmortems to learn from production incidents without assigning blame."
    ],
    externalUrl: "https://sre.google/sre-book/table-of-contents/"
  },
  {
    id: "pragmatic-programmer",
    rank: 20,
    title: "The Pragmatic Programmer: Your Journey to Mastery",
    author: "David Thomas & Andrew Hunt",
    publisher: "Addison-Wesley",
    edition: "20th Anniversary Edition",
    category: "Testing & Quality",
    isTop5PhotoFeature: false,
    spineColor: "from-neutral-900 via-stone-900 to-black border-amber-500/40",
    accentTextColor: "text-amber-400",
    corePhilosophy: "Core software craftsmanship philosophy: Take responsibility for your work, DRY (Don't Repeat Yourself), Orthogonality, Broken Windows theory, and continuous learning.",
    dotnetApplication: "Everyday programming mindset for .NET developers: writing decoupled code, automating repetitive build steps, mastering command-line tools, and never letting tech debt rot a codebase.",
    keyTakeaways: [
      "DRY (Don't Repeat Yourself): Every piece of knowledge must have a single, unambiguous representation.",
      "Fix 'Broken Windows' immediately: never leave bad code or failing tests unattended.",
      "Orthogonality: Eliminate side effects between unrelated software components."
    ],
    externalUrl: "https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/"
  }
];

interface DotNetBookshelfProps {
  externalCategoryFilter?: string;
  onSelectCategory?: (category: string) => void;
}

export function DotNetBookshelf({ externalCategoryFilter }: DotNetBookshelfProps = {}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeBookId, setActiveBookId] = useState<string>("clean-architecture");

  // Keep internal selectedCategory in sync if external filter changes
  useEffect(() => {
    if (externalCategoryFilter && externalCategoryFilter !== "All") {
      if (externalCategoryFilter === "Architecture") {
        setSelectedCategory("Architecture");
      } else if (externalCategoryFilter === "Clean Code") {
        setSelectedCategory("Testing & Quality");
      } else if (externalCategoryFilter === "Performance Tuning") {
        setSelectedCategory("C# & Internals");
      } else if (externalCategoryFilter === "FinTech APIs") {
        setSelectedCategory("Distributed & Cloud");
      }
    }
  }, [externalCategoryFilter]);

  const categories = ["All", "Top 5 Physical Stack", "Architecture", "C# & Internals", "Testing & Quality", "Patterns & DDD", "Distributed & Cloud"];

  const filteredBooks = topEngineeringBooks.filter(book => {
    let matchesCategory = true;

    if (externalCategoryFilter && externalCategoryFilter !== "All" && selectedCategory === "All") {
      if (externalCategoryFilter === "Architecture") {
        matchesCategory = book.category === "Architecture" || book.category === "Patterns & DDD" || book.id === "clean-architecture";
      } else if (externalCategoryFilter === "Clean Code") {
        matchesCategory = book.category === "Testing & Quality" || book.id === "clean-architecture" || book.id === "head-first-design-patterns" || book.id === "refactoring-fowler" || book.id === "pragmatic-programmer";
      } else if (externalCategoryFilter === "FinTech APIs") {
        matchesCategory = book.category === "Distributed & Cloud" || book.id === "pro-aspnet-core-8" || book.id === "enterprise-integration-patterns" || book.id === "release-it";
      } else if (externalCategoryFilter === "Performance Tuning") {
        matchesCategory = book.category === "C# & Internals" || book.id === "clr-via-csharp" || book.id === "writing-high-performance-dotnet" || book.id === "concurrency-in-csharp" || book.id === "ddia-kleppmann";
      }
    } else {
      matchesCategory =
        selectedCategory === "All" ? true :
        selectedCategory === "Top 5 Physical Stack" ? book.isTop5PhotoFeature :
        book.category === selectedCategory;
    }

    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.corePhilosophy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.dotnetApplication.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const activeBook = topEngineeringBooks.find(b => b.id === activeBookId) || topEngineeringBooks[0];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-zinc-900 via-indigo-950/40 to-zinc-900 border border-indigo-500/30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                Curated Bibliography
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Top 20 Engineering Books for Senior .NET Developers
            </h3>
            <p className="text-sm text-zinc-400 mt-1 max-w-3xl leading-relaxed">
              Featuring the exact <strong>Top 5 physical stack</strong> (Clean Architecture, Building Microservices, Unit Testing, Domain Driven Design, and Head First Design Patterns) plus the canonical reading list that transforms junior developers into enterprise software architects.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/40 px-3 py-1.5">
              20 Handpicked Masterworks
            </Badge>
          </div>
        </div>
      </div>

      {/* The Physical 5-Book Stack Mockup (Directly reflecting the photo!) */}
      <div className="p-6 rounded-2xl bg-zinc-950 border border-zinc-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <h4 className="text-base font-bold text-white">
              The Essential 5-Book Foundation Stack (From Photo)
            </h4>
          </div>
          <Badge className="bg-amber-500/10 text-amber-300 border-amber-500/30 text-xs">
            Physical Bookshelf Edition
          </Badge>
        </div>

        {/* 3D Visual Spine Stack */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          {topEngineeringBooks.filter(b => b.isTop5PhotoFeature).map((book) => {
            const isSelected = activeBookId === book.id;
            return (
              <div
                key={book.id}
                onClick={() => setActiveBookId(book.id)}
                className={`cursor-pointer p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between relative group ${
                  isSelected
                    ? "ring-2 ring-indigo-500 border-indigo-400 shadow-xl shadow-indigo-500/20 scale-[1.02]"
                    : "hover:border-zinc-700 bg-zinc-900/60"
                } ${book.spineColor}`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] opacity-75 font-mono mb-2">
                    <span>Vol. 0{book.rank}</span>
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  </div>
                  <h5 className="font-bold text-sm line-clamp-2 mb-1">
                    {book.title.split(":")[0]}
                  </h5>
                  <p className="text-xs opacity-80">
                    {book.author}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <span className="font-medium opacity-90">{book.publisher.split("/")[0]}</span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-1' : 'group-hover:translate-x-0.5'}`} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900/50 p-4 rounded-2xl border border-zinc-800">
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-thin touch-pan-x" role="tablist" aria-label="Book categories">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs font-semibold whitespace-nowrap transition-all touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                  : "bg-zinc-950 text-zinc-300 hover:text-white hover:bg-zinc-800/80 border border-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
          <input
            type="text"
            aria-label="Search books, authors, or .NET concepts"
            placeholder="Search books, authors, .NET concepts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 min-h-[44px] bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-400"
          />
        </div>
      </div>

      {/* Main Two-Column Layout: Books List & Active Book Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left List of Books */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[750px] overflow-y-auto pr-1">
          {filteredBooks.map((book) => {
            const isSelected = activeBookId === book.id;
            return (
              <div
                key={book.id}
                onClick={() => setActiveBookId(book.id)}
                className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 flex items-start justify-between ${
                  isSelected
                    ? "bg-gradient-to-r from-indigo-950/70 to-zinc-900 border-indigo-500/50 shadow-md"
                    : "bg-zinc-900/40 border-zinc-800/80 hover:bg-zinc-900 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 ${
                    isSelected ? 'bg-indigo-600 text-white' : 'bg-zinc-800 text-zinc-400'
                  }`}>
                    {book.rank}
                  </span>
                  <div>
                    <h5 className={`text-sm font-semibold leading-tight ${isSelected ? 'text-white' : 'text-zinc-200'}`}>
                      {book.title}
                    </h5>
                    <p className="text-xs text-zinc-400 mt-1">
                      {book.author} • <span className="text-zinc-500">{book.publisher}</span>
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="outline" className="text-[10px] bg-zinc-950/70 border-zinc-800 text-zinc-400">
                        {book.category}
                      </Badge>
                      {book.isTop5PhotoFeature && (
                        <Badge className="text-[9px] bg-amber-500/10 text-amber-400 border-amber-500/30">
                          Top 5 Stack
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-indigo-400 translate-x-1' : 'text-zinc-600'}`} />
              </div>
            );
          })}
        </div>

        {/* Right Active Book Deep Dive Card */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBook.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {/* Header Box */}
              <div className="p-6 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-md border border-indigo-500/30 font-bold">
                      Book Rank #{activeBook.rank}
                    </span>
                    <Badge variant="outline" className="text-xs text-zinc-300 border-zinc-700">
                      {activeBook.category}
                    </Badge>
                    {activeBook.edition && (
                      <span className="text-xs text-zinc-500 font-mono">
                        {activeBook.edition}
                      </span>
                    )}
                  </div>

                  <a
                    href={activeBook.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-indigo-300 hover:text-indigo-200 bg-indigo-950/60 border border-indigo-500/30 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <span>Publisher Resource</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div>
                  <h4 className="text-2xl font-bold text-white mb-1.5 leading-snug">
                    {activeBook.title}
                  </h4>
                  <p className="text-sm text-zinc-400">
                    By <strong className="text-zinc-200">{activeBook.author}</strong> • Published by {activeBook.publisher}
                  </p>
                </div>

                {/* Core Philosophy */}
                <div className="p-4 rounded-xl bg-zinc-950/80 border border-zinc-800">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5 flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-indigo-400" /> Core Engineering Philosophy
                  </h5>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {activeBook.corePhilosophy}
                  </p>
                </div>

                {/* How it applies to .NET 8 / C# */}
                <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/40 via-blue-950/30 to-zinc-950 border border-indigo-500/30">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-1.5 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Direct .NET 8 & C# Architecture Mapping
                  </h5>
                  <p className="text-xs text-zinc-200 leading-relaxed font-sans">
                    {activeBook.dotnetApplication}
                  </p>
                </div>

                {/* Key Takeaways */}
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Critical Engineering Takeaways
                  </h5>
                  <div className="space-y-2">
                    {activeBook.keyTakeaways.map((takeaway, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-zinc-950/60 border border-zinc-800 text-xs text-zinc-300 leading-relaxed">
                        <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          ✓
                        </span>
                        <span>{takeaway}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
