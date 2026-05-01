import { Bot, User } from 'lucide-react';

export default function ChatBubble({ role, children, fallback = false }) {
  const isUser = role === 'user';

  // Simple markdown-like formatting for AI responses
  const formatContent = (content) => {
    if (typeof content !== 'string') return content;
    
    // Split by newlines and process
    return content.split('\n').map((line, i) => {
      // Bold text with **
      let formatted = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      // Bullet points
      if (line.startsWith('- ')) {
        return (
          <li key={i} className="ml-4 list-disc" dangerouslySetInnerHTML={{ __html: formatted.slice(2) }} />
        );
      }
      // Numbered items
      if (/^\d+\.\s/.test(line)) {
        return (
          <li key={i} className="ml-4 list-decimal" dangerouslySetInnerHTML={{ __html: formatted.replace(/^\d+\.\s/, '') }} />
        );
      }
      // Empty lines
      if (!line.trim()) {
        return <br key={i} />;
      }
      // Regular text
      return (
        <p key={i} dangerouslySetInnerHTML={{ __html: formatted }} />
      );
    });
  };

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser 
          ? 'bg-brand-600' 
          : 'bg-gradient-to-br from-brand-100 to-brand-200'
      }`}>
        {isUser ? (
          <User className="w-4 h-4 text-white" />
        ) : (
          <Bot className="w-4 h-4 text-brand-600" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`max-w-[80%] ${isUser ? 'text-right' : 'text-left'}`}>
        <div className={`inline-block rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser 
            ? 'bg-brand-600 text-white rounded-tr-md' 
            : 'bg-white border border-slate-100 text-slate-700 shadow-sm rounded-tl-md'
        }`}>
          <div className="space-y-1">
            {formatContent(children)}
          </div>
        </div>
        
        {/* Fallback indicator */}
        {fallback && !isUser && (
          <p className="mt-1 text-xs font-medium text-warning-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-warning-500" />
            Offline response
          </p>
        )}
      </div>
    </div>
  );
}
