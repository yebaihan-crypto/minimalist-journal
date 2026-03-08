
import React from 'react';
import { JournalEntry } from '../types';
import Checklist from './Checklist';
import TimelineCarousel from './TimelineCarousel';
import NoteSection from './NoteSection';

interface JournalPageProps {
  entry: JournalEntry;
  onUpdate: (entry: JournalEntry) => void;
  onInspire: () => void;
  isGenerating: boolean;
  timelineDate: string;
  onTimelineDateChange: (date: string) => void;
  entries: Record<string, JournalEntry>;
  onUpdateTimelineEntry: (date: string, entry: JournalEntry) => void;
}

const JournalPage: React.FC<JournalPageProps> = ({
  entry,
  onUpdate,
  onInspire,
  isGenerating,
  timelineDate,
  onTimelineDateChange,
  entries,
  onUpdateTimelineEntry
}) => {
  // Robust date formatting: MM/DD with fallback
  const dateParts = (timelineDate || '').split('-');
  const formattedDate = dateParts.length === 3 ? `${dateParts[1]}/${dateParts[2]}` : '??/??';

  // Calculate day of week index
  const dateObj = new Date(timelineDate);
  const dayOfWeek = isNaN(dateObj.getTime()) ? 0 : dateObj.getDay();
  // Adjust to 0=Mon, 6=Sun
  const adjustedDay = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  return (
    <div className="w-[850px] min-h-[1100px] bg-[#fdfcf7] journal-shadow flex flex-col border border-gray-200 overflow-hidden relative">
      {/* Header Section - Robust visibility ensured by flex-shrink-0 */}
      <div className="flex-shrink-0 flex border-b-2 border-gray-100 h-36 items-center px-12 gap-12 bg-white/70 backdrop-blur-sm z-10">
        <div className="flex flex-col min-w-[140px]">
          <span className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] mb-1"># DATE</span>
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-black text-gray-900 tracking-tighter tabular-nums leading-none">{formattedDate}</span>
          </div>
          <div className="flex gap-2 mt-3">
            {weekDays.map((day, i) => (
              <div key={day} className="flex flex-col items-center">
                <span className={`text-[9px] font-black transition-colors ${i === adjustedDay ? 'text-blue-500' : 'text-gray-200'}`}>
                  {day[0]}
                </span>
                {i === adjustedDay && <div className="w-1 h-1 bg-blue-500 rounded-full mt-0.5"></div>}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col group relative">
          <div className="flex justify-between items-center mb-1.5">
            <div className="relative">
              <span className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em] relative z-10"># HIGHLIGHT</span>
              {/* Highlight background */}
              <div className="absolute -bottom-0.5 -left-1 w-[110%] h-2 bg-yellow-200/40 -rotate-1"></div>
            </div>
            <button
              onClick={onInspire}
              disabled={isGenerating}
              className="text-[9px] bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700 font-black opacity-0 group-hover:opacity-100 transition-all transform hover:scale-105 shadow-sm"
            >
              {isGenerating ? 'ANALYZING...' : '✦ AI INSPIRE'}
            </button>
          </div>
          <div className="relative">
            <input
              type="text"
              className="text-3xl font-normal bg-transparent border-none outline-none text-gray-800 w-full placeholder:text-gray-200 min-h-[50px] brush-font"
              value={entry.highlight}
              onChange={(e) => onUpdate({ ...entry, highlight: e.target.value })}
              placeholder="记录今日的高光瞬间..."
            />
          </div>
          {/* Accent Line */}
          <div className="h-[1.5px] bg-gray-900/10 w-full mt-1 rounded-full"></div>
        </div>
      </div>

      {/* Body Section */}
      <div className="flex-1 flex border-b border-gray-100">
        {/* Left Column: Checklist */}
        <div className="w-[45%] border-r border-gray-100 bg-[#f8f9ff]/40 paper-grid p-10">
          <div className="relative mb-8">
            <div className="bg-[#ffeb3b] text-black px-5 py-2 inline-block font-black text-[11px] tracking-[0.2em] -rotate-1 shadow-sm border border-black/5">
              PLANNER
            </div>
            <div className="absolute -right-3 top-1 text-gray-300 text-2xl rotate-45">✧</div>
          </div>

          <Checklist
            tasks={entry.tasks}
            onChange={(tasks) => onUpdate({ ...entry, tasks })}
          />
        </div>

        {/* Right Column: Timeline */}
        <div className="flex-1 p-10 relative bg-white/40">
          <TimelineCarousel
            timelineDate={timelineDate}
            onDateChange={onTimelineDateChange}
            entries={entries}
            onUpdateEntry={onUpdateTimelineEntry}
          />
        </div>
      </div>

      {/* Footer Section */}
      <div className="h-64 p-12 flex flex-col bg-white shrink-0">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]"># DAY'S NOTE</span>
          <div className="flex-1 h-[1px] bg-gray-100"></div>
          <span className="text-gray-200 text-xs">✍</span>
        </div>
        <NoteSection
          content={entry.notes}
          onChange={(notes) => onUpdate({ ...entry, notes })}
        />
      </div>

      {/* Physical Notebook Binding Details */}
      <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-gray-200/40 via-gray-100/10 to-transparent"></div>
      <div className="absolute left-[3px] top-0 bottom-0 w-[1px] bg-white/60"></div>
      <div className="absolute left-[5px] top-0 bottom-0 w-[0.5px] bg-gray-300/20"></div>
    </div>
  );
};

export default JournalPage;
