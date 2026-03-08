import React, { useState, useEffect } from 'react';
import { JournalEntry } from './types';
import JournalPage from './components/JournalPage';
import { supabase } from './src/lib/supabase';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [timelineDate, setTimelineDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [entries, setEntries] = useState<Record<string, JournalEntry>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load entries from Supabase on mount
  useEffect(() => {
    const fetchEntries = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('journal_entries')
          .select('*');

        if (error) throw error;

        if (data && data.length > 0) {
          const loadedEntries: Record<string, JournalEntry> = {};
          data.forEach(item => {
            loadedEntries[item.date] = item.entry_data;
          });
          setEntries(loadedEntries);
        } else {
          // Fallback initial data if database is empty
          const today = new Date().toISOString().split('T')[0];
          const initialEntries: Record<string, JournalEntry> = {
            [today]: {
              date: today,
              highlight: "保持探索生活的热情。",
              tasks: [
                { id: '1', text: "记录今天的心情", completed: false, annotation: "" },
              ],
              timeline: [],
              notes: ""
            }
          };
          setEntries(initialEntries);
        }
      } catch (err) {
        console.error("Error fetching entries:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEntries();
  }, []);

  const currentEntry = entries[currentDate] || {
    date: currentDate,
    highlight: "",
    tasks: [],
    timeline: [],
    notes: ""
  };

  const saveToSupabase = async (date: string, entryData: JournalEntry) => {
    try {
      const { error } = await supabase
        .from('journal_entries')
        .upsert({ 
          date: date, 
          entry_data: entryData 
        }, { onConflict: 'date' });

      if (error) throw error;
    } catch (err) {
      console.error("Failed to save to Supabase:", err);
    }
  };

  const updateEntry = (updated: JournalEntry) => {
    setEntries(prev => ({
      ...prev,
      [currentDate]: updated
    }));
    saveToSupabase(currentDate, updated);
  };

  const updateTimelineEntry = (date: string, updated: JournalEntry) => {
    setEntries(prev => ({
      ...prev,
      [date]: updated
    }));
    saveToSupabase(date, updated);
  };

  const handleAIInspire = async () => {
    setIsGenerating(true);
    try {
      // Call the secure Netlify serverless function instead of exposing API key
      const response = await fetch('/.netlify/functions/gemini', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tasks: currentEntry.tasks,
          notes: currentEntry.notes
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch from serverless function');
      }

      const data = await response.json();
      const newHighlight = data.highlight || "保持探索生活的热情。";
      
      const newEntry = { ...currentEntry, highlight: newHighlight };
      updateEntry(newEntry);
      
    } catch (error) {
      console.error("AI Generation Error:", error);
      // Fallback
      updateEntry({ ...currentEntry, highlight: "生活需要一些静心时刻。" });
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading && Object.keys(entries).length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading journal...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 gap-8">
      <div className="relative animate-in fade-in slide-in-from-bottom-4 duration-700">
        <JournalPage
          entry={currentEntry}
          onUpdate={updateEntry}
          onInspire={handleAIInspire}
          isGenerating={isGenerating}
          timelineDate={timelineDate}
          onTimelineDateChange={setTimelineDate}
          entries={entries}
          onUpdateTimelineEntry={updateTimelineEntry}
        />

        {/* Washi Tape Decorations */}
        <div className="absolute -top-6 left-1/4 w-32 h-10 bg-blue-300/40 -rotate-2 pointer-events-none rounded-sm border-x border-white/50"></div>
        <div className="absolute -top-4 right-1/4 w-24 h-8 bg-yellow-200/50 rotate-3 pointer-events-none rounded-sm border-x border-white/50"></div>
      </div>

      <footer className="text-gray-400 text-[10px] tracking-[0.3em] font-black uppercase pb-8">
        Life Fragments & Logic
      </footer>
    </div>
  );
};

export default App;
