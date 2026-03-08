
export interface Task {
  id: string;
  text: string;
  completed: boolean;
  annotation?: string;
}

export interface TimelineEvent {
  id: string;
  time: string;
  label: string;
  subNotes?: string[];
}

export interface JournalEntry {
  date: string;
  highlight: string;
  tasks: Task[];
  timeline: TimelineEvent[];
  notes: string;
}
