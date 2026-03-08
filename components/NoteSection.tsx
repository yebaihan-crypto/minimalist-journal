
import React from 'react';

interface NoteSectionProps {
  content: string;
  onChange: (content: string) => void;
}

const NoteSection: React.FC<NoteSectionProps> = ({ content, onChange }) => {
  return (
    <div className="flex gap-4 items-start">
      <div className="text-2xl mt-1 text-gray-700">✿</div>
      <textarea 
        className="flex-1 bg-transparent border-none outline-none handwritten text-xl leading-relaxed text-gray-700 resize-none h-32 placeholder:text-gray-200"
        value={content}
        onChange={(e) => onChange(e.target.value)}
        placeholder="How was your day? Any delicious food?"
      />
    </div>
  );
};

export default NoteSection;
