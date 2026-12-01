import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { MessageCircle, X } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { apiPost } from '@/lib/api-client';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { buttonVariants } from '@/components/ui/button';

interface ChatCourse {
  slug: string;
  title: string;
  description: string;
  categories: string[];
  type: 'video' | 'text';
  link: string;
}

interface ChatDocSource {
  docTitle: string;
  sectionTitle: string;
  url: string;
}

interface ChatResult {
  answer: string;
  courses: ChatCourse[];
  sources: ChatDocSource[];
  mode: 'chat' | 'keyword' | 'doc';
  found: boolean;
}

interface ChatMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  courses?: ChatCourse[];
  sources?: ChatDocSource[];
}

export interface GraphChatNode {
  id: string;
  label: string;
}

/**
 * 图谱内嵌对话浮窗，参照 ai-shifu IVD 知识树页的弹出式 LLM 对话窗：
 * 右下角浮出、点节点带上下文开聊、Enter 发送、Shift+Enter 换行、
 * 输入框自适应高度（最高 100px）。
 * 后端走 wiki AI 学习助手同一接口（/api/ai-assistant/chat），
 * 因此回答整段返回、不做流式——IVD 页是 SSE 逐字流，wiki 接口暂不支持。
 */
export function GraphChatPanel({
  open,
  node,
  onClose,
}: {
  open: boolean;
  node: GraphChatNode | null;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const idRef = useRef(0);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // 上次自动开聊的节点 id；面板关着重开同一节点时不重发。
  const greetedRef = useRef<string | null>(null);
  const mutation = useMutation({
    mutationFn: (vars: {
      query: string;
      history: { role: 'user' | 'assistant'; content: string }[];
    }) => apiPost<ChatResult>('/api/ai-assistant/chat', vars),
    onSuccess: (data) => {
      setMessages((prev) => [
        ...prev,
        {
          id: ++idRef.current,
          role: 'assistant',
          text: data.answer,
          courses: data.courses,
          sources: data.sources,
        },
      ]);
    },
    onError: () => {
      setError(m['graph.chat.error']());
    },
  });

  const send = (text: string, base: ChatMessage[] = messages) => {
    const trimmed = text.trim();
    if (!trimmed || mutation.isPending) return;
    const history = base
      .slice(-20)
      .map((msg) => ({ role: msg.role, content: msg.text }));
    setMessages((prev) => [
      ...prev,
      { id: ++idRef.current, role: 'user', text: trimmed },
    ]);
    setInput('');
    setError('');
    mutation.mutate({ query: trimmed, history });
  };

  // 面板为某节点打开时，清空旧对话、按节点自动问一遍
  //（与“向助手提问”跳 AI 助手页带的问题同一句）。
  useEffect(() => {
    if (!open || !node) return;
    if (greetedRef.current === node.id) return;
    greetedRef.current = node.id;
    setMessages([]);
    send(m['graph.ask_template']({ node: node.label }), []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, node?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, mutation.isPending]);

  // 输入框自适应高度（最高 100px，与 IVD 页同式）。
  const autoresize = () => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 100)}px`;
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label={m['graph.chat.title']()}
      className="border-border bg-card fixed right-4 bottom-4 z-50 flex h-[min(70vh,560px)] w-[min(92vw,380px)] flex-col rounded-2xl border shadow-xl"
    >
      <div className="border-border flex items-center gap-2 border-b px-4 py-3">
        <MessageCircle className="text-primary size-4 shrink-0" />
        <span className="min-w-0 flex-1 truncate text-sm font-medium">
          {m['graph.chat.title']()}
          {node && (
            <span className="bg-muted ml-2 rounded-full px-2 py-0.5 text-xs font-normal">
              {node.label}
            </span>
          )}
        </span>
        <Link
          href="/ai-assistant"
          target="_blank"
          className="text-muted-foreground hover:text-primary shrink-0 text-xs underline"
        >
          {m['graph.chat.open_full']()}
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label={m['graph.chat.close']()}
          className="text-muted-foreground hover:text-primary shrink-0 rounded-full p-1"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {messages.length === 0 && !mutation.isPending && (
          <p className="text-muted-foreground py-6 text-center text-xs">
            {m['graph.chat.hint']()}
          </p>
        )}
        {messages.map((msg) =>
          msg.role === 'user' ? (
            <div key={msg.id} className="flex justify-end">
              <div className="bg-primary text-primary-foreground max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2 text-sm leading-relaxed whitespace-pre-wrap">
                {msg.text}
              </div>
            </div>
          ) : (
            <div key={msg.id} className="space-y-2">
              <div className="border-border bg-muted/50 max-w-[95%] rounded-2xl rounded-bl-sm border px-3.5 py-2 text-sm leading-relaxed whitespace-pre-wrap">
                {msg.text}
              </div>
              {(msg.courses ?? []).map((c) => (
                <a
                  key={c.slug}
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary block truncate text-xs underline underline-offset-4"
                >
                  {c.title} ↗
                </a>
              ))}
              {(msg.sources ?? []).map((s) => (
                <a
                  key={s.url}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary block truncate text-xs underline underline-offset-4"
                >
                  {s.docTitle} · {s.sectionTitle} ↗
                </a>
              ))}
            </div>
          )
        )}
        {mutation.isPending && (
          <div className="border-border bg-muted/50 text-muted-foreground max-w-[95%] rounded-2xl rounded-bl-sm border px-3.5 py-2 text-sm">
            {m['graph.chat.thinking']()}
          </div>
        )}
        {error && (
          <p className="text-center text-xs text-red-600">{error}</p>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="border-border flex items-end gap-2 border-t px-3 py-3"
      >
        <textarea
          ref={inputRef}
          value={input}
          rows={1}
          onChange={(e) => {
            setInput(e.target.value);
            autoresize();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          placeholder={m['graph.chat.placeholder']()}
          className="border-border bg-card min-w-0 flex-1 resize-none rounded-xl border px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={mutation.isPending || !input.trim()}
          className={cn(
            buttonVariants(),
            'shrink-0 rounded-full px-4 disabled:opacity-50'
          )}
        >
          {m['graph.chat.send']()}
        </button>
      </form>
    </div>
  );
}
