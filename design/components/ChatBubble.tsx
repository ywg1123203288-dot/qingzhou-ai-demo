import type { ReactNode } from "react";
import "../tokens.css";
import "../qq-layer.css";

type ChatBubbleProps = {
  children: ReactNode;
  state?: "normal" | "highlight";
  speaker?: string;
  time?: string;
};

export function ChatBubble({
  children,
  state = "normal",
  speaker,
  time,
}: ChatBubbleProps) {
  const bubbleClass =
    state === "highlight"
      ? "qq-chat-bubble qq-chat-bubble--highlight"
      : "qq-chat-bubble";

  return (
    <div className={bubbleClass}>
      {speaker ? <div className="qq-setting-item__title">{speaker}</div> : null}
      <div>{children}</div>
      {time ? <div className="lightzhou-meta">{time}</div> : null}
    </div>
  );
}

/*
 * 用途：
 * - 群消息 / 单群消息页里的消息气泡
 * - 支持 normal / highlight 两种状态
 *
 * 约束：
 * - highlight 只能是轻微背景变化
 * - 不允许强发光、描边、厚重投影
 */
