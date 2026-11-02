"use client";

import { ReactNode } from "react";

// Support indicators
function FullSupport({ color = "neutral" }: { color?: string }) {
  const colorClasses: Record<string, string> = {
    neutral: "bg-neutral-100 text-neutral-600",
    red: "bg-red-100 text-red-600",
    sky: "bg-sky-100 text-sky-600",
    violet: "bg-violet-100 text-violet-600",
    blue: "bg-blue-100 text-blue-600",
    orange: "bg-orange-100 text-orange-600",
    teal: "bg-teal-100 text-teal-600",
    amber: "bg-amber-100 text-amber-600",
    green: "bg-green-100 text-green-600",
  };

  return (
    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${colorClasses[color]}`}>
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

function PartialSupport({ color = "neutral" }: { color?: string }) {
  const colorClasses: Record<string, string> = {
    neutral: "bg-neutral-50 bg-neutral-400",
    red: "bg-red-50 bg-red-400",
    sky: "bg-sky-50 bg-sky-400",
    violet: "bg-violet-50 bg-violet-400",
    blue: "bg-blue-50 bg-blue-400",
    orange: "bg-orange-50 bg-orange-400",
    teal: "bg-teal-50 bg-teal-400",
    amber: "bg-amber-50 bg-amber-400",
    green: "bg-green-50 bg-green-400",
  };

  const bgClass = colorClasses[color]?.split(" ")[0] || "bg-neutral-50";
  const dotClass = colorClasses[color]?.split(" ")[1] || "bg-neutral-400";

  return (
    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full ${bgClass}`}>
      <span className={`w-2 h-2 rounded-full ${dotClass}`}></span>
    </span>
  );
}

function NoSupport() {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-neutral-100">
      <span className="w-1.5 h-0.5 rounded-full bg-neutral-300"></span>
    </span>
  );
}

// Types
export type SupportLevel = "full" | "partial" | "none";

export interface ComparisonColumn {
  name: string;
  subtitle?: string;
  color: string;
  icon?: ReactNode;
}

export interface ComparisonRow {
  feature: string;
  values: SupportLevel[];
}

export interface ComparisonSection {
  title: string;
  rows: ComparisonRow[];
}

interface ComparisonTableProps {
  columns: ComparisonColumn[];
  sections: ComparisonSection[];
  className?: string;
}

// Main comparison table component
export function ComparisonTable({ columns, sections, className = "" }: ComparisonTableProps) {
  const columnCount = columns.length + 1; // +1 for feature column

  // Calculate grid template based on column count
  const getGridTemplate = () => {
    switch (columns.length) {
      case 2:
        return "grid-cols-[1fr_minmax(100px,140px)_minmax(100px,140px)] md:grid-cols-[1fr_160px_160px]";
      case 3:
        return "grid-cols-[1fr_minmax(80px,110px)_minmax(80px,110px)_minmax(80px,110px)] md:grid-cols-[1fr_140px_140px_140px]";
      case 4:
        return "grid-cols-[1fr_minmax(70px,100px)_minmax(70px,100px)_minmax(70px,100px)_minmax(70px,100px)] md:grid-cols-[1fr_120px_120px_120px_120px]";
      default:
        return "grid-cols-[1fr_repeat(auto-fit,minmax(100px,140px))]";
    }
  };

  const gridTemplate = getGridTemplate();

  // Get color class for header background
  const getHeaderBgColor = (color: string) => {
    const colors: Record<string, string> = {
      red: "bg-red-50",
      sky: "bg-sky-50",
      violet: "bg-violet-50",
      blue: "bg-blue-50",
      orange: "bg-orange-50",
      teal: "bg-teal-50",
      amber: "bg-amber-50",
      green: "bg-green-50",
      neutral: "bg-neutral-50",
    };
    return colors[color] || "bg-neutral-50";
  };

  const getHeaderTextColor = (color: string) => {
    const colors: Record<string, string> = {
      red: "text-red-900",
      sky: "text-sky-900",
      violet: "text-violet-900",
      blue: "text-blue-900",
      orange: "text-orange-900",
      teal: "text-teal-900",
      amber: "text-amber-900",
      green: "text-green-900",
      neutral: "text-neutral-900",
    };
    return colors[color] || "text-neutral-900";
  };

  const getSubtitleColor = (color: string) => {
    const colors: Record<string, string> = {
      red: "text-red-600",
      sky: "text-sky-600",
      violet: "text-violet-600",
      blue: "text-blue-600",
      orange: "text-orange-600",
      teal: "text-teal-600",
      amber: "text-amber-600",
      green: "text-green-600",
      neutral: "text-neutral-600",
    };
    return colors[color] || "text-neutral-600";
  };

  const getIconBgColor = (color: string) => {
    const colors: Record<string, string> = {
      red: "bg-red-500",
      sky: "bg-sky-500",
      violet: "bg-violet-500",
      blue: "bg-blue-500",
      orange: "bg-orange-500",
      teal: "bg-teal-500",
      amber: "bg-amber-500",
      green: "bg-green-500",
      neutral: "bg-neutral-500",
    };
    return colors[color] || "bg-neutral-500";
  };

  return (
    <div className={`bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm ${className}`}>
      {/* Header Row */}
      <div className={`${gridTemplate} border-b border-neutral-200`}>
        <div className="p-4 md:p-5 bg-neutral-50"></div>
        {columns.map((col, i) => (
          <div
            key={i}
            className={`p-3 md:p-4 ${getHeaderBgColor(col.color)} border-l border-neutral-200 text-center`}
          >
            {col.icon && (
              <div className={`w-8 h-8 md:w-10 md:h-10 rounded-lg ${getIconBgColor(col.color)} flex items-center justify-center mx-auto mb-1 md:mb-2`}>
                {col.icon}
              </div>
            )}
            <p className={`font-semibold text-xs md:text-sm ${getHeaderTextColor(col.color)}`}>{col.name}</p>
            {col.subtitle && (
              <p className={`text-[10px] md:text-xs ${getSubtitleColor(col.color)} hidden sm:block`}>{col.subtitle}</p>
            )}
          </div>
        ))}
      </div>

      {/* Sections */}
      {sections.map((section, sectionIndex) => (
        <div key={sectionIndex}>
          {/* Section Header */}
          <div className={`${gridTemplate} bg-neutral-100 border-b border-neutral-200`}>
            <div className="p-2 md:p-3 px-4 md:px-5 text-[10px] md:text-xs font-semibold text-neutral-500 uppercase tracking-wider">
              {section.title}
            </div>
            {columns.map((_, i) => (
              <div key={i} className="p-2 md:p-3 border-l border-neutral-200"></div>
            ))}
          </div>

          {/* Section Rows */}
          {section.rows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={`${gridTemplate} ${rowIndex % 2 === 0 ? 'bg-white' : 'bg-neutral-50/50'} ${
                rowIndex === section.rows.length - 1 && sectionIndex === sections.length - 1
                  ? ''
                  : 'border-b border-neutral-100'
              }`}
            >
              <div className="p-3 md:p-4 px-4 md:px-5 text-xs md:text-sm text-neutral-700">{row.feature}</div>
              {row.values.map((value, valueIndex) => (
                <div key={valueIndex} className="p-3 md:p-4 border-l border-neutral-100 flex items-center justify-center">
                  {value === "full" ? (
                    <FullSupport color={columns[valueIndex]?.color || "neutral"} />
                  ) : value === "partial" ? (
                    <PartialSupport color={columns[valueIndex]?.color || "neutral"} />
                  ) : (
                    <NoSupport />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// Legend component
export function ComparisonLegend({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-4 md:gap-6 text-xs md:text-sm text-neutral-500 ${className}`}>
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-5 h-5 md:w-6 md:h-6 rounded-full bg-neutral-100">
          <svg className="w-3 h-3 md:w-3.5 md:h-3.5 text-neutral-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <span>Full Support</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-5 h-5 md:w-6 md:h-6 rounded-full bg-neutral-100">
          <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-neutral-400"></span>
        </span>
        <span>Partial/Basic</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center w-5 h-5 md:w-6 md:h-6 rounded-full bg-neutral-100">
          <span className="w-1 h-0.5 md:w-1.5 md:h-0.5 rounded-full bg-neutral-300"></span>
        </span>
        <span>Not Available</span>
      </div>
    </div>
  );
}

// Simple two-column comparison for pricing or specs
export interface SimpleComparisonRow {
  label: string;
  values: string[];
}

interface SimpleComparisonTableProps {
  columns: string[];
  rows: SimpleComparisonRow[];
  className?: string;
}

export function SimpleComparisonTable({ columns, rows, className = "" }: SimpleComparisonTableProps) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b-2 border-neutral-200">
            <th className="text-left p-3 md:p-4 font-semibold text-neutral-900 text-sm"></th>
            {columns.map((col, i) => (
              <th key={i} className="text-center p-3 md:p-4 font-semibold text-neutral-900 text-sm bg-neutral-50">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={`border-b border-neutral-100 ${i % 2 === 0 ? '' : 'bg-neutral-50/50'}`}>
              <td className="p-3 md:p-4 text-sm text-neutral-600">{row.label}</td>
              {row.values.map((value, j) => (
                <td key={j} className="p-3 md:p-4 text-center text-sm font-medium text-neutral-900">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
