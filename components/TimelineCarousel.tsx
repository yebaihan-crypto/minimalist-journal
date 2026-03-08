
import React, { useState, useRef } from 'react';
import { JournalEntry } from '../types';
import Timeline from './Timeline';

interface TimelineCarouselProps {
    timelineDate: string;
    onDateChange: (date: string) => void;
    entries: Record<string, JournalEntry>;
    onUpdateEntry: (date: string, entry: JournalEntry) => void;
}

const TimelineCarousel: React.FC<TimelineCarouselProps> = ({
    timelineDate,
    onDateChange,
    entries,
    onUpdateEntry
}) => {
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [currentX, setCurrentX] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);

    const currentEntry = entries[timelineDate] || {
        date: timelineDate,
        highlight: "",
        tasks: [],
        timeline: [],
        notes: ""
    };

    const handleStart = (clientX: number) => {
        setIsDragging(true);
        setStartX(clientX);
        setCurrentX(0);
    };

    const handleMove = (clientX: number) => {
        if (!isDragging) return;
        const diff = clientX - startX;
        setCurrentX(diff);
    };

    const handleEnd = () => {
        if (!isDragging) return;
        setIsDragging(false);

        const threshold = 100;
        if (currentX > threshold) {
            // Swipe right - previous day
            navigateDate(-1);
        } else if (currentX < -threshold) {
            // Swipe left - next day
            navigateDate(1);
        }
        setCurrentX(0);
    };

    const navigateDate = (days: number) => {
        const date = new Date(timelineDate);
        date.setDate(date.getDate() + days);
        onDateChange(date.toISOString().split('T')[0]);
    };

    const formatDateDisplay = (dateStr: string) => {
        const date = new Date(dateStr);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const dateOnly = dateStr;
        const todayStr = today.toISOString().split('T')[0];
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        const tomorrowStr = tomorrow.toISOString().split('T')[0];

        if (dateOnly === todayStr) return '今天';
        if (dateOnly === yesterdayStr) return '昨天';
        if (dateOnly === tomorrowStr) return '明天';

        const [year, month, day] = dateStr.split('-');
        return `${month}/${day}`;
    };

    return (
        <div className="h-full flex flex-col relative">
            {/* Date Indicator */}
            <div className="flex items-center justify-between mb-8">
                <div className="text-[10px] font-black text-gray-300 tracking-[0.3em] uppercase">
                    # TIMELINE
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => navigateDate(-1)}
                        className="p-1 hover:bg-gray-100 rounded transition text-gray-300 hover:text-gray-600"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <span className="text-xs font-mono font-bold text-gray-400 min-w-[60px] text-center">
                        {formatDateDisplay(timelineDate)}
                    </span>
                    <button
                        onClick={() => navigateDate(1)}
                        className="p-1 hover:bg-gray-100 rounded transition text-gray-300 hover:text-gray-600"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Swipeable Timeline Container */}
            <div
                ref={containerRef}
                className="flex-1 overflow-hidden cursor-grab active:cursor-grabbing select-none"
                onMouseDown={(e) => handleStart(e.clientX)}
                onMouseMove={(e) => handleMove(e.clientX)}
                onMouseUp={handleEnd}
                onMouseLeave={handleEnd}
                onTouchStart={(e) => handleStart(e.touches[0].clientX)}
                onTouchMove={(e) => handleMove(e.touches[0].clientX)}
                onTouchEnd={handleEnd}
            >
                <div
                    className="transition-transform duration-200 ease-out h-full"
                    style={{
                        transform: `translateX(${currentX}px)`,
                        opacity: isDragging ? 0.8 : 1
                    }}
                >
                    <Timeline
                        events={currentEntry.timeline}
                        onChange={(timeline) => onUpdateEntry(timelineDate, { ...currentEntry, timeline })}
                    />
                </div>
            </div>
        </div>
    );
};

export default TimelineCarousel;
