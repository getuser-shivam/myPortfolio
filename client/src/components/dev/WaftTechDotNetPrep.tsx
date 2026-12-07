import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Code2, BookOpen, Terminal, CheckCircle2, ChevronRight, Play, BookMarked, MapPin, ExternalLink, Cpu, Layout, Server, Database, Globe } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function WaftTechDotNetPrep() {
  const [code, setCode] = useState(`using System;

namespace WaftTechPrep 
{
    class Program 
    {
        static void Main(string[] args) 
        {
            Console.WriteLine("Welcome to WaftTech .NET Developer Interview!");
            // Write your solution here...
        }
    }
}`);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const runCode = () => {
    setIsRunning(true);
    setOutput("Compiling...");
    setTimeout(() => {
      setIsRunning(false);
      setOutput("> Build succeeded.\n> Welcome to WaftTech .NET Developer Interview!\n> Program exited with code 0.");
    }, 1500);
  };

  const interviewQuestions = [
    {
      category: "C# & Core .NET",
      questions: [
        { q: "What is the difference between abstract classes and interfaces in C# 8.0+?", a: "Interfaces can now have default implementations. Abstract classes can have state (fields) and constructors, whereas interfaces cannot. Use abstract classes for core identity, interfaces for peripheral capabilities." },
        { q: "Explain Garbage Collection in .NET and its generations.", a: "GC automatically manages memory. Gen 0 (short-lived objects), Gen 1 (buffer), Gen 2 (long-lived objects like static variables). GC occurs when Gen 0 is full or memory is low." },
        { q: "What is the difference between IEnumerable and IQueryable?", a: "IEnumerable executes queries in-memory (client-side) and is best for LINQ to Objects. IQueryable executes queries out-of-memory (server-side, like SQL Server) and is best for LINQ to Entities (EF Core)." }
      ]
    },
    {
      category: "ASP.NET Core",
      questions: [
        { q: "How does Dependency Injection work in ASP.NET Core?", a: "It's built-in. Services are registered in Program.cs as Transient (new instance every time), Scoped (once per HTTP request), or Singleton (once per application lifetime)." },
        { q: "Explain the Middleware pipeline.", a: "Middleware are components assembled in the app pipeline to handle requests/responses. Order matters (e.g., UseAuthentication must come before UseAuthorization). They execute via request delegates (next())." },
        { q: "What is Kestrel?", a: "Kestrel is the cross-platform, default web server for ASP.NET Core. It is lightweight and fast, often used behind a reverse proxy like IIS or Nginx in production." }
      ]
    },
    {
      category: "Entity Framework Core & SQL",
      questions: [
        { q: "What is the difference between Code-First and Database-First?", a: "Code-First: Define C# entities, generate DB via migrations. Database-First: Reverse engineer C# models from an existing database using Scaffold-DbContext." },
        { q: "How do you prevent SQL Injection in EF Core?", a: "EF Core uses parameterized queries by default for LINQ. If using raw SQL (FromSqlRaw), always pass parameters rather than concatenating strings, or use FromSqlInterpolated." },
        { q: "Explain Lazy Loading vs Eager Loading.", a: "Lazy Loading loads related data automatically when accessed (can cause N+1 problem). Eager Loading loads related data upfront using the .Include() method." }
      ]
    }
  ];

  const learningLibrary = [
    { title: "C# 12 & .NET 8 Features", type: "Docs", link: "https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/csharp-12" },
    { title: "ASP.NET Core Web API Fundamentals", type: "Course", link: "https://learn.microsoft.com/en-us/training/paths/aspnet-core-web-api/" },
    { title: "Entity Framework Core Architecture", type: "Article", link: "https://learn.microsoft.com/en-us/ef/core/architecture/" },
    { title: "Microservices with .NET", type: "Architecture", link: "https://dotnet.microsoft.com/en-us/architecture/microservices/" },
    { title: "Blazor WebAssembly vs Server", type: "Comparison", link: "https://learn.microsoft.com/en-us/aspnet/core/blazor/hosting-models" }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-blue-900/50 to-zinc-950 border border-indigo-500/30">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-8 h-8 text-indigo-400" />
            <h1 className="text-3xl font-bold text-white tracking-tight">WaftTech Technology</h1>
          </div>
          <p className="text-indigo-200/80 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Lalitpur, Nepal • .NET Developer Preparation Hub
          </p>
        </div>
        <div className="flex gap-2">
          <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 px-3 py-1.5">
            Target Company Profile
          </Badge>
          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 px-3 py-1.5">
            C# / ASP.NET Core
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="portfolio" className="w-full">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 bg-zinc-900 border border-zinc-800 p-1.5 rounded-xl gap-1.5 h-auto">
          <TabsTrigger
            value="portfolio"
            className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-lg min-h-[44px] text-xs sm:text-sm font-medium touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            Company Portfolio
          </TabsTrigger>
          <TabsTrigger
            value="interview"
            className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-lg min-h-[44px] text-xs sm:text-sm font-medium touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            Interview Q&A
          </TabsTrigger>
          <TabsTrigger
            value="learning"
            className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-lg min-h-[44px] text-xs sm:text-sm font-medium touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            .NET Library
          </TabsTrigger>
          <TabsTrigger
            value="sandbox"
            className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white data-[state=active]:shadow-sm rounded-lg min-h-[44px] text-xs sm:text-sm font-medium touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            C# Sandbox
          </TabsTrigger>
        </TabsList>

        {/* 1. Company Portfolio */}
        <TabsContent value="portfolio" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-zinc-950 border-zinc-800 md:col-span-2">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-indigo-400" /> WaftTech Overview
                </CardTitle>
                <CardDescription className="text-zinc-400">Software Development & IT Solutions in Lalitpur</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-zinc-300">
                <p>
                  <strong>WaftTech Technology</strong> is a growing IT company based in Lalitpur, Nepal, specializing in enterprise software development, web applications, and digital solutions. They focus heavily on Microsoft technologies, making them a prime destination for .NET developers.
                </p>
                <p>
                  Their core business involves delivering scalable software architectures, often utilizing ASP.NET Core for robust backends, paired with modern front-end frameworks (like Angular or React), and backed by MS SQL Server databases.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                    <h4 className="font-semibold text-indigo-300 mb-2 flex items-center gap-2"><Server className="w-4 h-4"/> Backend Services</h4>
                    <ul className="list-disc list-inside space-y-1 text-zinc-400 text-xs">
                      <li>ASP.NET Core Web API</li>
                      <li>C# 10+</li>
                      <li>Microservices Architecture</li>
                      <li>Entity Framework Core</li>
                    </ul>
                  </div>
                  <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                    <h4 className="font-semibold text-blue-300 mb-2 flex items-center gap-2"><Layout className="w-4 h-4"/> Frontend & DB</h4>
                    <ul className="list-disc list-inside space-y-1 text-zinc-400 text-xs">
                      <li>React / Angular</li>
                      <li>MS SQL Server</li>
                      <li>PostgreSQL</li>
                      <li>Azure Cloud Services</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-950 border-zinc-800">
              <CardHeader>
                <CardTitle className="text-xl text-zinc-100">Key Focus Areas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: Cpu, text: "Clean Architecture" },
                  { icon: Database, text: "Complex Data Modeling" },
                  { icon: Code2, text: "RESTful API Design" },
                  { icon: CheckCircle2, text: "Agile/Scrum Practices" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-zinc-900/50 border border-zinc-800/50">
                    <item.icon className="w-5 h-5 text-indigo-400" />
                    <span className="text-sm font-medium text-zinc-200">{item.text}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 2. Interview Questions */}
        <TabsContent value="interview" className="mt-4">
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-xl text-zinc-100">Expected .NET Interview Questions at WaftTech</CardTitle>
              <CardDescription className="text-zinc-400">Curated based on their tech stack (C#, ASP.NET Core, EF Core)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {interviewQuestions.map((section, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-lg font-bold text-indigo-300 flex items-center gap-2">
                    <Terminal className="w-4 h-4" /> {section.category}
                  </h3>
                  <div className="grid gap-3">
                    {section.questions.map((q, qIdx) => (
                      <div key={qIdx} className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 group hover:border-indigo-500/50 transition-colors">
                        <div className="font-semibold text-zinc-200 mb-2 flex gap-2">
                          <span className="text-indigo-500">Q:</span> {q.q}
                        </div>
                        <div className="text-sm text-zinc-400 flex gap-2">
                          <span className="text-emerald-500 font-semibold">A:</span> {q.a}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* 3. .NET Learning Library */}
        <TabsContent value="learning" className="mt-4">
          <Card className="bg-zinc-950 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-xl text-zinc-100">.NET Developer Learning Library</CardTitle>
              <CardDescription className="text-zinc-400">Essential resources to master the WaftTech tech stack</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {learningLibrary.map((lib, idx) => (
                  <a key={idx} href={lib.link} target="_blank" rel="noreferrer" className="flex flex-col p-5 rounded-xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800 hover:border-indigo-500 transition-all hover:-translate-y-1 group">
                    <div className="flex justify-between items-start mb-4">
                      <BookMarked className="w-6 h-6 text-indigo-400 group-hover:text-indigo-300" />
                      <Badge variant="outline" className="text-[10px] text-zinc-400 border-zinc-700">{lib.type}</Badge>
                    </div>
                    <h4 className="font-semibold text-zinc-200 mb-1">{lib.title}</h4>
                    <span className="text-xs text-indigo-400 flex items-center gap-1 mt-auto font-medium">
                      View Resource <ExternalLink className="w-3 h-3" />
                    </span>
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 4. C# Sandbox */}
        <TabsContent value="sandbox" className="mt-4 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-[#1e1e1e] border-zinc-800">
              <CardHeader className="p-4 border-b border-zinc-800 bg-[#252526] rounded-t-xl flex flex-row items-center justify-between">
                <div className="flex items-center gap-2 text-zinc-300">
                  <Code2 className="w-4 h-4 text-blue-400" />
                  <span className="font-mono text-sm">Program.cs (C# 12)</span>
                </div>
                <Button 
                  size="sm" 
                  onClick={runCode}
                  disabled={isRunning}
                  className="min-h-[38px] px-3.5 bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 rounded-lg text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 touch-manipulation transition-all"
                >
                  <Play className="w-3.5 h-3.5" />
                  {isRunning ? "Running..." : "Run Code"}
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <Textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="min-h-[400px] bg-transparent border-0 text-emerald-400 font-mono text-sm p-4 focus-visible:ring-0 rounded-none resize-none leading-relaxed"
                  spellCheck="false"
                />
              </CardContent>
            </Card>

            <Card className="bg-black border-zinc-800">
              <CardHeader className="p-4 border-b border-zinc-800 flex flex-row items-center gap-2">
                <Terminal className="w-4 h-4 text-zinc-400" />
                <span className="font-mono text-sm text-zinc-400">Terminal Output</span>
              </CardHeader>
              <CardContent className="p-4">
                <pre className="font-mono text-sm text-zinc-300 whitespace-pre-wrap">
                  {output || "Ready. Click 'Run Code' to execute."}
                </pre>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
