import type { ReactNode } from "react";
import "../tokens.css";
import "../qq-layer.css";

type SettingItemProps = {
  title: string;
  description?: string;
  value?: string;
  mode?: "toggle" | "arrow";
  checked?: boolean;
  leading?: ReactNode;
};

export function SettingItem({
  title,
  description,
  value,
  mode = "arrow",
  checked = false,
  leading,
}: SettingItemProps) {
  return (
    <div className="qq-setting-item" data-mode={mode}>
      {leading}
      <div className="qq-setting-item__copy">
        <div className="qq-setting-item__title">{title}</div>
        {description ? (
          <div className="qq-setting-item__description">{description}</div>
        ) : null}
      </div>
      {value ? <div className="qq-setting-item__value">{value}</div> : null}
      {mode === "toggle" ? (
        <div className="qq-toggle" data-checked={checked} aria-hidden="true" />
      ) : (
        <div className="qq-setting-item__arrow" aria-hidden="true">
          ›
        </div>
      )}
    </div>
  );
}

/*
 * 用途：
 * - 群设置页
 * - 轻舟入口行
 * - 轻舟设置详情里的统一列表项
 *
 * 关键约束：
 * - 支持 toggle / arrow 两种模式
 * - 群设置页只放“轻舟入口”
 * - 点整行进入轻舟设置详情
 * - 不要在 QQ 设置页里直接摊开全部轻舟配置
 */
