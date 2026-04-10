import { Gauge, Shield, Zap } from "lucide-react";

interface StatBarProps {
  power: number;
  defense: number;
  speed: number;
}

export function StatBar({ power, defense, speed }: StatBarProps) {
  return (
    <div className="flex flex-col items-center justify-between mb-4">
      <div className="w-full mb-4 flex items-start gap-3">
        <Zap size={20} className="mt-2 shrink-0" />

        <div className="w-full">
          <div className="flex justify-between text-sm font-semibold mb-1">
            <span>Power</span>
            <span>{power}</span>
          </div>
          <div className="w-full bg-gray-600 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-[var(--fire)] h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${power}%` }}
            />
          </div>
        </div>
      </div>

      <div className="w-full mb-4 flex items-start gap-3">
        {/* ICON */}
        <Shield size={20} className="mt-2 shrink-0" />

        {/* CONTENT */}
        <div className="w-full">
          {/* LABEL + VALUE */}
          <div className="flex justify-between text-sm font-semibold mb-1">
            <span>Defense</span>
            <span>{defense}</span>
          </div>

          {/* PROGRESS BAR */}
          <div className="w-full bg-gray-600 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-[var(--earth)] h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${defense}%` }}
            />
          </div>
        </div>
      </div>

      <div className="w-full mb-4 flex items-start gap-3">
        <Gauge size={20} className="mt-2 shrink-0" />

        <div className="w-full">
          <div className="flex justify-between text-sm font-semibold mb-1">
            <span>Speed</span>
            <span>{speed}</span>
          </div>

          <div className="w-full bg-gray-600 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-[var(--air)] h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${speed}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
