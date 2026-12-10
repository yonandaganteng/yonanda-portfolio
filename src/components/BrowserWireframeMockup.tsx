import { Globe } from "lucide-react";
import type { Project } from "@/data/projects";

export function BrowserWireframeMockup({ project }: { project: Project }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/90 shadow-inner">
      {/* Accent Ambient Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-44 w-56 rounded-full bg-gradient-to-br ${project.accentColor} opacity-20 blur-[60px]`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-12 left-10 h-36 w-52 rounded-full bg-gradient-to-r ${project.accentColor} opacity-15 blur-[65px]`}
      />

      {/* Browser Top Chrome */}
      <div className="relative flex items-center justify-between gap-3 border-b border-white/10 bg-neutral-950/90 px-4 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-center">
          <div className="flex max-w-xs items-center gap-1.5 truncate rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-neutral-400">
            <Globe className="h-3 w-3 shrink-0 text-neutral-500" />
            <span className="truncate">https://{project.id}.app/preview</span>
          </div>
        </div>

        <span className="hidden sm:inline-flex shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
          Wireframe
        </span>
      </div>

      {/* Wireframe Canvas Body */}
      <div className="relative bg-engineering-grid p-4 sm:p-5">
        <div className="grid grid-cols-12 gap-3">
          {/* Simulated App Sidebar */}
          <div className="hidden sm:flex sm:col-span-3 flex-col justify-between rounded-xl border border-white/10 bg-neutral-950/75 p-3">
            <div className="space-y-2.5">
              <div
                className={`h-2.5 w-16 rounded-full bg-gradient-to-r ${project.accentColor} opacity-85`}
              />
              <div className="space-y-1.5 pt-1">
                <div className="h-2 w-full rounded bg-white/15" />
                <div className="h-2 w-4/5 rounded bg-white/[0.07]" />
                <div className="h-2 w-3/4 rounded bg-white/[0.07]" />
                <div className="h-2 w-5/6 rounded bg-white/[0.05]" />
              </div>
            </div>
            <div className="mt-6 rounded-lg border border-white/10 bg-white/[0.03] p-2">
              <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-500">
                Role Focus
              </p>
              <p className="mt-0.5 truncate font-mono text-[10px] text-neutral-300">
                {project.roles[0]}
              </p>
            </div>
          </div>

          {/* Simulated App Main Content */}
          <div className="col-span-12 sm:col-span-9 space-y-3">
            {/* Hero / Top Wireframe Strip */}
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-neutral-950/80 p-3.5">
              <div
                className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${project.accentColor}`}
              />
              <div className="flex flex-wrap items-center justify-between gap-2 pl-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    {project.category} · Preview Mockup
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-neutral-100">
                    {project.title}
                  </p>
                </div>
                <span
                  className={`rounded-lg bg-gradient-to-r ${project.accentColor} px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-sm`}
                >
                  {project.techStack[0]}
                </span>
              </div>
            </div>

            {/* Wireframe Cards Row */}
            <div className="grid grid-cols-3 gap-2.5">
              {project.deliverables.slice(0, 3).map((item, idx) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-neutral-950/75 p-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`h-1.5 w-6 rounded-full bg-gradient-to-r ${project.accentColor} opacity-80`}
                    />
                    <span className="font-mono text-[9px] text-neutral-500">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[11px] leading-snug text-neutral-300">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
