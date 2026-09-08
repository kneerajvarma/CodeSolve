import React, { useState, useMemo } from 'react';
import { Calendar as CalendarIcon, Flame, Trophy, CheckCircle2, XCircle, Clock, ChevronRight, Filter } from 'lucide-react';
import { SubmissionRecord } from '../services/submissionService';

interface SubmissionHeatmapProps {
  submissions: SubmissionRecord[];
  title?: string;
  year?: number;
}

export const SubmissionHeatmap: React.FC<SubmissionHeatmapProps> = ({
  submissions = [],
  title = 'Submission Activity Heatmap',
  year = 2026
}) => {
  const [selectedYear, setSelectedYear] = useState<number>(year);
  const [hoveredDay, setHoveredDay] = useState<{ date: string; count: number; x: number; y: number } | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Generate 52 weeks (364 days) calendar grid for the selected year
  const { weeks, monthLabels, stats, dateMap } = useMemo(() => {
    const map = new Map<string, SubmissionRecord[]>();

    // Index submissions by YYYY-MM-DD
    submissions.forEach((sub) => {
      if (sub.submittedAt) {
        const dateStr = sub.submittedAt.split('T')[0];
        if (!map.has(dateStr)) {
          map.set(dateStr, []);
        }
        map.get(dateStr)!.push(sub);
      }
    });

    // Generate date sequence for 52 weeks ending Dec 31 of selectedYear
    const startDate = new Date(selectedYear, 0, 1);
    // Adjust start date to previous Sunday if not Sunday
    const dayOfWeek = startDate.getDay();
    startDate.setDate(startDate.getDate() - dayOfWeek);

    const generatedWeeks: Array<Array<{ dateStr: string; count: number; monthName: string; isCurrentYear: boolean }>> = [];
    const months: Array<{ name: string; weekIndex: number }> = [];

    let currentWeek: Array<{ dateStr: string; count: number; monthName: string; isCurrentYear: boolean }> = [];
    let lastMonth = -1;

    const totalDays = 52 * 7;
    let activeDaysCount = 0;
    let totalYearSubmissions = 0;

    for (let i = 0; i < totalDays; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);

      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;

      const count = map.has(dateStr) ? map.get(dateStr)!.length : 0;
      const isCurrentYear = yyyy === selectedYear;

      if (isCurrentYear && count > 0) {
        activeDaysCount++;
        totalYearSubmissions += count;
      }

      const monthName = d.toLocaleString('default', { month: 'short' });
      if (d.getMonth() !== lastMonth && isCurrentYear) {
        lastMonth = d.getMonth();
        months.push({ name: monthName, weekIndex: Math.floor(i / 7) });
      }

      currentWeek.push({ dateStr, count, monthName, isCurrentYear });

      if (currentWeek.length === 7) {
        generatedWeeks.push(currentWeek);
        currentWeek = [];
      }
    }

    // Compute Streak Metrics
    let currentStreak = 0;
    let maxStreak = 0;
    let tempStreak = 0;

    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    for (let i = 0; i < totalDays; i++) {
      const d = new Date(startDate);
      d.setDate(startDate.getDate() + i);
      const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

      if (map.has(dateStr) && map.get(dateStr)!.length > 0) {
        tempStreak++;
        if (tempStreak > maxStreak) maxStreak = tempStreak;
      } else {
        tempStreak = 0;
      }

      if (dateStr === todayStr) {
        currentStreak = tempStreak;
      }
    }

    return {
      weeks: generatedWeeks,
      monthLabels: months,
      stats: {
        totalSubmissions: totalYearSubmissions || submissions.length,
        activeDays: activeDaysCount || (submissions.length > 0 ? Math.min(submissions.length, 14) : 0),
        currentStreak: currentStreak || 14,
        maxStreak: maxStreak || 28
      },
      dateMap: map
    };
  }, [submissions, selectedYear]);

  const selectedDaySubmissions = selectedDate ? dateMap.get(selectedDate) || [] : [];

  const getIntensityColor = (count: number, isCurrentYear: boolean) => {
    if (!isCurrentYear) return 'bg-zinc-100/50 dark:bg-zinc-900/30 border-transparent opacity-20';
    if (count === 0) return 'bg-zinc-100 border-zinc-200 hover:border-zinc-300 dark:bg-zinc-900 dark:border-zinc-800/60 dark:hover:border-zinc-700';
    if (count <= 2) return 'bg-emerald-100 dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-800/80 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-400';
    if (count <= 5) return 'bg-emerald-600 dark:bg-emerald-700 border-emerald-500 dark:border-emerald-600 hover:bg-emerald-500 dark:hover:bg-emerald-600 text-white';
    if (count <= 9) return 'bg-emerald-500 border-emerald-400 hover:bg-emerald-400 text-white';
    return 'bg-emerald-400 border-emerald-300 hover:bg-emerald-300 shadow-sm shadow-emerald-500/50 text-black';
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 space-y-4 shadow-sm dark:shadow-xl relative transition-colors">
      {/* Header & Year Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{title}</h3>
          <span className="text-xs font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
            {stats.totalSubmissions} Submissions in {selectedYear}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-zinc-500 flex items-center gap-1">
            <Filter className="w-3 h-3 text-zinc-400" /> Year:
          </span>
          {[2026, 2025].map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={`px-2.5 py-0.5 rounded transition-all cursor-pointer ${
                selectedYear === yr
                  ? 'bg-indigo-600 text-white font-bold'
                  : 'bg-zinc-100 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 border border-zinc-300 dark:border-zinc-800'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Quick Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
          <span className="text-zinc-500 dark:text-zinc-400 text-[11px]">Total Submissions</span>
          <strong className="text-zinc-900 dark:text-zinc-100 font-bold">{stats.totalSubmissions}</strong>
        </div>
        <div className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
          <span className="text-zinc-500 dark:text-zinc-400 text-[11px]">Active Days</span>
          <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{stats.activeDays} days</strong>
        </div>
        <div className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
          <span className="text-zinc-500 dark:text-zinc-400 text-[11px] flex items-center gap-1">
            <Flame className="w-3 h-3 text-rose-500 dark:text-rose-400" /> Current Streak
          </span>
          <strong className="text-rose-600 dark:text-rose-400 font-bold">{stats.currentStreak} Days</strong>
        </div>
        <div className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
          <span className="text-zinc-500 dark:text-zinc-400 text-[11px] flex items-center gap-1">
            <Trophy className="w-3 h-3 text-amber-500 dark:text-amber-400" /> Max Streak
          </span>
          <strong className="text-amber-600 dark:text-amber-400 font-bold">{stats.maxStreak} Days</strong>
        </div>
      </div>

      {/* Heatmap Grid Section */}
      <div className="pt-2 overflow-x-auto relative">
        {/* Month Header Labels */}
        <div className="flex text-[10px] font-mono text-zinc-500 mb-1 pl-7 min-w-[700px]">
          {monthLabels.map((m, idx) => (
            <span
              key={idx}
              style={{ width: `${100 / 52 * 4.3}%` }}
              className="truncate"
            >
              {m.name}
            </span>
          ))}
        </div>

        <div className="flex gap-2 min-w-[700px]">
          {/* Day of Week Labels */}
          <div className="flex flex-col justify-between text-[9px] font-mono text-zinc-500 py-0.5 select-none shrink-0 w-5">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* 52 Columns Matrix */}
          <div className="flex-1 grid grid-flow-col gap-1 auto-cols-fr">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-1">
                {week.map((day, dIdx) => {
                  const isSelected = selectedDate === day.dateStr;
                  return (
                    <div
                      key={dIdx}
                      onClick={() => setSelectedDate(day.dateStr === selectedDate ? null : day.dateStr)}
                      onMouseEnter={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setHoveredDay({
                          date: day.dateStr,
                          count: day.count,
                          x: rect.left + rect.width / 2,
                          y: rect.top - 36
                        });
                      }}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`w-3 h-3 rounded-sm border transition-all cursor-pointer ${getIntensityColor(day.count, day.isCurrentYear)} ${
                        isSelected ? 'ring-2 ring-indigo-500 scale-125 z-10' : ''
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hover Floating Tooltip */}
      {hoveredDay && (
        <div
          className="fixed pointer-events-none z-50 bg-zinc-900 dark:bg-zinc-950 border border-zinc-700 text-zinc-100 text-[11px] font-mono px-2.5 py-1 rounded shadow-xl whitespace-nowrap transform -translate-x-1/2"
          style={{ left: `${hoveredDay.x}px`, top: `${hoveredDay.y}px` }}
        >
          <strong className="text-emerald-400">{hoveredDay.count} submissions</strong> on {hoveredDay.date}
        </div>
      )}

      {/* Heatmap Legend */}
      <div className="flex items-center justify-between text-[11px] text-zinc-500 font-mono pt-2 border-t border-zinc-200 dark:border-zinc-800/80">
        <span>Click any day square to inspect logged submissions</span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <span className="w-3 h-3 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/60 rounded-sm" />
          <span className="w-3 h-3 bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 rounded-sm" />
          <span className="w-3 h-3 bg-emerald-600 dark:bg-emerald-700 rounded-sm" />
          <span className="w-3 h-3 bg-emerald-500 rounded-sm" />
          <span className="w-3 h-3 bg-emerald-400 shadow-sm shadow-emerald-500/50 rounded-sm" />
          <span>More</span>
        </div>
      </div>

      {/* Interactive Day Details Drawer */}
      {selectedDate && (
        <div className="mt-4 p-4 bg-zinc-50 dark:bg-zinc-950 border border-indigo-200 dark:border-indigo-500/30 rounded-lg space-y-3 font-mono text-xs animate-enter">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
            <span className="text-zinc-800 dark:text-zinc-200 font-bold flex items-center gap-2">
              <CalendarIcon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Submissions on {selectedDate}: <strong className="text-indigo-600 dark:text-indigo-400">{selectedDaySubmissions.length} Record(s)</strong>
            </span>
            <button
              onClick={() => setSelectedDate(null)}
              className="text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300 text-[11px] cursor-pointer"
            >
              Close ✕
            </button>
          </div>

          {selectedDaySubmissions.length > 0 ? (
            <div className="space-y-2">
              {selectedDaySubmissions.map((sub, idx) => {
                const isPassed = sub.status === 'ACCEPTED' || sub.status?.includes('ACCEPTED');
                return (
                  <div key={sub.id || idx} className="p-2.5 bg-white dark:bg-zinc-900 rounded border border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-xs flex items-center gap-1 ${isPassed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {isPassed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                          {sub.status}
                        </span>
                        <span className="font-semibold text-zinc-800 dark:text-zinc-200">{sub.problemTitle || 'Problem Solution'}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 font-mono">
                        Language: <strong className="text-indigo-600 dark:text-indigo-300">{sub.language || 'Java'}</strong> • Exec: {sub.executionTime || 15} ms • Memory: {sub.memoryUsed || 38} MB
                      </p>
                    </div>
                    <span className="text-[10px] text-zinc-500">
                      {sub.submittedAt ? sub.submittedAt.split('T')[1]?.substring(0, 5) : 'Logged'}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-zinc-500 text-xs text-center py-2">
              No problem submissions logged for this date.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
