"use client";

// SVG-based visual renderer for Non-Verbal Reasoning questions.
// Renders shape sequences, odd-one-out patterns, matrices, and transformations.

const COLORS = {
  blue: "#3B82F6",
  red: "#EF4444",
  green: "#22C55E",
  yellow: "#EAB308",
  purple: "#A855F7",
  orange: "#F97316",
  gray: "#6B7280",
  black: "#1F2937",
  white: "#FFFFFF",
};

type ShapeDef = {
  type: "circle" | "square" | "triangle" | "diamond" | "star" | "hexagon" | "arrow" | "cross";
  x: number;
  y: number;
  size: number;
  color: string;
  fill: boolean;
  rotation?: number;
  strokeWidth?: number;
};

type VisualFrame = {
  shapes: ShapeDef[];
  bg?: string;
};

export type NvrQuestionData = {
  type: "sequence" | "odd-one-out" | "matrix" | "analogy";
  frames: VisualFrame[];
  optionFrames: VisualFrame[];
};

function renderShape(shape: ShapeDef, key: string) {
  const color = COLORS[shape.color as keyof typeof COLORS] || shape.color || COLORS.black;
  const fill = shape.fill ? color : "none";
  const stroke = color;
  const sw = shape.strokeWidth || 2;
  const rot = shape.rotation || 0;
  const transform = rot ? `rotate(${rot} ${shape.x} ${shape.y})` : undefined;

  switch (shape.type) {
    case "circle":
      return (
        <circle
          key={key}
          cx={shape.x}
          cy={shape.y}
          r={shape.size / 2}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          transform={transform}
        />
      );
    case "square":
      return (
        <rect
          key={key}
          x={shape.x - shape.size / 2}
          y={shape.y - shape.size / 2}
          width={shape.size}
          height={shape.size}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          transform={transform}
        />
      );
    case "triangle": {
      const s = shape.size / 2;
      const points = `${shape.x},${shape.y - s} ${shape.x - s},${shape.y + s} ${shape.x + s},${shape.y + s}`;
      return (
        <polygon
          key={key}
          points={points}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          transform={transform}
        />
      );
    }
    case "diamond": {
      const s = shape.size / 2;
      const points = `${shape.x},${shape.y - s} ${shape.x + s},${shape.y} ${shape.x},${shape.y + s} ${shape.x - s},${shape.y}`;
      return (
        <polygon
          key={key}
          points={points}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          transform={transform}
        />
      );
    }
    case "star": {
      const outer = shape.size / 2;
      const inner = outer * 0.4;
      const pts = [];
      for (let i = 0; i < 5; i++) {
        const outerAngle = (Math.PI / 2) + (i * 2 * Math.PI / 5);
        const innerAngle = outerAngle + Math.PI / 5;
        pts.push(`${shape.x + outer * Math.cos(outerAngle)},${shape.y - outer * Math.sin(outerAngle)}`);
        pts.push(`${shape.x + inner * Math.cos(innerAngle)},${shape.y - inner * Math.sin(innerAngle)}`);
      }
      return (
        <polygon
          key={key}
          points={pts.join(" ")}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          transform={transform}
        />
      );
    }
    case "hexagon": {
      const r = shape.size / 2;
      const pts = Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        return `${shape.x + r * Math.cos(angle)},${shape.y + r * Math.sin(angle)}`;
      });
      return (
        <polygon
          key={key}
          points={pts.join(" ")}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          transform={transform}
        />
      );
    }
    case "arrow": {
      const s = shape.size / 2;
      const points = `${shape.x},${shape.y - s} ${shape.x + s * 0.6},${shape.y} ${shape.x + s * 0.2},${shape.y} ${shape.x + s * 0.2},${shape.y + s} ${shape.x - s * 0.2},${shape.y + s} ${shape.x - s * 0.2},${shape.y} ${shape.x - s * 0.6},${shape.y}`;
      return (
        <polygon
          key={key}
          points={points}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          transform={transform}
        />
      );
    }
    case "cross": {
      const s = shape.size / 2;
      const t = s * 0.3;
      const points = `${shape.x - t},${shape.y - s} ${shape.x + t},${shape.y - s} ${shape.x + t},${shape.y - t} ${shape.x + s},${shape.y - t} ${shape.x + s},${shape.y + t} ${shape.x + t},${shape.y + t} ${shape.x + t},${shape.y + s} ${shape.x - t},${shape.y + s} ${shape.x - t},${shape.y + t} ${shape.x - s},${shape.y + t} ${shape.x - s},${shape.y - t} ${shape.x - t},${shape.y - t}`;
      return (
        <polygon
          key={key}
          points={points}
          fill={fill}
          stroke={stroke}
          strokeWidth={sw}
          transform={transform}
        />
      );
    }
    default:
      return null;
  }
}

function VisualFrame({ frame, size = 80, label }: { frame: VisualFrame; size?: number; label?: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <svg
        viewBox="0 0 100 100"
        width={size}
        height={size}
        className="border-2 border-gray-200 rounded-lg bg-white"
        style={{ backgroundColor: frame.bg ? (COLORS[frame.bg as keyof typeof COLORS] || frame.bg) : undefined }}
      >
        {frame.shapes.map((s, i) => renderShape(s, `shape-${i}`))}
      </svg>
      {label && <span className="text-xs text-gray-500 font-medium">{label}</span>}
    </div>
  );
}

export function NvrSequenceQuestion({ data }: { data: NvrQuestionData }) {
  if (data.type === "sequence") {
    return (
      <div className="space-y-4">
        <p className="text-sm font-medium text-gray-600 mb-2">Which shape comes next in the sequence?</p>
        <div className="flex items-center gap-3 flex-wrap justify-center">
          {data.frames.map((f, i) => (
            <div key={i} className="flex items-center gap-2">
              <VisualFrame frame={f} size={70} />
              {i < data.frames.length - 1 && (
                <span className="text-gray-300 text-lg font-bold">&rarr;</span>
              )}
            </div>
          ))}
          <div className="flex items-center gap-2">
            <span className="text-gray-300 text-lg font-bold">&rarr;</span>
            <div className="w-[70px] h-[70px] border-2 border-dashed border-blue-300 rounded-lg flex items-center justify-center">
              <span className="text-2xl text-blue-300 font-bold">?</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (data.type === "odd-one-out") {
    return (
      <div className="space-y-4">
        <p className="text-sm font-medium text-gray-600 mb-2">Which shape is the odd one out?</p>
        <div className="flex items-center gap-4 flex-wrap justify-center">
          {data.frames.map((f, i) => (
            <VisualFrame key={i} frame={f} size={80} label={String.fromCharCode(65 + i)} />
          ))}
        </div>
      </div>
    );
  }

  if (data.type === "matrix") {
    return (
      <div className="space-y-4">
        <p className="text-sm font-medium text-gray-600 mb-2">Which shape completes the grid?</p>
        <div className="inline-grid grid-cols-3 gap-2 mx-auto">
          {data.frames.slice(0, 8).map((f, i) => (
            <VisualFrame key={i} frame={f} size={65} />
          ))}
          <div className="w-[65px] h-[65px] border-2 border-dashed border-blue-300 rounded-lg flex items-center justify-center">
            <span className="text-xl text-blue-300 font-bold">?</span>
          </div>
        </div>
      </div>
    );
  }

  if (data.type === "analogy") {
    return (
      <div className="space-y-4">
        <p className="text-sm font-medium text-gray-600 mb-2">Complete the analogy:</p>
        <div className="flex items-center gap-3 flex-wrap justify-center">
          <VisualFrame frame={data.frames[0]} size={70} />
          <span className="text-gray-500 font-bold text-sm">is to</span>
          <VisualFrame frame={data.frames[1]} size={70} />
          <span className="text-gray-500 font-bold text-sm">as</span>
          <VisualFrame frame={data.frames[2]} size={70} />
          <span className="text-gray-500 font-bold text-sm">is to</span>
          <div className="w-[70px] h-[70px] border-2 border-dashed border-blue-300 rounded-lg flex items-center justify-center">
            <span className="text-2xl text-blue-300 font-bold">?</span>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export function NvrOptionFrames({
  data,
  selectedAnswer,
  correctAnswer,
  showResult,
  onSelect,
}: {
  data: NvrQuestionData;
  selectedAnswer: string;
  correctAnswer: string;
  showResult: boolean;
  onSelect: (letter: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {data.optionFrames.map((f, i) => {
        const letter = String.fromCharCode(65 + i);
        const isSelected = selectedAnswer === letter;
        const isCorrect = showResult && letter === correctAnswer;
        const isWrong = showResult && isSelected && letter !== correctAnswer;

        return (
          <button
            key={i}
            onClick={() => !showResult && onSelect(letter)}
            disabled={showResult}
            className={`relative p-2 rounded-xl border-3 transition-all cursor-pointer disabled:cursor-default ${
              isCorrect
                ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-300"
                : isWrong
                  ? "border-red-400 bg-red-50"
                  : isSelected
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-400 hover:bg-gray-50"
            }`}
          >
            <VisualFrame frame={f} size={75} />
            <div
              className={`absolute -top-2 -left-2 h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${
                isCorrect
                  ? "bg-emerald-600 text-white"
                  : isWrong
                    ? "bg-red-500 text-white"
                    : isSelected
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-600"
              }`}
            >
              {letter}
            </div>
          </button>
        );
      })}
    </div>
  );
}
