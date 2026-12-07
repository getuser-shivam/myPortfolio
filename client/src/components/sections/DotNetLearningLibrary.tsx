/**
 * @file dotnet-learning-library.tsx
 * @description Comprehensive Senior .NET Learning Library & Engineering Reference.
 * Houses 11 progression modules, the top 20 software architecture classics bookshelf,
 * interactive code execution sandbox, and interview preparation suites.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Code2,
  Server,
  Database,
  Terminal,
  Layout,
  ExternalLink,
  ChevronRight,
  Bookmark,
  Search,
  CheckCircle2,
  Copy,
  Check,
  Sparkles,
  Layers,
  Cpu,
  ShieldCheck,
  ArrowRight,
  Building2,
  Play,
  RefreshCw,
  GitBranch,
  Zap,
  Workflow,
  Smartphone,
  Globe,
  AlertCircle,
  Compass
} from "lucide-react";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WaftTechDotNetPrep } from "../dev/WaftTechDotNetPrep";
import { DotNetBookshelf } from "../tools/DotNetBookshelf";
import { DotNetSidebar, DotNetCategory, DOTNET_CATEGORIES } from "../tools/DotNetSidebar";

// Category mappings for each progression module
const stepCategoryMap: Record<string, DotNetCategory[]> = {
  csharp: ["Performance Tuning", "Clean Code"],
  oops: ["Clean Code"],
  solid: ["Clean Code", "Architecture"],
  di: ["Architecture", "Clean Code"],
  patterns: ["Architecture", "Clean Code"],
  webapi: ["FinTech APIs", "Performance Tuning"],
  efcore: ["Performance Tuning", "FinTech APIs"],
  microservices: ["Architecture", "FinTech APIs"],
  sql: ["Performance Tuning", "FinTech APIs"],
  frontend: ["FinTech APIs"],
  devops: ["Architecture", "FinTech APIs"]
};

// The exact priority order based on the Senior .NET Full Stack Interview blueprint:
// Priority 1: C# -> OOPs -> SOLID -> DI -> Design Patterns -> Web API -> EF Core -> Microservices
// Priority 2: SQL -> React/Angular -> Cloud & DevOps

interface RoadmapStep {
  id: string;
  stage: "Priority 1: Core .NET" | "Priority 2: Full Stack & Data";
  order: number;
  title: string;
  tagline: string;
  icon: any;
  color: string;
  border: string;
  badgeBg: string;
  text: string;
  conceptSummary: string;
  interviewTrap: string;
  keyQuestions: {
    q: string;
    a: string;
  }[];
  implementationTitle: string;
  implementationExplanation: string;
  implementationCode: string;
  officialDocs: {
    title: string;
    url: string;
  }[];
}

const roadmapSteps: RoadmapStep[] = [
  {
    id: "csharp",
    stage: "Priority 1: Core .NET",
    order: 1,
    title: "C# 12 & CLR Runtime",
    tagline: "Types, Memory, Span<T>, Async/Await & Pattern Matching",
    icon: Cpu,
    color: "from-blue-600/20 to-indigo-600/5",
    border: "border-blue-500/30",
    badgeBg: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    text: "text-blue-400",
    conceptSummary: "Master value types vs. reference types (stack vs. heap), Garbage Collection generations (Gen 0/1/2 + LOH), ref structs, ReadOnlySpan<T> for zero-allocation memory slicing, and async/await state machine internals.",
    interviewTrap: "Interviewer Trap: Asking 'What is the difference between Task.Run and async/await?' or asking how async/await behaves if you don't await a Task (sync-over-async causing thread pool starvation).",
    keyQuestions: [
      {
        q: "What is the difference between Value Types and Reference Types?",
        a: "Value types (structs, primitives, enums) are allocated on the stack (or inline in objects) and store their data directly. Reference types (classes, strings, delegates) store references on the stack pointing to memory on the managed heap."
      },
      {
        q: "Explain Garbage Collection and why Gen 0/1/2 exist.",
        a: "The generational GC optimizes based on the heuristic that newly created objects die quickly. Gen 0 collects short-lived objects (request buffers); Gen 1 serves as an aging buffer; Gen 2 holds long-lived objects (singletons, caches). Large Object Heap (LOH) holds objects >= 85,000 bytes."
      },
      {
        q: "What is ReadOnlySpan<T> and why is it crucial for high throughput?",
        a: "ReadOnlySpan<T> is a ref struct that provides a type-safe, contiguous view of arbitrary memory (stack, heap, native) without allocating heap objects or copying buffers. It avoids string allocations during parsing."
      }
    ],
    implementationTitle: "High-Performance Zero-Allocation String Parsing with ReadOnlySpan<char>",
    implementationExplanation: "Demonstrating how to parse tokens (like CSV or request header key-values) without creating temporary substrings, eliminating Gen 0 GC pressure.",
    implementationCode: `using System;

public class HighPerformanceParser
{
    // Zero heap allocations: slices memory directly on the stack
    public static (ReadOnlySpan<char> Key, ReadOnlySpan<char> Value) ParseHeader(ReadOnlySpan<char> headerLine)
    {
        int colonIndex = headerLine.IndexOf(':');
        if (colonIndex == -1)
            return (ReadOnlySpan<char>.Empty, ReadOnlySpan<char>.Empty);

        ReadOnlySpan<char> key = headerLine.Slice(0, colonIndex).Trim();
        ReadOnlySpan<char> val = headerLine.Slice(colonIndex + 1).Trim();

        return (key, val);
    }
}

// C# 12 Primary Constructor & Pattern Matching with Records
public record UserAccount(Guid Id, string Username, decimal Balance)
{
    public string GetTierDescription() => this switch
    {
        { Balance: > 1_000_000 } => "Platinum Institutional Tier",
        { Balance: > 100_000 }   => "Gold Wealth Tier",
        _                        => "Standard Retail Tier"
    };
}`,
    officialDocs: [
      { title: "What's new in C# 12", url: "https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-12" },
      { title: "Memory and Span usage guidelines", url: "https://learn.microsoft.com/en-us/dotnet/standard/memory-and-spans/" }
    ]
  },
  {
    id: "oops",
    stage: "Priority 1: Core .NET",
    order: 2,
    title: "OOPs Principles & Composition",
    tagline: "Encapsulation, Polymorphism & 'Favor Composition Over Inheritance'",
    icon: Layers,
    color: "from-cyan-600/20 to-teal-600/5",
    border: "border-cyan-500/30",
    badgeBg: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    text: "text-cyan-400",
    conceptSummary: "Deep dive into Abstraction, Encapsulation, Runtime vs Compile-time Polymorphism (virtual/override vs method overloading), and why modern architecture avoids rigid deep class hierarchies in favor of interface composition.",
    interviewTrap: "Interviewer Trap: Asking 'Why should we prefer composition over inheritance?' and asking what happens when you use 'new' instead of 'override' on a method in a derived class (method shadowing).",
    keyQuestions: [
      {
        q: "Why do enterprise software systems favor composition over inheritance?",
        a: "Inheritance creates tight coupling to the base class implementation details (fragile base class problem) and forces 'is-a' relationships. Composition promotes 'has-a' delegation, makes mocking trivial, and allows behavior swapping at runtime without modifying class hierarchies."
      },
      {
        q: "What is the difference between virtual/override and new (shadowing)?",
        a: "'override' extends the virtual method table (vtable) so the derived method is called even when referenced via a base class pointer. 'new' hides the base method; calling via the base class pointer will invoke the base method, not the derived one."
      }
    ],
    implementationTitle: "Composition via Interface Delegation & Polymorphic Payment Handlers",
    implementationExplanation: "Replacing inheritance with composition so business behavior (fraud check, notification, payment gateway) can be mixed and matched cleanly.",
    implementationCode: `using System;
using System.Threading.Tasks;

public interface IPaymentGateway
{
    Task<bool> ProcessPaymentAsync(decimal amount);
}

public interface INotificationService
{
    Task SendReceiptAsync(string recipient, decimal amount);
}

// Composition: PaymentService HAS-A gateway and HAS-A notification service
// Rather than inheriting from a heavy BasePaymentEngine
public class PaymentService
{
    private readonly IPaymentGateway _gateway;
    private readonly INotificationService _notifier;

    public PaymentService(IPaymentGateway gateway, INotificationService notifier)
    {
        _gateway = gateway;
        _notifier = notifier;
    }

    public async Task<bool> ExecuteOrderAsync(string customerEmail, decimal amount)
    {
        bool success = await _gateway.ProcessPaymentAsync(amount);
        if (success)
        {
            await _notifier.SendReceiptAsync(customerEmail, amount);
        }
        return success;
    }
}`,
    officialDocs: [
      { title: "Polymorphism in C#", url: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/polymorphism" },
      { title: "Interfaces in C#", url: "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/interface" }
    ]
  },
  {
    id: "solid",
    stage: "Priority 1: Core .NET",
    order: 3,
    title: "SOLID Principles in Action",
    tagline: "S.O.L.I.D. Architectural Guidelines with Real Refactoring",
    icon: ShieldCheck,
    color: "from-emerald-600/20 to-green-600/5",
    border: "border-emerald-500/30",
    badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    text: "text-emerald-400",
    conceptSummary: "Single Responsibility (SRP), Open/Closed (OCP), Liskov Substitution (LSP), Interface Segregation (ISP), and Dependency Inversion (DIP). Interviewers will frequently present bad code and say: 'Refactor this code that violates Open/Closed.'",
    interviewTrap: "Interviewer Trap: Conflating Dependency Inversion (the principle) with Dependency Injection (the technique) or Inversion of Control (the framework pattern).",
    keyQuestions: [
      {
        q: "How do you identify an Open/Closed Principle violation?",
        a: "Whenever you need to add a new business feature (e.g., a new discount type or new payment gateway) and you are forced to edit an existing method with switch/if-else chains, you are violating OCP. The code should be open for extension (add a new class) but closed for modification."
      },
      {
        q: "What is the Liskov Substitution Principle (LSP)?",
        a: "Objects of a superclass should be replaceable with objects of its subclasses without breaking application correctness. Violations include throwing NotImplementedException in derived classes or altering expected invariants."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: Refactoring OCP Violation to Strategy Pattern",
    implementationExplanation: "Watch how a brittle switch-case (violating OCP) is refactored into extensible strategy classes registered in .NET.",
    implementationCode: `// ❌ BAD: Violates Open/Closed Principle (Must modify this class for every new discount)
/*
public class BadDiscountCalculator {
    public decimal Calculate(string customerType, decimal amount) {
        if (customerType == "Regular") return amount * 0.95m;
        if (customerType == "VIP") return amount * 0.85m;
        // Adding "Corporate" requires editing this method!
        return amount;
    }
}
*/

// ✅ REFACTORED: OCP Compliant via Strategy Pattern
public interface IDiscountStrategy
{
    string CustomerType { get; }
    decimal ApplyDiscount(decimal amount);
}

public class VipDiscountStrategy : IDiscountStrategy
{
    public string CustomerType => "VIP";
    public decimal ApplyDiscount(decimal amount) => amount * 0.85m;
}

public class CorporateDiscountStrategy : IDiscountStrategy
{
    public string CustomerType => "Corporate";
    public decimal ApplyDiscount(decimal amount) => amount * 0.80m;
}

public class DiscountService
{
    private readonly IEnumerable<IDiscountStrategy> _strategies;

    public DiscountService(IEnumerable<IDiscountStrategy> strategies)
    {
        _strategies = strategies;
    }

    public decimal Calculate(string customerType, decimal amount)
    {
        var strategy = _strategies.FirstOrDefault(s => s.CustomerType == customerType);
        return strategy != null ? strategy.ApplyDiscount(amount) : amount;
    }
}`,
    officialDocs: [
      { title: "Architectural Principles in .NET", url: "https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles" }
    ]
  },
  {
    id: "di",
    stage: "Priority 1: Core .NET",
    order: 4,
    title: "Dependency Injection (DI)",
    tagline: "Lifecycles, Captive Dependencies & Building a Mini DI Container",
    icon: Workflow,
    color: "from-amber-600/20 to-yellow-600/5",
    border: "border-amber-500/30",
    badgeBg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    text: "text-amber-400",
    conceptSummary: "Transient (new instance per resolution), Scoped (single instance per HTTP request scope), and Singleton (single instance for application lifetime). Understand Captive Dependencies (e.g. injecting a Scoped DbContext into a Singleton service) and ServiceProvider resolution.",
    interviewTrap: "Interviewer Escalation: 'What is Dependency Injection?' → Candidate answers definition. → Interviewer follows: 'Now open the editor and show me how you would build a lightweight DI container from scratch without Microsoft.Extensions.DependencyInjection.'",
    keyQuestions: [
      {
        q: "What is a 'Captive Dependency' and why is it dangerous in ASP.NET Core?",
        a: "A captive dependency occurs when a service with a longer lifetime holds a dependency with a shorter lifetime (e.g., a Singleton service injecting a Scoped DbContext). The DbContext is never disposed, causing memory leaks, stale cached entities, and multi-threaded concurrency crashes."
      },
      {
        q: "What is the difference between IServiceCollection and IServiceProvider?",
        a: "IServiceCollection is the registration blueprint (a list of ServiceDescriptor objects). Once BuildServiceProvider() is called, the immutable IServiceProvider is instantiated to resolve dependencies at runtime."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: Mini DI Container Built from Scratch in C#",
    implementationExplanation: "A working, reflection-based mini IoC container illustrating how ServiceCollection and ServiceProvider resolve constructors recursively.",
    implementationCode: `using System;
using System.Collections.Generic;
using System.Linq;
using System.Reflection;

public enum ServiceLifetime { Transient, Singleton }

public class MiniDiContainer
{
    private readonly Dictionary<Type, (Type ImplementationType, ServiceLifetime Lifetime)> _registrations = new();
    private readonly Dictionary<Type, object> _singletonInstances = new();

    public void Register<TInterface, TImplementation>(ServiceLifetime lifetime)
    {
        _registrations[typeof(TInterface)] = (typeof(TImplementation), lifetime);
    }

    public TInterface Resolve<TInterface>()
    {
        return (TInterface)Resolve(typeof(TInterface));
    }

    private object Resolve(Type serviceType)
    {
        if (!_registrations.TryGetValue(serviceType, out var registration))
            throw new InvalidOperationException($"Service of type {serviceType.Name} not registered.");

        if (registration.Lifetime == ServiceLifetime.Singleton && _singletonInstances.TryGetValue(serviceType, out var existing))
            return existing;

        // Constructor Injection via Reflection: pick the first public constructor
        ConstructorInfo constructor = registration.ImplementationType.GetConstructors().First();
        ParameterInfo[] parameters = constructor.GetParameters();

        // Recursively resolve all constructor arguments
        object[] args = parameters.Select(p => Resolve(p.ParameterType)).ToArray();
        object instance = Activator.CreateInstance(registration.ImplementationType, args)!;

        if (registration.Lifetime == ServiceLifetime.Singleton)
            _singletonInstances[serviceType] = instance;

        return instance;
    }
}`,
    officialDocs: [
      { title: "Dependency injection in ASP.NET Core", url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/dependency-injection" }
    ]
  },
  {
    id: "patterns",
    stage: "Priority 1: Core .NET",
    order: 5,
    title: "Design Patterns & CQRS",
    tagline: "Repository, Unit of Work, Factory, MediatR & Pipeline Behaviors",
    icon: GitBranch,
    color: "from-purple-600/20 to-pink-600/5",
    border: "border-purple-500/30",
    badgeBg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    text: "text-purple-400",
    conceptSummary: "Gang of Four (GoF) patterns applied to .NET enterprise architectures: Repository & Unit of Work, Factory, Strategy, Decorator. Command Query Responsibility Segregation (CQRS) with MediatR pipeline behaviors for cross-cutting logging, validation, and transaction handling.",
    interviewTrap: "Interviewer Trap: Asking 'Is the Repository Pattern redundant if we are already using Entity Framework Core?' Answer: EF Core's DbContext is already a Unit of Work and DbSet is already a Repository. Adding a generic IRepository<T> often creates an anti-pattern unless it encapsulates business queries or isolates database engines.",
    keyQuestions: [
      {
        q: "What is CQRS and what problem does it solve?",
        a: "CQRS separates read models (Queries) from write models (Commands). Reads can bypass complex domain logic and use fast read-only Dapper/EF projections, while writes enforce invariants, validation, and domain events."
      },
      {
        q: "How does MediatR IPipelineBehavior work?",
        a: "It acts like ASP.NET Core middleware but for application commands and queries. You can intercept every request to run FluentValidation, log execution duration, or begin an ambient database transaction."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: MediatR Command + Pipeline Validation Behavior",
    implementationExplanation: "A full CQRS Command, Handler, and generic Pipeline Behavior in modern C#.",
    implementationCode: `using System.Threading;
using System.Threading.Tasks;
using MediatR;

// 1. The Command
public record CreateAccountCommand(string HolderName, decimal InitialDeposit) : IRequest<Guid>;

// 2. The Command Handler
public class CreateAccountHandler : IRequestHandler<CreateAccountCommand, Guid>
{
    private readonly AppDbContext _context;

    public CreateAccountHandler(AppDbContext context) => _context = context;

    public async Task<Guid> Handle(CreateAccountCommand command, CancellationToken ct)
    {
        var account = new Account(Guid.NewGuid(), command.HolderName, command.InitialDeposit);
        _context.Accounts.Add(account);
        await _context.SaveChangesAsync(ct);
        return account.Id;
    }
}

// 3. MediatR Pipeline Behavior (Logging & Performance Interceptor)
public class LoggingBehavior<TRequest, TResponse> : IPipelineBehavior<TRequest, TResponse>
    where TRequest : notnull
{
    private readonly ILogger<LoggingBehavior<TRequest, TResponse>> _logger;

    public LoggingBehavior(ILogger<LoggingBehavior<TRequest, TResponse>> logger) => _logger = logger;

    public async Task<TResponse> Handle(TRequest request, RequestHandlerDelegate<TResponse> next, CancellationToken ct)
    {
        _logger.LogInformation("Handling command {CommandName}", typeof(TRequest).Name);
        var response = await next();
        _logger.LogInformation("Command {CommandName} completed successfully", typeof(TRequest).Name);
        return response;
    }
}`,
    officialDocs: [
      { title: "CQRS pattern in Azure Architecture Center", url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs" },
      { title: "MediatR GitHub Wiki", url: "https://github.com/jbogard/MediatR/wiki" }
    ]
  },
  {
    id: "webapi",
    stage: "Priority 1: Core .NET",
    order: 6,
    title: "ASP.NET Core Web API",
    tagline: "Middleware Pipeline, Minimal APIs, Filters & Global Exception Handling",
    icon: Layout,
    color: "from-rose-600/20 to-red-600/5",
    border: "border-rose-500/30",
    badgeBg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    text: "text-rose-400",
    conceptSummary: "The request-response pipeline: Kestrel -> Middleware delegates -> Routing -> Authentication -> Authorization -> Action Filters -> Controller/Minimal API -> Result. Master .NET 8's native IExceptionHandler and ProblemDetails (RFC 7807).",
    interviewTrap: "Interviewer Trap: Asking why middleware order matters (e.g. placing UseAuthorization before UseAuthentication will result in 401/403 failures because the identity has not been established yet).",
    keyQuestions: [
      {
        q: "What is the difference between Controllers and Minimal APIs in .NET 8?",
        a: "Controllers use reflection-heavy action invokers with model binders and filter attributes. Minimal APIs map routes directly to delegates (lambdas) with compile-time source generators, reducing memory footprint and offering 3-4x faster cold-start and throughput."
      },
      {
        q: "How do you handle unhandled exceptions globally in modern .NET 8?",
        a: "Implement the IExceptionHandler interface, register it via builder.Services.AddExceptionHandler<GlobalExceptionHandler>(), and call app.UseExceptionHandler(). Return structured RFC 7807 ProblemDetails responses."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: Custom Exception Handler & Latency Middleware",
    implementationExplanation: "Writing a native .NET 8 IExceptionHandler returning RFC 7807 ProblemDetails plus a custom execution-time telemetry middleware.",
    implementationCode: `using System.Diagnostics;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

// 1. Custom Telemetry Middleware
public class RequestTimingMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<RequestTimingMiddleware> _logger;

    public RequestTimingMiddleware(RequestDelegate next, ILogger<RequestTimingMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        var sw = Stopwatch.StartNew();
        context.Response.OnStarting(() => {
            sw.Stop();
            context.Response.Headers["X-Response-Time-Ms"] = sw.ElapsedMilliseconds.ToString();
            return Task.CompletedTask;
        });

        await _next(context);
    }
}

// 2. .NET 8 Native IExceptionHandler
public class GlobalExceptionHandler : IExceptionHandler
{
    private readonly ILogger<GlobalExceptionHandler> _logger;

    public GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) => _logger = logger;

    public async ValueTask<bool> TryHandleAsync(HttpContext context, Exception ex, CancellationToken ct)
    {
        _logger.LogError(ex, "An unhandled exception occurred: {Message}", ex.Message);

        var problemDetails = new ProblemDetails
        {
            Status = StatusCodes.Status500InternalServerError,
            Title = "Server Error",
            Detail = ex.Message,
            Instance = context.Request.Path
        };

        context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        await context.Response.WriteAsJsonAsync(problemDetails, ct);
        return true;
    }
}`,
    officialDocs: [
      { title: "ASP.NET Core Middleware", url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/middleware/" },
      { title: "Error handling in ASP.NET Core", url: "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling" }
    ]
  },
  {
    id: "efcore",
    stage: "Priority 1: Core .NET",
    order: 7,
    title: "Entity Framework Core 8",
    tagline: "Change Tracker, AsNoTracking, N+1 Problem & High-Performance LINQ",
    icon: Database,
    color: "from-teal-600/20 to-emerald-600/5",
    border: "border-teal-500/30",
    badgeBg: "bg-teal-500/10 text-teal-400 border-teal-500/20",
    text: "text-teal-400",
    conceptSummary: "Master DbContext lifecycle, the Change Tracker snapshot overhead, AsNoTracking() for read queries, Eager Loading (.Include()) vs Explicit vs Lazy Loading, solving the Cartesian explosion with AsSplitQuery(), and avoiding the disastrous N+1 query trap.",
    interviewTrap: "Interviewer Escalation: 'What causes the N+1 problem in EF Core and how do you prevent it?' Followed by: 'Write a LINQ projection query that retrieves parent and child data in a single optimized SQL query.'",
    keyQuestions: [
      {
        q: "What is the N+1 query problem and how do you fix it?",
        a: "It occurs when a query fetches N parent records, and looping through them triggers 1 separate database query for each child navigation property (resulting in 1 + N queries). Fix it by using Eager Loading (.Include()), projection (.Select()), or disabling lazy loading."
      },
      {
        q: "Why should read-only queries always use .AsNoTracking()?",
        a: "By default, EF Core creates snapshot copies of retrieved entities in its Change Tracker. For read-only endpoints, .AsNoTracking() skips snapshot generation, decreasing memory usage by up to 50% and executing queries 2x faster."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: Zero N+1 Projection & Split Query in EF Core 8",
    implementationExplanation: "Using .AsNoTracking(), .Select() projection for tailored SQL columns, and .AsSplitQuery() to prevent duplicate joins.",
    implementationCode: `using Microsoft.EntityFrameworkCore;

public class OrderRepository
{
    private readonly AppDbContext _db;

    public OrderRepository(AppDbContext db) => _db = db;

    // High performance query: No tracking, specific column projection, split query
    public async Task<List<OrderSummaryDto>> GetRecentOrdersAsync(Guid customerId)
    {
        return await _db.Orders
            .AsNoTracking()
            .Where(o => o.CustomerId == customerId && o.Status == OrderStatus.Completed)
            .OrderByDescending(o => o.CreatedAtUtc)
            .Take(20)
            .AsSplitQuery() // Prevents cartesian explosion when joining multiple collections
            .Select(o => new OrderSummaryDto
            {
                OrderId = o.Id,
                OrderNumber = o.OrderNumber,
                TotalAmount = o.TotalAmount,
                ItemCount = o.Items.Count,
                ItemNames = o.Items.Select(i => i.ProductName).ToList()
            })
            .ToListAsync();
    }
}`,
    officialDocs: [
      { title: "Performance considerations in EF Core", url: "https://learn.microsoft.com/en-us/ef/core/performance/" },
      { title: "Change tracking in EF Core", url: "https://learn.microsoft.com/en-us/ef/core/change-tracking/" }
    ]
  },
  {
    id: "microservices",
    stage: "Priority 1: Core .NET",
    order: 8,
    title: "Microservices & Distributed Systems",
    tagline: "API Gateways (YARP), RabbitMQ Event Bus & Polly Resiliency",
    icon: Zap,
    color: "from-violet-600/20 to-purple-600/5",
    border: "border-violet-500/30",
    badgeBg: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    text: "text-violet-400",
    conceptSummary: "Microservice boundaries, API Gateways (YARP / Ocelot), asynchronous messaging using RabbitMQ / MassTransit, Distributed Caching with Three-tier Architecture, and Fault Tolerance using Polly (Circuit Breaker, Retries with Jitter, Timeout).",
    interviewTrap: "Interviewer Trap: Asking 'How do you handle distributed transactions across microservices?' Candidate must explain why 2-Phase Commit (2PC) is an anti-pattern in distributed systems and explain the Saga Pattern (Choreography vs Orchestration) with compensating transactions.",
    keyQuestions: [
      {
        q: "What is the Circuit Breaker pattern and why is it used?",
        a: "When a downstream service is failing, continuing to send requests exhausts thread pool resources and cascades failures. A Circuit Breaker trips after a threshold of failures (Open), fast-failing calls immediately, then periodically tests recovery (Half-Open) before closing."
      },
      {
        q: "What is the difference between Synchronous (HTTP/gRPC) and Asynchronous (Message Broker) communication?",
        a: "HTTP/gRPC requires both services to be online simultaneously and creates runtime coupling. Message Brokers (RabbitMQ/Kafka) provide temporal decoupling: messages persist in queues until workers consume them, enabling horizontal scaling and spike absorption."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: Polly Resilient HTTP Pipeline with Circuit Breaker",
    implementationExplanation: "Configuring Microsoft.Extensions.Http.Resilience with exponential backoff retry and circuit breaker in Program.cs.",
    implementationCode: `using System;
using System.Net.Http;
using Microsoft.Extensions.DependencyInjection;
using Polly;
using Polly.CircuitBreaker;
using Polly.Retry;

public static class ResilienceExtensions
{
    public static IServiceCollection AddResilientFintechClient(this IServiceCollection services)
    {
        services.AddHttpClient("PaymentGatewayClient", client =>
        {
            client.BaseAddress = new Uri("https://api.paymentrail.com/v1/");
            client.Timeout = TimeSpan.FromSeconds(10);
        })
        .AddStandardResilienceHandler(options =>
        {
            // 1. Exponential Backoff with Jitter (3 retries)
            options.Retry.MaxRetryAttempts = 3;
            options.Retry.BackoffType = DelayBackoffType.Exponential;
            options.Retry.Delay = TimeSpan.FromSeconds(1);

            // 2. Circuit Breaker: break after 50% failure rate over 30s
            options.CircuitBreaker.FailureRatio = 0.5;
            options.CircuitBreaker.SamplingDuration = TimeSpan.FromSeconds(30);
            options.CircuitBreaker.BreakDuration = TimeSpan.FromSeconds(15);
        });

        return services;
    }
}`,
    officialDocs: [
      { title: "Building resilient HTTP services with .NET 8", url: "https://learn.microsoft.com/en-us/dotnet/core/resilience/http-resilience" },
      { title: "Microservices architecture guidance", url: "https://dotnet.microsoft.com/en-us/architecture/microservices/" }
    ]
  },
  {
    id: "sql",
    stage: "Priority 2: Full Stack & Data",
    order: 9,
    title: "SQL Server & T-SQL Tuning",
    tagline: "Clustered vs Non-Clustered Indexes, Execution Plans & Deadlocks",
    icon: Database,
    color: "from-emerald-600/20 to-teal-600/5",
    border: "border-emerald-500/30",
    badgeBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    text: "text-emerald-400",
    conceptSummary: "B-Tree index architecture, Clustered Index (physical table ordering) vs Non-Clustered Index (pointers to clustered key/RID), Covering Indexes with INCLUDE, Index Seek vs Index Scan, ACID transaction properties, and Deadlock resolution.",
    interviewTrap: "Interviewer Trap: Asking 'Why would adding an index ever slow down queries?' (Indexes incur write penalties on INSERT/UPDATE/DELETE and fragmented non-clustered indexes can cause excessive page splits).",
    keyQuestions: [
      {
        q: "What is the difference between an Index Seek and an Index Scan?",
        a: "An Index Seek navigates the B-Tree root/intermediate nodes directly to the leaf node matching the predicate (O(log N)). An Index Scan scans through every page of the leaf level (O(N)), signaling missing or non-sargable predicates."
      },
      {
        q: "What makes a query predicate 'Non-Sargable'?",
        a: "Applying functions or type conversions to indexed columns (e.g. WHERE YEAR(CreatedDate) = 2026 or WHERE UPPER(Email) = 'TEST'). The SQL engine cannot use the B-Tree index seek and falls back to a full scan."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: Sargable Query Refactoring & Covering Index",
    implementationExplanation: "Rewriting non-sargable T-SQL and defining a covering index with INCLUDE columns.",
    implementationCode: `-- ❌ NON-SARGABLE: Functions on indexed columns force Table Scan
-- SELECT OrderId, TotalAmount FROM Orders WHERE YEAR(OrderDate) = 2026;

-- ✅ SARGABLE REFACTOR: Enables B-Tree Index Seek
SELECT OrderId, TotalAmount 
FROM Orders 
WHERE OrderDate >= '2026-01-01' AND OrderDate < '2027-01-01';

-- Enterprise Covering Index: Clustered key + Filter + Included payload
CREATE NONCLUSTERED INDEX IX_Orders_CustomerId_Status_Date
ON dbo.Orders (CustomerId, Status, OrderDate DESC)
INCLUDE (TotalAmount, TaxAmount, OrderNumber)
WITH (FILLFACTOR = 90, ONLINE = ON);`,
    officialDocs: [
      { title: "SQL Server Index Architecture and Design Guide", url: "https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide" }
    ]
  },
  {
    id: "frontend",
    stage: "Priority 2: Full Stack & Data",
    order: 10,
    title: "React / Angular & Full Stack Integration",
    tagline: "TypeScript DTOs, React Query Caching & JWT Interceptors",
    icon: Smartphone,
    color: "from-sky-600/20 to-blue-600/5",
    border: "border-sky-500/30",
    badgeBg: "bg-sky-500/10 text-sky-400 border-sky-500/20",
    text: "text-sky-400",
    conceptSummary: "Connecting modern frontends to ASP.NET Core APIs: TypeScript contracts matching C# DTOs, Axios / Fetch interceptors attaching Bearer tokens, React Query (TanStack Query) caching & optimistic updates, and CORS configuration.",
    interviewTrap: "Interviewer Trap: Asking how to handle JWT expiration silently (implementing Refresh Token rotation via HTTP-only secure cookies vs localStorage).",
    keyQuestions: [
      {
        q: "Where should JWT tokens be stored in the browser?",
        a: "Storing access tokens in localStorage exposes them to XSS attacks. The industry standard is storing refresh tokens in HttpOnly, SameSite=Strict secure cookies, while holding short-lived access tokens in memory (React state)."
      },
      {
        q: "How do you handle Cross-Origin Resource Sharing (CORS) in ASP.NET Core?",
        a: "Configure app.UseCors() in Program.cs between UseRouting() and UseAuthentication(). Specify WithOrigins() explicitly rather than AllowAnyOrigin() when AllowCredentials() is enabled."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: Typed React Query Hook Interfacing ASP.NET API",
    implementationExplanation: "A full TypeScript custom hook that talks to the .NET Web API with error handling and optimistic cache updates.",
    implementationCode: `import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Matching the C# OrderSummaryDto contract
export interface OrderSummaryDto {
  orderId: string;
  orderNumber: string;
  totalAmount: number;
  itemCount: number;
  itemNames: string[];
}

export function useCustomerOrders(customerId: string) {
  const queryClient = useQueryClient();

  // Automatic caching, background revalidation & deduplication
  const ordersQuery = useQuery<OrderSummaryDto[]>({
    queryKey: ['orders', customerId],
    queryFn: async () => {
      const response = await fetch(\`/api/orders?customerId=\${customerId}\`, {
        headers: {
          'Authorization': \`Bearer \${sessionStorage.getItem('access_token')}\`,
          'Content-Type': 'application/json'
        }
      });
      if (!response.ok) throw new Error('Failed to fetch orders');
      return response.json();
    },
    staleTime: 1000 * 60 * 5 // 5 minutes fresh
  });

  return { ...ordersQuery };
}`,
    officialDocs: [
      { title: "React official docs", url: "https://react.dev" },
      { title: "TanStack Query docs", url: "https://tanstack.com/query/latest" }
    ]
  },
  {
    id: "devops",
    stage: "Priority 2: Full Stack & Data",
    order: 11,
    title: "Docker, Cloud & Background Tasks",
    tagline: "Multi-Stage Dockerfiles, Hangfire Orchestration & Three-tier Architecture Cache",
    icon: Terminal,
    color: "from-orange-600/20 to-amber-600/5",
    border: "border-orange-500/30",
    badgeBg: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    text: "text-orange-400",
    conceptSummary: "Containerizing ASP.NET Core apps with multi-stage Docker builds (reducing image size from 800MB to 120MB with chiseled Ubuntu/Alpine), distributed background task processing with Hangfire, and Three-tier Architecture distributed locks for idempotency.",
    interviewTrap: "Interviewer Trap: Asking why you shouldn't run background tasks via Task.Run() inside an ASP.NET Core Web API (IIS/Kestrel app pool recycling will kill running threads without warning; use IHostedService, BackgroundService, or Hangfire).",
    keyQuestions: [
      {
        q: "Why use Multi-Stage Docker builds for .NET?",
        a: "The .NET SDK is heavy (~800MB) with compilers and build tools. Multi-stage builds compile in the SDK container, then copy only the published binaries to an ASP.NET runtime image (~120MB), dramatically shrinking image size and attack surface."
      },
      {
        q: "How does Hangfire guarantee job execution?",
        a: "Hangfire persists jobs in SQL Server or Three-tier Architecture. If a server crashes midway, the job remains in the persistent storage and is picked up by another worker instance with automatic retry and exponential backoff."
      }
    ],
    implementationTitle: "Show Me How You'd Implement It: Production Multi-Stage Dockerfile for .NET 8",
    implementationExplanation: "A production Dockerfile using non-root user and minimal ASP.NET 8 runtime.",
    implementationCode: `# Build Stage: Compiles source code
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["MyApi/MyApi.csproj", "MyApi/"]
RUN dotnet restore "MyApi/MyApi.csproj"

COPY . .
WORKDIR "/src/MyApi"
RUN dotnet publish "MyApi.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime Stage: Ultra-lightweight and secure
FROM mcr.microsoft.com/dotnet/aspnet:8.0-alpine AS final
WORKDIR /app
EXPOSE 8080

# Run as non-root user for container security
USER app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "MyApi.dll"]`,
    officialDocs: [
      { title: "Containerize a .NET app", url: "https://learn.microsoft.com/en-us/dotnet/core/docker/build-container" },
      { title: "Hangfire official documentation", url: "https://docs.hangfire.io/" }
    ]
  }
];

export default function DotNetLearningLibrary() {
  const [mainTab, setMainTab] = useState<"bookshelf" | "roadmap" | "wafttech">("roadmap");
  const [selectedCategory, setSelectedCategory] = useState<DotNetCategory>("All");
  const [activeStepId, setActiveStepId] = useState<string>("csharp");
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [showWaftTechModal, setShowWaftTechModal] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"implementation" | "interview">("implementation");

  const filteredSteps = roadmapSteps.filter(step => {
    const matchesCategory =
      selectedCategory === "All" ||
      (stepCategoryMap[step.id] && stepCategoryMap[step.id].includes(selectedCategory));

    const matchesSearch =
      step.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      step.tagline.toLowerCase().includes(searchFilter.toLowerCase()) ||
      step.conceptSummary.toLowerCase().includes(searchFilter.toLowerCase());

    return Boolean(matchesCategory && matchesSearch);
  });

  // Keep activeStepId synced if filteredSteps changes
  useEffect(() => {
    if (filteredSteps.length > 0 && !filteredSteps.some(s => s.id === activeStepId)) {
      setActiveStepId(filteredSteps[0].id);
    }
  }, [selectedCategory, searchFilter]);

  const currentStep = roadmapSteps.find(s => s.id === activeStepId) || filteredSteps[0] || roadmapSteps[0];
  const activeCategoryMeta = DOTNET_CATEGORIES.find((c: any) => c.id === selectedCategory);

  const handleCopy = (codeText: string) => {
    navigator.clipboard.writeText(codeText);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="dotnet-library" className="py-20 relative bg-background border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-10"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Senior .NET Full Stack Interview Blueprint</span>
          </motion.div>

          <motion.h2 className="text-3xl sm:text-4xl md:text-5xl font-outfit font-bold tracking-tight text-zinc-100 mb-4" variants={fadeInUp}>
            .NET Learning Library & Interview Roadmap
          </motion.h2>

          <motion.p className="text-base sm:text-lg text-zinc-400 max-w-3xl mx-auto leading-relaxed" variants={fadeInUp}>
            Curated engineering resources, top literature, and targeted category navigation for Architecture, Clean Code, FinTech APIs, and Performance Tuning.
          </motion.p>
        </motion.div>

        {/* 2-Column Responsive Layout with Dedicated Category Sidebar */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Column: Category Sidebar Navigation Menu */}
          <DotNetSidebar
            selectedCategory={selectedCategory}
            onSelectCategory={(cat: DotNetCategory) => {
              setSelectedCategory(cat);
              if (mainTab === "wafttech") {
                setMainTab("roadmap");
              }
            }}
            activeView={mainTab}
            onSelectView={setMainTab}
            searchQuery={searchFilter}
            onSearchChange={setSearchFilter}
            matchingCount={filteredSteps.length}
          />

          {/* Right Column: Main Content Canvas */}
          <div className="flex-1 min-w-0 w-full space-y-6">
            {/* Mobile Category Quick Bar (<lg) */}
            <div className="lg:hidden flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
              {DOTNET_CATEGORIES.map((cat: any) => {
                const Icon = cat.icon;
                const isSelected = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      if (mainTab === "wafttech") setMainTab("roadmap");
                    }}
                    className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/20"
                        : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Category Focus Spotlight (when category is selected) */}
            {selectedCategory !== "All" && activeCategoryMeta && (
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-zinc-900 via-indigo-950/40 to-zinc-900 border border-indigo-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0">
                    <activeCategoryMeta.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        Category: {activeCategoryMeta.name}
                      </h3>
                      <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 text-[10px]">
                        {filteredSteps.length} Modules in Category
                      </Badge>
                    </div>
                    <p className="text-xs text-zinc-300 mt-0.5">
                      {activeCategoryMeta.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {mainTab !== "roadmap" && (
                    <Button
                      size="sm"
                      onClick={() => setMainTab("roadmap")}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-1.5 rounded-xl"
                    >
                      View Roadmap ({filteredSteps.length})
                    </Button>
                  )}
                  {mainTab !== "bookshelf" && (
                    <Button
                      size="sm"
                      onClick={() => setMainTab("bookshelf")}
                      variant="outline"
                      className="border-zinc-700 bg-zinc-900/80 text-zinc-300 hover:text-white text-xs px-3 py-1.5 rounded-xl"
                    >
                      View Books ({activeCategoryMeta.bookCount})
                    </Button>
                  )}
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className="text-xs text-zinc-400 hover:text-zinc-200 underline underline-offset-2 px-2 py-1"
                  >
                    Reset Filter
                  </button>
                </div>
              </div>
            )}

            {/* View Switcher Top Bar */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-zinc-800/80">
              <div className="inline-flex p-1 rounded-xl bg-zinc-900/90 border border-zinc-800 shadow-md flex-wrap gap-1">
                <button
                  onClick={() => setMainTab("roadmap")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    mainTab === "roadmap"
                      ? "bg-indigo-600 text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Roadmap ({filteredSteps.length})</span>
                </button>

                <button
                  onClick={() => setMainTab("bookshelf")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    mainTab === "bookshelf"
                      ? "bg-indigo-600 text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Top 20 Books</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Photo Stack
                  </span>
                </button>

                <button
                  onClick={() => setMainTab("wafttech")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    mainTab === "wafttech"
                      ? "bg-indigo-600 text-white shadow"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>WaftTech Hub & Sandbox</span>
                </button>
              </div>

              {searchFilter && (
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span>Filtered by "{searchFilter}"</span>
                  <button
                    onClick={() => setSearchFilter("")}
                    className="text-indigo-400 hover:text-indigo-300 underline"
                  >
                    Clear
                  </button>
                </div>
              )}
            </div>

            {/* View 1: Top 20 Engineering Books (.NET Bookshelf) */}
            {mainTab === "bookshelf" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
              >
                <DotNetBookshelf externalCategoryFilter={selectedCategory} />
              </motion.div>
            )}

            {/* View 2: WaftTech Technology Lalitpur Suite */}
            {mainTab === "wafttech" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
                className="p-6 rounded-2xl bg-zinc-950/90 border border-indigo-500/30 shadow-2xl"
              >
                <WaftTechDotNetPrep />
              </motion.div>
            )}

            {/* View 3: Interview Priority Roadmap */}
            {mainTab === "roadmap" && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15 }}
              >
            {/* Target Company Banner: WaftTech Technology Lalitpur Quick Launcher */}
            <div className="mb-10 p-5 rounded-2xl bg-gradient-to-r from-indigo-950/80 via-blue-950/50 to-zinc-900 border border-indigo-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-500/20 rounded-xl border border-indigo-500/40 text-indigo-400">
                  <Building2 className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-white">Target Company: WaftTech Technology Lalitpur</h3>
                    <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-[10px]">
                      Active Preparation Hub
                    </Badge>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                    Targeting their ASP.NET Core Web API, C# and SQL Server stack with tailored interview questions & live C# sandbox.
                  </p>
                </div>
              </div>
              <Button
                onClick={() => setMainTab("wafttech")}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2 rounded-xl shrink-0 flex items-center gap-2"
              >
                <span>Open WaftTech Interview & Sandbox</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

        {/* Embedded WaftTech Suite (Collapsible) */}
        <AnimatePresence>
          {showWaftTechModal && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12 overflow-hidden border border-indigo-500/30 rounded-2xl p-6 bg-zinc-950/90 shadow-2xl"
            >
              <WaftTechDotNetPrep />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Priority 1 & Priority 2 Interactive Roadmap Path Stepper */}
        <div className="mb-8 bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Step-by-Step Priority Progression
              </span>
            </div>

            {/* Quick Filter Search */}
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Filter by concept (e.g. DI, SOLID, EF)..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Stepper Scroll Container */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
            {filteredSteps.length === 0 ? (
              <div className="text-xs text-zinc-400 py-2 flex items-center gap-2">
                <span>No modules found for current filters.</span>
                <button
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchFilter("");
                  }}
                  className="text-indigo-400 hover:text-indigo-300 underline font-medium"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              filteredSteps.map((step, idx) => {
                const isActive = step.id === activeStepId;
                const isPriority1 = step.stage === "Priority 1: Core .NET";

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStepId(step.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all duration-200 border ${
                      isActive
                        ? `bg-indigo-600 text-white border-indigo-400 shadow-lg shadow-indigo-600/30 scale-[1.02]`
                        : isPriority1
                        ? `bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900`
                        : `bg-zinc-950/60 text-zinc-400 border-zinc-800/60 hover:border-zinc-700 hover:bg-zinc-900`
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isActive ? 'bg-white text-indigo-600' : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      {step.order}
                    </span>
                    <span>{step.title.split(' ')[0]}</span>
                    {idx < filteredSteps.length - 1 && (
                      <ArrowRight className="w-3 h-3 text-zinc-600 ml-1" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Main Content Showcase: Current Step Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Stage Selector Cards */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-semibold text-zinc-400 px-1 mb-2 flex items-center justify-between">
              <span>Roadmap Modules ({filteredSteps.length})</span>
              <span className="text-[10px] text-zinc-500">Click to inspect</span>
            </div>

            <div className="space-y-2 max-h-[750px] overflow-y-auto pr-1">
              {filteredSteps.map((step) => {
                const isSelected = step.id === activeStepId;
                const IconComponent = step.icon;

                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveStepId(step.id)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 flex items-start justify-between ${
                      isSelected
                        ? `bg-gradient-to-r ${step.color} ${step.border} shadow-md`
                        : 'bg-zinc-900/40 border-zinc-800/80 hover:bg-zinc-900 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-lg ${step.badgeBg} shrink-0 mt-0.5`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-zinc-500">#{step.order}</span>
                          <h4 className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-zinc-200'}`}>
                            {step.title}
                          </h4>
                        </div>
                        <p className="text-[11px] text-zinc-400 mt-1 line-clamp-1 leading-normal">
                          {step.tagline}
                        </p>
                        {/* Category Badges */}
                        <div className="flex items-center gap-1 flex-wrap mt-2">
                          {stepCategoryMap[step.id]?.map((cat) => (
                            <span
                              key={cat}
                              className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                                selectedCategory === cat
                                  ? "bg-indigo-500/30 text-indigo-200 border border-indigo-500/40"
                                  : "bg-zinc-800/80 text-zinc-400"
                              }`}
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'text-indigo-400 translate-x-1' : 'text-zinc-600'}`} />
                  </div>
                );
              })}
            </div>

            {/* Quick Tip Box */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 mt-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-1.5">
                <AlertCircle className="w-4 h-4" />
                <span>Interviewer Mindset</span>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Start with <strong>.NET internals & C#</strong> first. Interviewers will push past definitions into live implementation code:
                <em className="text-zinc-300 block mt-1">"Don't just define Dependency Injection — write a lightweight DI container."</em>
              </p>
            </div>
          </div>

          {/* Right Column: Detailed Topic Deep Dive with Code Implementation */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Header Banner */}
                <div className={`p-6 rounded-2xl border bg-gradient-to-br ${currentStep.color} ${currentStep.border}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <Badge className={currentStep.badgeBg}>
                      {currentStep.stage} • Step {currentStep.order} of {roadmapSteps.length}
                    </Badge>
                    <div className="flex items-center gap-2">
                      {currentStep.officialDocs.map((doc, idx) => (
                        <a
                          key={idx}
                          href={doc.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-zinc-300 hover:text-white bg-zinc-950/70 border border-zinc-800 px-2.5 py-1 rounded-lg transition-colors"
                        >
                          <BookOpen className="w-3 h-3 text-indigo-400" />
                          <span>{doc.title}</span>
                          <ExternalLink className="w-2.5 h-2.5 text-zinc-500" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">
                    {currentStep.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                    {currentStep.conceptSummary}
                  </p>

                  {/* Warning / Interview Trap banner */}
                  <div className="p-3 bg-black/40 rounded-xl border border-amber-500/30 text-amber-300/90 text-xs flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                    <span>{currentStep.interviewTrap}</span>
                  </div>
                </div>

                {/* Sub-Tabs: Code Implementation vs. Curated Interview Q&A */}
                <div className="bg-zinc-950 rounded-2xl border border-zinc-800 overflow-hidden">
                  <div className="flex items-center justify-between px-6 pt-4 border-b border-zinc-800">
                    <div className="flex gap-4">
                      <button
                        onClick={() => setActiveTab("implementation")}
                        className={`pb-3 text-sm font-semibold transition-colors flex items-center gap-2 border-b-2 ${
                          activeTab === "implementation"
                            ? "border-indigo-500 text-white"
                            : "border-transparent text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        <Code2 className="w-4 h-4 text-indigo-400" />
                        <span>"Show Me How You'd Implement It" (Code)</span>
                      </button>

                      <button
                        onClick={() => setActiveTab("interview")}
                        className={`pb-3 text-sm font-semibold transition-colors flex items-center gap-2 border-b-2 ${
                          activeTab === "interview"
                            ? "border-indigo-500 text-white"
                            : "border-transparent text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        <Bookmark className="w-4 h-4 text-indigo-400" />
                        <span>Expected Interview Questions ({currentStep.keyQuestions.length})</span>
                      </button>
                    </div>

                    {activeTab === "implementation" && (
                      <Button
                        onClick={() => handleCopy(currentStep.implementationCode)}
                        variant="outline"
                        size="sm"
                        className="text-xs h-8 bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800"
                      >
                        {copiedCode ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400 mr-1.5" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-zinc-400 mr-1.5" />
                            <span>Copy C# Code</span>
                          </>
                        )}
                      </Button>
                    )}
                  </div>

                  <div className="p-6">
                    {activeTab === "implementation" ? (
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-base font-semibold text-zinc-100 mb-1">
                            {currentStep.implementationTitle}
                          </h4>
                          <p className="text-xs text-zinc-400">
                            {currentStep.implementationExplanation}
                          </p>
                        </div>

                        <div className="relative rounded-xl overflow-hidden border border-zinc-800 bg-black/95">
                          <div className="px-4 py-2 bg-zinc-900/90 border-b border-zinc-800 flex items-center justify-between text-xs text-zinc-400 font-mono">
                            <span>ImplementationSnippet.cs</span>
                            <span className="text-[10px] text-emerald-400 font-sans">C# 12 / .NET 8</span>
                          </div>
                          <pre className="p-4 text-xs font-mono text-emerald-300/90 overflow-x-auto leading-relaxed max-h-[420px]">
                            <code>{currentStep.implementationCode}</code>
                          </pre>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {currentStep.keyQuestions.map((q, qIdx) => (
                          <div key={qIdx} className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-2">
                            <div className="flex items-start gap-2.5">
                              <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                                Q{qIdx + 1}
                              </span>
                              <h5 className="text-sm font-semibold text-zinc-100">
                                {q.q}
                              </h5>
                            </div>
                            <p className="text-xs text-zinc-300 pl-7 leading-relaxed">
                              {q.a}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
          </motion.div>
        )}
          </div>
        </div>
      </div>
    </section>
  );
}
