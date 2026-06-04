import { useState, useEffect, useCallback } from 'react';

// Helper: convert file to base64
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function useChats() {
  const [chats, setChats] = useState(() => {
    try {
      const saved = localStorage.getItem('chats');
      return saved ? JSON.parse(saved) : [{ id: Date.now(), title: 'New Chat', messages: [] }];
    } catch {
      return [{ id: Date.now(), title: 'New Chat', messages: [] }];
    }
  });

  const [activeChatId, setActiveChatId] = useState(() => {
    return Number(localStorage.getItem('activeChatId')) || null;
  });

  const [loading, setLoading] = useState(false);

  // Persist to localStorage whenever chats or activeChatId change
  useEffect(() => {
    localStorage.setItem('chats', JSON.stringify(chats));
    localStorage.setItem('activeChatId', activeChatId);
  }, [chats, activeChatId]);

  // Auto-select first chat when none is active
  useEffect(() => {
    if (!activeChatId && chats.length > 0) {
      setActiveChatId(chats[0].id);
    }
  }, [chats, activeChatId]);

  const activeChat = chats.find(c => c.id === activeChatId) ?? chats[0];

  const createNewChat = () => {
    const newChat = { id: Date.now(), title: 'New Chat', messages: [] };
    setChats(prev => [...prev, newChat]);
    setActiveChatId(newChat.id);
  };

  const sendMessage = async (input, attachments = []) => {
    const hasText = input.trim().length > 0;
    const hasFiles = attachments.length > 0;
    if (!hasText && !hasFiles) return;

    const userMessage = {
      role: 'user',
      content: input,
      ...(hasFiles && {
        attachments: attachments.map(({ id, name, size, sizeFormatted, icon }) => ({
          id, name, size, sizeFormatted, icon,
        })),
      }),
    };

    const updatedChats = chats.map(chat => {
      if (chat.id !== activeChatId) return chat;
      return {
        ...chat,
        messages: [...chat.messages, userMessage],
        title: chat.messages.length === 0
          ? (input.substring(0, 20) || attachments[0]?.name?.substring(0, 20) || 'New Chat')
          : chat.title,
      };
    });

    setChats(updatedChats);
    setLoading(true);

    try {
      const currentChat = updatedChats.find(c => c.id === activeChatId);

      // Convert attachments to base64
      const filesWithBase64 = await Promise.all(
        attachments.map(async f => ({
          name: f.name,
          type: f.type,
          size: f.size,
          base64: await fileToBase64(f.raw),
        }))
      );

      // Build API messages: include files only in the last user message
      const apiMessages = currentChat.messages.map((msg, idx) => {
        const isLastMessage = idx === currentChat.messages.length - 1;
        return {
          role: msg.role,
          content: msg.content,
          ...(isLastMessage && filesWithBase64.length > 0 && { files: filesWithBase64 }),
        };
      });

      const apiBase = import.meta.env.VITE_API_URL
        || `${window.location.protocol}//${window.location.hostname}:5000`;
      const res = await fetch(`${apiBase}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });
      const data = await res.json();

      setChats(prev =>
        prev.map(chat =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, { role: 'assistant', content: data.reply }] }
            : chat
        )
      );
    } catch (err) {
      console.error('Chat API error:', err);
    } finally {
      setLoading(false);
    }
  };

  return { chats, activeChatId, setActiveChatId, activeChat, loading, createNewChat, sendMessage };
}
