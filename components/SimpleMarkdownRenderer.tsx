
import React from 'react';

interface SimpleMarkdownRendererProps {
  markdown: string;
}

export const SimpleMarkdownRenderer: React.FC<SimpleMarkdownRendererProps> = ({ markdown }) => {
  const lines = markdown.split('\n').filter(line => line.trim() !== '');

  const renderLine = (line: string, index: number) => {
    // ### Header
    if (line.startsWith('### ')) {
      return <h3 key={index} className="text-xl font-bold mt-4 mb-2 text-yellow-400">{line.substring(4)}</h3>;
    }
    // **Bold** text
    const boldRegex = /\*\*(.*?)\*\*/g;
    const parts = line.split(boldRegex);

    const styledParts = parts.map((part, i) => {
      if (i % 2 === 1) { // This is a bold part
        return <strong key={i} className="font-bold text-yellow-400">{part}</strong>;
      }
      return part;
    });

    // - List item
    if (line.trim().startsWith('- ')) {
      return <li key={index} className="ml-5 list-disc text-slate-300">{styledParts.slice(1)}</li>;
    }
    
    // Regular paragraph
    return <p key={index} className="my-2 text-slate-300">{styledParts}</p>;
  };

  return <div className="prose prose-invert max-w-none space-y-2">{lines.map(renderLine)}</div>;
};
