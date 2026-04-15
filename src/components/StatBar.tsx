import { Gauge, Shield, Zap } from "lucide-react";

interface StatBarProps {
  power: number;
  defense: number;
  speed: number;
}

export function StatBar({ power, defense, speed }: StatBarProps) {
  return (
    <div className="flex flex-col items-center justify-between lg:mb-4">
      <div className="w-full mb-4 flex items-start gap-3">
        <Zap size={18} className="mt-2 shrink-0 lg:size-5" />

        <div className="w-full">
          <div className="flex justify-between text-sm font-semibold mb-1">
            <span className="text-[12px]">Power</span>
            <span className="text-[12px]">{power}</span>
          </div>
          <div className="w-full bg-gray-600 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-(--fire) h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${power}%` }}
            />
          </div>
        </div>
      </div>

      <div className="w-full mb-4 flex items-start gap-3">
        {/* ICON */}
        <Shield size={18} className="mt-2 shrink-0 lg:size-5" />

        {/* CONTENT */}
        <div className="w-full">
          {/* LABEL + VALUE */}
          <div className="flex justify-between text-sm font-semibold mb-1">
            <span className="text-[12px]">Defense</span>
            <span className="text-[12px]">{defense}</span>
          </div>

          {/* PROGRESS BAR */}
          <div className="w-full bg-gray-600 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-(--earth) h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${defense}%` }}
            />
          </div>
        </div>
      </div>

      <div className="w-full mb-4 flex items-start gap-3">
        <Gauge size={18} className="mt-2 shrink-0 lg:size-5" />

        <div className="w-full">
          <div className="flex justify-between text-sm font-semibold mb-1">
            <span className="text-[12px]">Speed</span>
            <span className="text-[12px]">{speed}</span>
          </div>

          <div className="w-full bg-gray-600 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-(--air) h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${speed}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
