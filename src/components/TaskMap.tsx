import { useMemo } from 'react'
import type { CSSProperties } from 'react'
import mapBaseImage from '../assets/map/qingzhou-map-base-empty.png'
import packageIconImage from '../assets/map/qingzhou-map-package.png'
import socialIconImage from '../assets/map/qingzhou-map-social.png'
import studyIconImage from '../assets/map/qingzhou-map-study.png'
import walletIconImage from '../assets/map/qingzhou-map-wallet.png'
import './TaskMap.css'

export type TaskCategory = 'study' | 'social' | 'life' | 'wallet'
export type TaskMapFilter = 'all' | TaskCategory
export type TaskNodeIcon = 'study' | 'social' | 'package' | 'wallet'

export type TaskMapNode = {
  id: string
  label: string
  title: string
  category: TaskCategory
  icon: TaskNodeIcon
  taskId: string
  due: string
  summary: string
  x: number
  y: number
}

type TaskMapProps = {
  nodes: TaskMapNode[]
  activeFilter: TaskMapFilter
  selectedNodeId: string | null
  pendingCount: number
  onFilterChange: (filter: TaskMapFilter) => void
  onSelectNode: (nodeId: string) => void
  onOpenDetail: (taskId: string) => void
  onStartTask: (taskId: string) => void
  onOpenPending: () => void
}

const filterOptions: { label: string; value: TaskMapFilter }[] = [
  { label: '全部', value: 'all' },
  { label: '学习', value: 'study' },
  { label: '社交', value: 'social' },
  { label: '钱包', value: 'wallet' },
  { label: '杂事', value: 'life' },
]

const iconImages: Record<TaskNodeIcon, string> = {
  study: studyIconImage,
  social: socialIconImage,
  package: packageIconImage,
  wallet: walletIconImage,
}

const categoryMeta: Record<TaskCategory, { icon: TaskNodeIcon; label: string }> = {
  study: { icon: 'study', label: '学习' },
  social: { icon: 'social', label: '社交' },
  wallet: { icon: 'wallet', label: '钱包' },
  life: { icon: 'package', label: '杂事' },
}

function CategoryIcon({ icon }: { icon: TaskNodeIcon }) {
  return <img className="category-icon" src={iconImages[icon]} alt="" aria-hidden="true" />
}

export function TaskMap({
  nodes,
  activeFilter,
  selectedNodeId,
  pendingCount,
  onFilterChange,
  onSelectNode,
  onOpenDetail,
  onStartTask,
  onOpenPending,
}: TaskMapProps) {
  const visibleNodes = useMemo(
    () => nodes.filter((node) => activeFilter === 'all' || node.category === activeFilter),
    [activeFilter, nodes],
  )
  const selectedNode =
    visibleNodes.find((node) => node.id === selectedNodeId) ?? visibleNodes[0] ?? nodes[0]

  return (
    <section className="task-map-shell" aria-label="任务地图">
      <div className="task-map-filter" aria-label="地图筛选">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`task-map-filter__chip ${activeFilter === option.value ? 'is-active' : ''}`}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="task-map-panel">
        <img className="task-map-panel__image" src={mapBaseImage} alt="" aria-hidden="true" />
        <button type="button" className="task-map-pending" onClick={onOpenPending}>
          待分布 {pendingCount} 项
        </button>

        {visibleNodes.map((node) => {
          const isSelected = node.id === selectedNode?.id
          const style = {
            '--map-x': `${node.x}%`,
            '--map-y': `${node.y}%`,
          } as CSSProperties

          return (
            <button
              key={node.id}
              type="button"
              className={`task-map-node task-map-node--${node.category} ${isSelected ? 'is-selected' : ''}`}
              style={style}
              onClick={() => onSelectNode(node.id)}
            >
              <span className="task-map-node__halo" />
              <CategoryIcon icon={node.icon} />
              <span className={`task-map-node__tag task-map-node__tag--${node.category}`}>
                {categoryMeta[node.category].label}
              </span>
              <span className="task-map-node__label">{node.label}</span>
            </button>
          )
        })}
      </div>

      <div className="task-map-legend" aria-label="类别图例">
        {(Object.keys(categoryMeta) as TaskCategory[]).map((category) => (
          <span key={category} className={`task-map-legend__item task-map-legend__item--${category}`}>
            <CategoryIcon icon={categoryMeta[category].icon} />
            {categoryMeta[category].label}
          </span>
        ))}
      </div>

      {selectedNode ? (
        <article className="task-map-preview">
          <CategoryIcon icon={selectedNode.icon} />
          <div className="task-map-preview__main">
            <span className={`task-map-preview__badge task-map-preview__badge--${selectedNode.category}`}>
              {categoryMeta[selectedNode.category].label}
            </span>
            <h2>{selectedNode.title}</h2>
            <p>{selectedNode.due}</p>
            <span>{selectedNode.summary}</span>
          </div>
          <div className="task-map-preview__actions">
            <button type="button" className="task-map-preview__button" onClick={() => onOpenDetail(selectedNode.taskId)}>
              查看详情
            </button>
            <button
              type="button"
              className="task-map-preview__button task-map-preview__button--primary"
              onClick={() => onStartTask(selectedNode.taskId)}
            >
              帮我开始
            </button>
          </div>
        </article>
      ) : null}
    </section>
  )
}
