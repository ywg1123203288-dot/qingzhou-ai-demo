import type { ReactNode } from "react";
import "../tokens.css";
import "../lightzhou-layer.css";

type BottomSheetProps = {
  open: boolean;
  title?: string;
  children: ReactNode;
  onClose?: () => void;
};

export function BottomSheet({
  open,
  title,
  children,
  onClose,
}: BottomSheetProps) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="close-sheet-overlay"
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          border: "none",
          background: "var(--overlay-scrim)",
        }}
      />
      <section className="lightzhou-sheet" aria-label="bottom-sheet">
        {title ? <div className="lightzhou-title">{title}</div> : null}
        <div>{children}</div>
      </section>
    </>
  );
}

/*
 * 用途：
 * - 群内轻预览层
 * - 待分布半屏层
 *
 * 约束：
 * - 高度 40%
 * - 点击外部关闭
 * - 不允许做成全屏弹窗
 */
