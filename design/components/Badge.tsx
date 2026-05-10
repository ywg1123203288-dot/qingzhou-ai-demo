import "../tokens.css";
import "../qq-layer.css";

type BadgeProps = {
  value: string | number;
  kind?: "priority" | "count";
};

export function Badge({ value, kind = "priority" }: BadgeProps) {
  return (
    <span className="qq-badge" data-kind={kind}>
      {value}
    </span>
  );
}

/*
 * 用途：
 * - 重点事项数
 * - 新消息数
 *
 * 关键约束：
 * - 这里的 badge 不等于“总未读数”
 * - 模块 1 的红点 / 红数字只表示重点事项或待处理内容
 */
