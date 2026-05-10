import type { ReactNode } from "react";
import "../tokens.css";
import "../qq-layer.css";

type NoticeBarProps = {
  children: ReactNode;
  badge?: string | number;
  tone?: "default" | "lightzhou";
};

export function NoticeBar({
  children,
  badge,
  tone = "default",
}: NoticeBarProps) {
  return (
    <div
      className="qq-notice-bar"
      data-tone={tone}
      aria-label="notice-bar"
    >
      <span>{children}</span>
      {badge !== undefined ? <span className="qq-badge">{badge}</span> : null}
    </div>
  );
}

/*
 * 用途：
 * - “此群由轻舟托管”
 * - 群聊天页顶部轻提示
 *
 * 约束：
 * - 必须是整条横条
 * - 不能被做成独立卡片
 * - 不允许阴影和悬浮式夸张容器
 */
