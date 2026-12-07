import Image from "next/image";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  FileText,
  Hash,
  Paperclip,
  Plus,
  Send,
  TrendingUp,
  Wallet,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  project: Project;
  className?: string;
}

function SyncSpherePreview() {
  return (
    <div className="flex h-full w-full select-none flex-col bg-[#070d1c] p-2.5 sm:p-3.5 text-[10px] leading-tight text-slate-300">
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#1e2e4f] bg-[#0b1324] shadow-inner">
        {/* Window top bar */}
        <div className="flex items-center justify-between border-b border-[#1a2744] bg-[#0f1a31] px-3 py-1.5 sm:py-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#273a63]" />
              <span className="h-2 w-2 rounded-full bg-[#273a63]" />
              <span className="h-2 w-2 rounded-full bg-primary" />
            </div>
            <span className="truncate font-mono text-[9px] sm:text-[10px] text-slate-400">
              SyncSphere · Realtime Workspace
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[8px] sm:text-[9px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Socket.IO Live
          </span>
        </div>

        {/* Workspace body */}
        <div className="grid flex-1 grid-cols-12 overflow-hidden">
          {/* Channels & peers sidebar */}
          <div className="col-span-4 hidden flex-col justify-between border-r border-[#1a2744] bg-[#091020] p-2 sm:flex">
            <div className="space-y-1.5">
              <p className="px-1.5 font-mono text-[8px] uppercase tracking-wider text-slate-500">
                Spaces
              </p>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[9px] text-slate-400">
                  <Hash className="h-2.5 w-2.5 text-slate-500" />
                  <span>general</span>
                </div>
                <div className="flex items-center justify-between rounded-md border border-primary/40 bg-primary/15 px-1.5 py-1 text-[9px] font-medium text-blue-200">
                  <span className="flex items-center gap-1.5 truncate">
                    <Hash className="h-2.5 w-2.5 text-accent-blue shrink-0" />
                    <span className="truncate">core-files</span>
                  </span>
                  <span className="rounded-full bg-primary px-1 text-[8px] font-semibold text-white">
                    3
                  </span>
                </div>
                <div className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[9px] text-slate-400">
                  <Hash className="h-2.5 w-2.5 text-slate-500" />
                  <span>dev-sync</span>
                </div>
              </div>
            </div>

            <div className="space-y-1 border-t border-[#1a2744] pt-2">
              <p className="px-1 font-mono text-[8px] uppercase tracking-wider text-slate-500">
                Online
              </p>
              <div className="flex items-center gap-1.5 px-1 text-[9px] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Aarav</span>
              </div>
              <div className="flex items-center gap-1.5 px-1 text-[9px] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Meera</span>
              </div>
            </div>
          </div>

          {/* Chat & file exchange stream */}
          <div className="col-span-12 flex flex-col justify-between bg-[#0b1324] p-2 sm:col-span-8 sm:p-2.5">
            <div className="space-y-1.5 sm:space-y-2">
              {/* Incoming message */}
              <div className="max-w-[84%] rounded-lg border border-[#243459] bg-[#13203b] px-2.5 py-1.5">
                <div className="mb-0.5 flex items-center justify-between gap-2 text-[8px] text-slate-400">
                  <span className="font-semibold text-blue-300">Aarav</span>
                  <span className="font-mono">10:42</span>
                </div>
                <p className="text-[9px] text-slate-200">
                  Uploaded the updated REST &amp; Socket schema.
                </p>
              </div>

              {/* Outgoing message */}
              <div className="ml-auto max-w-[82%] rounded-lg border border-primary/50 bg-[#172b54] px-2.5 py-1.5">
                <div className="mb-0.5 flex items-center justify-between gap-2 text-[8px] text-blue-200/80">
                  <span className="font-semibold text-white">You</span>
                  <span className="font-mono">10:43</span>
                </div>
                <p className="text-[9px] text-blue-50">
                  Synced! Pulling the new MongoDB indexes now.
                </p>
              </div>

              {/* Shared File Card */}
              <div className="flex max-w-[90%] items-center justify-between gap-2 rounded-lg border border-[#243459] bg-[#111c33] px-2.5 py-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary/20 text-accent-blue">
                    <FileText className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[9px] font-medium text-slate-100">
                      syncsphere-api-v2.pdf
                    </p>
                    <p className="font-mono text-[8px] text-slate-400">
                      2.4 MB · Instant Exchange
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded bg-[#1a2744] px-1.5 py-0.5 font-mono text-[8px] text-blue-300">
                  PDF
                </span>
              </div>
            </div>

            {/* Composer */}
            <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-[#1e2e4f] bg-[#091020] px-2.5 py-1.5">
              <div className="flex items-center gap-1.5 text-[9px] text-slate-500 truncate">
                <Paperclip className="h-3 w-3 text-slate-400 shrink-0" />
                <span className="truncate">Message #core-files...</span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded bg-primary px-2 py-0.5 text-[8px] font-semibold text-white">
                Send
                <Send className="h-2 w-2" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpenseFlowPreview() {
  const categories = [
    { label: "Housing", pct: 42, color: "bg-primary" },
    { label: "Food", pct: 26, color: "bg-accent-blue" },
    { label: "Utilities", pct: 18, color: "bg-cyan-400" },
    { label: "Transit", pct: 14, color: "bg-indigo-400" },
  ];

  const transactions = [
    { name: "Cloud Hosting", tag: "Infra", amount: "-$24.00", income: false },
    { name: "Fresh Market", tag: "Groceries", amount: "-$68.40", income: false },
    { name: "Client Retainer", tag: "Income", amount: "+$850.00", income: true },
  ];

  return (
    <div className="flex h-full w-full select-none flex-col bg-[#070d1c] p-2.5 sm:p-3.5 text-[10px] leading-tight text-slate-300">
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#1e2e4f] bg-[#0b1324] shadow-inner">
        {/* Top app bar */}
        <div className="flex items-center justify-between border-b border-[#1a2744] bg-[#0f1a31] px-3 py-1.5 sm:py-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#273a63]" />
              <span className="h-2 w-2 rounded-full bg-[#273a63]" />
              <span className="h-2 w-2 rounded-full bg-accent-blue" />
            </div>
            <span className="truncate font-mono text-[9px] sm:text-[10px] text-slate-400">
              ExpenseFlow · Finance Overview
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2 py-0.5 text-[8px] sm:text-[9px] font-semibold text-white">
            <Plus className="h-2.5 w-2.5" />
            Add Expense
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2 p-2 sm:p-2.5 overflow-hidden">
          {/* 3 KPI metric cards */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            <div className="rounded-lg border border-[#1a2744] bg-[#0e172b] p-2">
              <div className="flex items-center justify-between text-[8px] text-slate-400">
                <span>Balance</span>
                <Wallet className="h-2.5 w-2.5 text-accent-blue" />
              </div>
              <p className="mt-1 font-mono text-[11px] sm:text-xs font-semibold text-white">
                $4,820
              </p>
              <span className="mt-0.5 inline-flex items-center gap-0.5 font-mono text-[8px] text-emerald-400">
                <TrendingUp className="h-2 w-2" />
                +12.4%
              </span>
            </div>

            <div className="rounded-lg border border-[#1a2744] bg-[#0e172b] p-2">
              <div className="flex items-center justify-between text-[8px] text-slate-400">
                <span>Spent</span>
                <CreditCard className="h-2.5 w-2.5 text-blue-400" />
              </div>
              <p className="mt-1 font-mono text-[11px] sm:text-xs font-semibold text-white">
                $1,640
              </p>
              <span className="mt-0.5 block font-mono text-[8px] text-slate-400 truncate">
                Budget $2.2k
              </span>
            </div>

            <div className="rounded-lg border border-[#1a2744] bg-[#0e172b] p-2">
              <div className="flex items-center justify-between text-[8px] text-slate-400">
                <span>Saved</span>
                <span className="font-mono text-[8px] text-blue-300">68%</span>
              </div>
              <p className="mt-1 font-mono text-[11px] sm:text-xs font-semibold text-white">
                $1,180
              </p>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#1a2744]">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-primary to-accent-blue" />
              </div>
            </div>
          </div>

          {/* Breakdown + recent transactions */}
          <div className="grid flex-1 grid-cols-12 gap-1.5 sm:gap-2 overflow-hidden">
            {/* Category breakdown */}
            <div className="col-span-5 hidden flex-col justify-between rounded-lg border border-[#1a2744] bg-[#0e172b] p-2 sm:flex">
              <p className="font-mono text-[8px] uppercase tracking-wider text-slate-400">
                Categories
              </p>
              <div className="space-y-1.5">
                {categories.map((cat) => (
                  <div key={cat.label} className="space-y-0.5">
                    <div className="flex items-center justify-between text-[8px]">
                      <span className="text-slate-300">{cat.label}</span>
                      <span className="font-mono text-slate-400">{cat.pct}%</span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-[#1a2744]">
                      <div
                        className={cn("h-full rounded-full", cat.color)}
                        style={{ width: `${cat.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className="col-span-12 flex flex-col justify-between rounded-lg border border-[#1a2744] bg-[#0e172b] p-2 sm:col-span-7">
              <p className="font-mono text-[8px] uppercase tracking-wider text-slate-400">
                Recent Transactions
              </p>
              <div className="space-y-1">
                {transactions.map((tx) => (
                  <div
                    key={tx.name}
                    className="flex items-center justify-between rounded-md border border-[#17233d] bg-[#111c33] px-2 py-1"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded",
                          tx.income
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-primary/15 text-accent-blue"
                        )}
                      >
                        {tx.income ? (
                          <ArrowDownLeft className="h-2.5 w-2.5" />
                        ) : (
                          <ArrowUpRight className="h-2.5 w-2.5" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[9px] font-medium text-slate-200">
                          {tx.name}
                        </p>
                        <p className="text-[7px] text-slate-400">{tx.tag}</p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "shrink-0 font-mono text-[9px] font-medium",
                        tx.income ? "text-emerald-400" : "text-slate-200"
                      )}
                    >
                      {tx.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectPreview({ project, className }: ProjectPreviewProps) {
  if (project.slug === "syncsphere") {
    return (
      <div className={cn("h-full w-full", className)}>
        <SyncSpherePreview />
      </div>
    );
  }

  if (project.slug === "expenseflow") {
    return (
      <div className={cn("h-full w-full", className)}>
        <ExpenseFlowPreview />
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full", className)}>
      <Image
        src={project.thumbnail}
        alt={project.thumbnailAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}
