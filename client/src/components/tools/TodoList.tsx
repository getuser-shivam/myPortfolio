/**
 * @file todo-list.tsx
 * @description Engineering Roadmap & Interactive Sprint Task Tracker.
 * Manages developer action items, deployment milestones, and feature progress
 * with category filtering and persistent state.
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ListTodo,
  Plus,
  CheckCircle2,
  Circle,
  Trash2,
  CheckCheck,
  Sparkles,
  Filter,
  Check,
  Calendar,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { trackGAEvent } from "@/lib/gtag";

export interface TodoItem {
  id: string;
  title: string;
  category: "Development" | "Feature" | "Refactor" | "Milestone";
  priority: "High" | "Medium" | "Low";
  completed: boolean;
  createdAt: string;
}

const DEFAULT_TODOS: TodoItem[] = [
  {
    id: "todo-0",
    title: "Build interactive Architecture Sandbox showing Clean & Three-Tier dataflow",
    category: "Feature",
    priority: "High",
    completed: true,
    createdAt: "2026-07-23",
  },
  {
    id: "todo-1",
    title: "Optimize .NET Core Unit Purchase API response times",
    category: "Development",
    priority: "High",
    completed: true,
    createdAt: "2026-07-20",
  },
  {
    id: "todo-2",
    title: "Integrate Google Analytics 4 event tracking for CTA buttons",
    category: "Feature",
    priority: "High",
    completed: true,
    createdAt: "2026-07-21",
  },
  {
    id: "todo-3",
    title: "Refactor project badge tech icons with vibrant color coding",
    category: "Refactor",
    priority: "Medium",
    completed: true,
    createdAt: "2026-07-22",
  },
  {
    id: "todo-4",
    title: "Deploy verified peer endorsements section to production",
    category: "Milestone",
    priority: "High",
    completed: false,
    createdAt: "2026-07-22",
  },
  {
    id: "todo-5",
    title: "Conduct cross-browser accessibility and WCAG AA contrast check",
    category: "Refactor",
    priority: "Low",
    completed: false,
    createdAt: "2026-07-22",
  },
];

export default function TodoList() {
  const { toast } = useToast();
  const [todos, setTodos] = useState<TodoItem[]>(() => {
    try {
      const saved = localStorage.getItem("portfolio_todos");
      return saved ? JSON.parse(saved) : DEFAULT_TODOS;
    } catch {
      return DEFAULT_TODOS;
    }
  });

  const [inputTitle, setInputTitle] = useState("");
  const [category, setCategory] = useState<TodoItem["category"]>("Development");
  const [priority, setPriority] = useState<TodoItem["priority"]>("Medium");
  const [filter, setFilter] = useState<"All" | "Active" | "Completed">("All");

  useEffect(() => {
    try {
      localStorage.setItem("portfolio_todos", JSON.stringify(todos));
    } catch (e) {
      console.error("Failed to save todos", e);
    }
  }, [todos]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputTitle.trim()) return;

    const newTodo: TodoItem = {
      id: `todo-${Date.now()}`,
      title: inputTitle.trim(),
      category,
      priority,
      completed: false,
      createdAt: new Date().toISOString().split("T")[0],
    };

    setTodos((prev) => [newTodo, ...prev]);
    setInputTitle("");
    toast({
      title: "Task Added",
      description: `"${newTodo.title}" has been added to your task list.`,
    });
    trackGAEvent("add_todo", "engagement", category);
  };

  const handleToggle = (id: string) => {
    setTodos((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleCompleteAll = () => {
    const activeCount = todos.filter((t) => !t.completed).length;
    if (activeCount === 0) {
      toast({
        title: "All Tasks Already Complete!",
        description: "Great job! Every task on your list is already completed.",
      });
      return;
    }

    setTodos((prev) => prev.map((item) => ({ ...item, completed: true })));
    toast({
      title: "All Tasks Completed!",
      description: `Successfully marked ${activeCount} task(s) as completed.`,
    });
    trackGAEvent("complete_all_todos", "conversion");
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
    toast({
      title: "Task Deleted",
      description: "The task was removed.",
    });
  };

  const handleClearCompleted = () => {
    const completedCount = todos.filter((t) => t.completed).length;
    setTodos((prev) => prev.filter((item) => !item.completed));
    toast({
      title: "Cleared Completed Tasks",
      description: `Removed ${completedCount} completed task(s).`,
    });
  };

  const filteredTodos = todos.filter((item) => {
    if (filter === "Active") return !item.completed;
    if (filter === "Completed") return item.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;
  const totalCount = todos.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const priorityColors = {
    High: "bg-rose-500/10 text-rose-400 border-rose-500/30",
    Medium: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    Low: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  };

  const categoryColors = {
    Development: "bg-purple-500/10 text-purple-300 border-purple-500/30",
    Feature: "bg-sky-500/10 text-sky-300 border-sky-500/30",
    Refactor: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30",
    Milestone: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  };

  return (
    <section id="todos" className="py-20 relative bg-zinc-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <ListTodo className="w-3.5 h-3.5" />
            Interactive Engineering Tasks
          </div>
          <motion.h2 className="text-4xl md:text-5xl font-outfit font-bold tracking-tight text-white mb-4" variants={fadeInUp}>
            Project Task & Milestone Tracker
          </motion.h2>
          <motion.p className="text-zinc-400 max-w-xl mx-auto text-sm" variants={fadeInUp}>
            Manage, track, and complete engineering tasks and project deliverables in real time.
          </motion.p>
        </motion.div>

        {/* Progress & Stats Bar */}
        <div className="mb-8 p-6 rounded-3xl bg-zinc-900/80 border border-zinc-800 glass-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Overall Task Progress
                {progressPercent === 100 && (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    <Sparkles className="w-3 h-3" /> All Done!
                  </span>
                )}
              </h3>
              <p className="text-xs text-zinc-400">
                {completedCount} of {totalCount} tasks completed ({progressPercent}%)
              </p>
            </div>

            {/* Complete All Tasks Button */}
            <div className="flex items-center gap-3">
              <Button
                onClick={handleCompleteAll}
                className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold shadow-lg shadow-cyan-500/20 rounded-full px-5 py-2.5 text-xs flex items-center gap-2 transition-all"
              >
                <CheckCheck className="w-4 h-4" />
                Complete All Tasks
              </Button>
              {completedCount > 0 && (
                <Button
                  onClick={handleClearCompleted}
                  variant="outline"
                  className="border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700 rounded-full px-4 py-2.5 text-xs"
                >
                  Clear Completed
                </Button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-zinc-800/80 rounded-full h-2.5 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-cyan-500 via-sky-400 to-emerald-400 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Add Task Form */}
        <form onSubmit={handleAddTodo} className="mb-8 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col sm:flex-row gap-3">
          <Input
            type="text"
            placeholder="Add a new engineering task or project todo..."
            value={inputTitle}
            onChange={(e) => setInputTitle(e.target.value)}
            className="flex-1 bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-500 text-xs focus:border-cyan-500"
          />

          <div className="flex items-center gap-2 shrink-0">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as TodoItem["category"])}
              className="h-10 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs px-3 focus:border-cyan-500 outline-none"
            >
              <option value="Development">Development</option>
              <option value="Feature">Feature</option>
              <option value="Refactor">Refactor</option>
              <option value="Milestone">Milestone</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as TodoItem["priority"])}
              className="h-10 rounded-md bg-zinc-950 border border-zinc-800 text-zinc-300 text-xs px-3 focus:border-cyan-500 outline-none"
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>

            <Button type="submit" className="bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-semibold px-4 h-10 text-xs flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Add
            </Button>
          </div>
        </form>

        {/* Filters */}
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-xs text-zinc-400 font-medium">Filter:</span>
            {(["All", "Active", "Completed"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setFilter(mode)}
                className={`px-3 py-1 rounded-full text-xs transition-all ${
                  filter === mode
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-medium"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <span className="text-xs text-zinc-500">
            Showing {filteredTodos.length} item(s)
          </span>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTodos.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 text-zinc-500 text-xs"
              >
                No tasks match your selected filter.
              </motion.div>
            ) : (
              filteredTodos.map((todo) => (
                <motion.div
                  key={todo.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all ${
                    todo.completed
                      ? "bg-zinc-900/30 border-zinc-800/50 opacity-70"
                      : "bg-zinc-900/80 border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <button
                      onClick={() => handleToggle(todo.id)}
                      className="shrink-0 text-zinc-400 hover:text-cyan-400 transition-colors"
                      title={todo.completed ? "Mark as active" : "Mark as completed"}
                    >
                      {todo.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-cyan-400 fill-cyan-400/20" />
                      ) : (
                        <Circle className="w-5 h-5 text-zinc-500 hover:text-cyan-400" />
                      )}
                    </button>

                    <span
                      className={`text-xs text-zinc-200 truncate ${
                        todo.completed ? "line-through text-zinc-500" : ""
                      }`}
                    >
                      {todo.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-medium border ${categoryColors[todo.category]}`}>
                      {todo.category}
                    </span>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${priorityColors[todo.priority]}`}>
                      {todo.priority}
                    </span>

                    <button
                      onClick={() => handleDelete(todo.id)}
                      className="p-1.5 text-zinc-500 hover:text-rose-400 rounded hover:bg-zinc-800/50 transition-colors"
                      title="Delete task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
