"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ACTS, GAME_MODES, QUEUE_TYPES } from "@/lib/valorant-data";

interface FilterDropdownProps {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (val: string) => void;
}

function FilterDropdown({ label, options, value, onChange }: FilterDropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:border-primary/50 hover:bg-secondary"
      >
        <span className="text-xs uppercase tracking-wider text-muted-foreground">
          {label}:
        </span>
        <span className="font-medium">{value}</span>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full z-50 mt-1 min-w-[200px] overflow-hidden rounded border border-border bg-popover shadow-xl shadow-black/50">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className={`flex w-full items-center px-3 py-2 text-left text-sm transition-colors hover:bg-secondary ${
                  value === option
                    ? "bg-primary/10 text-primary"
                    : "text-foreground"
                }`}
              >
                {value === option && (
                  <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
                )}
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function FilterBar({
  onFiltersChange,
}: {
  onFiltersChange: (filters: {
    act: string;
    mode: string;
    queue: string;
  }) => void;
}) {
  const [act, setAct] = useState<string>(ACTS[0]);
  const [mode, setMode] = useState<string>(GAME_MODES[0]);
  const [queue, setQueue] = useState<string>(QUEUE_TYPES[0]);

  const updateFilter = (
    key: "act" | "mode" | "queue",
    val: string,
  ) => {
    const newFilters = { act, mode, queue, [key]: val };
    if (key === "act") setAct(val);
    if (key === "mode") setMode(val);
    if (key === "queue") setQueue(val);
    onFiltersChange(newFilters);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <FilterDropdown
        label="Act"
        options={ACTS}
        value={act}
        onChange={(val) => updateFilter("act", val)}
      />
      <FilterDropdown
        label="Mode"
        options={GAME_MODES}
        value={mode}
        onChange={(val) => updateFilter("mode", val)}
      />
      <FilterDropdown
        label="Queue"
        options={QUEUE_TYPES}
        value={queue}
        onChange={(val) => updateFilter("queue", val)}
      />
    </div>
  );
}
