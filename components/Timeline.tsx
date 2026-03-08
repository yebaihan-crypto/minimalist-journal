
import React, { useEffect, useRef } from 'react';
import { TimelineEvent } from '../types';

interface TimelineProps {
  events: TimelineEvent[];
  onChange: (events: TimelineEvent[]) => void;
}

const Timeline: React.FC<TimelineProps> = ({ events, onChange }) => {
  const lastEventIdRef = useRef<string | null>(null);

  const addEvent = () => {
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    const newEvent: TimelineEvent = {
      id: Date.now().toString(),
      time,
      label: "新记录",
      subNotes: ["Next step: "]
    };
    lastEventIdRef.current = newEvent.id;
    const updated = [...events, newEvent].sort((a, b) => a.time.localeCompare(b.time));
    onChange(updated);
  };

  const updateEvent = (id: string, updates: Partial<TimelineEvent>) => {
    onChange(events.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const addSubNote = (eventId: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    const subNotes = [...(event.subNotes || []), ""];
    updateEvent(eventId, { subNotes });
  };

  const updateSubNote = (eventId: string, index: number, value: string) => {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    const subNotes = [...(event.subNotes || [])];
    subNotes[index] = value;
    updateEvent(eventId, { subNotes });
  };

  const deleteEvent = (eventId: string) => {
    onChange(events.filter(e => e.id !== eventId));
  };

  return (
    <div className="relative pb-20">
      {/* Backbone Line */}
      <div className="absolute left-[39px] top-0 bottom-0 w-[2px] bg-gray-100"></div>

      <div className="space-y-12">
        {events.map((event) => (
          <div key={event.id} className="relative flex gap-6 group">
            {/* Time Label & Node */}
            <div className="w-20 pt-1 flex flex-col items-end">
              <span className="text-xs font-mono font-bold text-gray-400 group-hover:text-gray-900 transition-colors">
                {event.time}
              </span>
              <div className="absolute left-[36px] top-3 w-2 h-2 rounded-full bg-white border-2 border-gray-300 z-10 group-hover:border-blue-500 transition-colors"></div>
            </div>

            {/* Content Card */}
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <input
                  ref={(el) => {
                    if (el && event.id === lastEventIdRef.current) {
                      setTimeout(() => {
                        el.focus();
                        el.select();
                        lastEventIdRef.current = null;
                      }, 100);
                    }
                  }}
                  type="text"
                  value={event.label}
                  onChange={(e) => updateEvent(event.id, { label: e.target.value })}
                  placeholder="记录内容..."
                  className="handwritten text-xl text-gray-800 bg-transparent border-none outline-none w-full"
                />
                <button
                  onClick={() => deleteEvent(event.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-50 rounded text-gray-300 hover:text-red-500 transition-all"
                  title="删除"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Sub-notes */}
              {event.subNotes && event.subNotes.length > 0 && (
                <div className="mt-2 space-y-2 border-l-2 border-gray-50 pl-4 py-1">
                  {event.subNotes.map((note, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-sm text-gray-500">
                      <span className="mt-1.5 w-1 h-1 rounded-full bg-gray-300 shrink-0"></span>
                      <input
                        type="text"
                        value={note}
                        onChange={(e) => updateSubNote(event.id, idx, e.target.value)}
                        placeholder="补充细节..."
                        className="bg-transparent border-none outline-none w-full py-0.5 hover:bg-gray-50/50 rounded px-1 transition-colors"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Button */}
      <div className="mt-12 ml-10">
        <button
          onClick={addEvent}
          className="flex items-center gap-3 text-gray-300 hover:text-blue-500 transition-all group"
        >
          <div className="w-8 h-8 rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center group-hover:border-blue-300 transition-colors">
            <span className="text-xl leading-none font-light mb-0.5">+</span>
          </div>
          <span className="text-[10px] font-black tracking-[0.2em] uppercase">Add Moment</span>
        </button>
      </div>
    </div>
  );
};

export default Timeline;
