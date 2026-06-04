import ReactMarkdown from 'react-markdown';
import CodeBlock from './CodeBlock';

function AttachmentChips({ attachments }) {
  if (!attachments?.length) return null;
  return (
    <div className="msg-attachments">
      {attachments.map(f => (
        <span key={f.id} className="msg-attachment-chip">
          <span>{f.icon}</span>
          <span className="msg-attachment-name">{f.name}</span>
          <span className="msg-attachment-size">{f.sizeFormatted}</span>
        </span>
      ))}
    </div>
  );
}

export default function MessageBubble({ message }) {
  const { role, content, attachments } = message;

  return (
    <div className={`message-wrapper ${role}`}>
      <div className="avatar">{role === 'user' ? 'U' : 'AT'}</div>
      <div className="message-bubble">
        {attachments?.length > 0 && <AttachmentChips attachments={attachments} />}
        <ReactMarkdown
          components={{
            // react-markdown v10 compatible: detect block code by language-* className
            code({ node, children, className, ...props }) {
              const match = /language-(\w+)/.exec(className || '');
              if (!match) {
                // Inline code — no language className
                return <code className={className} {...props}>{children}</code>;
              }
              return (
                <CodeBlock
                  language={match[1]}
                  value={String(children).replace(/\n$/, '')}
                />
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
