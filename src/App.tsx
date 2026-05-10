import { useEffect, useMemo, useState } from 'react'
import { TaskMap } from './components/TaskMap'
import type { TaskMapNode } from './components/TaskMap'
import './App.css'

type Page = 'home' | 'tasks' | 'messages' | 'map' | 'calendar' | 'brain' | 'quick' | 'qq-groups' | 'qq-chat' | 'qq-group-settings' | 'qq-lightzhou-settings' | 'qq-group-items' | 'lightzhou-h5'
type TaskStatus = 'confirmed' | 'pending'
type MessageStatus = 'new' | 'processed'
type MessageIcon = 'group' | 'document' | 'chat' | 'flag' | 'book' | 'bridge' | 'willow' | 'sprout'
type CalendarMode = 'week' | 'month'
type MapFilter = 'all' | 'study' | 'social' | 'wallet' | 'life'

type TaskItem = {
  id: string
  title: string
  sentence: string
  status: TaskStatus
  type: MapFilter
  detail: string
  basis?: string
  materials?: string[]
  startIntro: string
  startContent: string
  startAction: string
  startGuide: string
}

type MessageGroup = {
  id: string
  name: string
  count: number
  latest: string
  status: MessageStatus
  icon: MessageIcon
}

type CalendarEntry = {
  id: string
  day: string
  time: string
  task: string
  taskId: string
}

const initialTaskItems: TaskItem[] = [
  {
    id: 't1',
    title: '产品比赛报名费',
    sentence: '5月6日前交产品比赛报名费',
    status: 'confirmed',
    type: 'study',
    detail: '这是开放赛道产品比赛的报名费用，这一项主要是确认报名金额、支付方式和截止时间，处理完之后这件事就能彻底落下去。',
    basis: '群公告里已经明确写了：5月6日前完成缴费，当前报名费用是 99 元/人，链接也已经发出来了。',
    materials: ['报名链接', '缴费说明截图'],
    startIntro: '那我们先试着走第一步吧。',
    startContent: '报名链接入口已经整理好了，直接打开就行。',
    startAction: '报名链接入口',
    startGuide: '打开这个链接，先把这件事处理掉。',
  },
  {
    id: 't2',
    title: '媒体入门论文初稿',
    sentence: '5月8日前交媒体入门论文初稿',
    status: 'confirmed',
    type: 'study',
    detail: '这篇论文本质上是媒体入门课的一次分析作业，你现在最需要的不是立刻写正文，而是先把题目要求、结构和参考阅读理顺。',
    basis: '老师给出的要求是：1500 字分析文，至少引用 2 篇课程阅读，按课堂提供的格式提交。',
    materials: ['作业要求截图', '课程阅读链接'],
    startIntro: '那我们先试着走第一步吧。',
    startContent: '我先把作业要求和核心点理顺了，你可以先照着列一个提纲。',
    startAction: '论文提纲 checklist',
    startGuide: '先把提纲列出来，后面就会顺很多。',
  },
  {
    id: 't3',
    title: '和林晚一起吃饭',
    sentence: '周五 20:00 和林晚一起吃饭',
    status: 'confirmed',
    type: 'social',
    detail: '这件事不难，主要是别忘了时间和地点，如果要带礼物可以顺手记一下。',
    basis: '聊天里已经确认了时间。',
    materials: ['聊天记录'],
    startIntro: '那我们先试着走第一步吧。',
    startContent: '先把吃饭时间记牢，再把要带的东西收一下就好了。',
    startAction: '吃饭前准备 checklist',
    startGuide: '先把要带的东西收好，后面就轻松了。',
  },
  {
    id: 't4',
    title: '拼团尾款',
    sentence: '今晚 10:00 前补拼团尾款',
    status: 'pending',
    type: 'life',
    detail: '这条消息已经抓到了，但你还没最后确认它是不是要转成正式任务。',
    basis: '团长刚发了尾款提醒。',
    materials: ['群消息原文'],
    startIntro: '那我们先试着走第一步吧。',
    startContent: '尾款入口已经找到了，确认一下金额就可以。',
    startAction: '尾款入口',
    startGuide: '先把金额确认掉，再决定要不要现在付款。',
  },
  {
    id: 't5',
    title: '媒体批评提纲',
    sentence: '下周二前把 presentation 提纲写完',
    status: 'pending',
    type: 'study',
    detail: '这是需要提前准备的任务，所以虽然表面还没到 ddl，也已经该动起来了。',
    basis: 'presentation 是下周二，提纲最好这两天先定下来。',
    materials: ['老师 PPT', '小组分工记录'],
    startIntro: '那我们先试着走第一步吧。',
    startContent: '先把你要讲的 3 个点列出来，提纲就算开始了。',
    startAction: 'presentation 提纲 prompt',
    startGuide: '复制这段整理好的要求，让 AI 帮你起个头也可以。',
  },
]

const messageGroups: MessageGroup[] = [
  {
    id: 'm1',
    name: 'AI 产品赛群',
    count: 3,
    latest: '报名费链接已发，今晚 20:00 前需要确认。',
    status: 'new',
    icon: 'flag',
  },
  {
    id: 'm2',
    name: '传媒课作业群',
    count: 2,
    latest: '老师刚补了论文格式说明，建议回群看看。',
    status: 'new',
    icon: 'document',
  },
  {
    id: 'm3',
    name: '二次元自印拼团群',
    count: 1,
    latest: '尾款提醒已经收进系统，后面可以直接进任务池。',
    status: 'new',
    icon: 'group',
  },
  {
    id: 'm4',
    name: '社团招新小组',
    count: 1,
    latest: '活动排班表有更新，轻舟已经帮你标出来。',
    status: 'new',
    icon: 'sprout',
  },
  {
    id: 'm5',
    name: '传媒课讨论组',
    count: 0,
    latest: '这组最近没有新的待确认事项。',
    status: 'processed',
    icon: 'chat',
  },
  {
    id: 'm6',
    name: '周末活动群',
    count: 0,
    latest: '线下集合地点已经确认过了。',
    status: 'processed',
    icon: 'bridge',
  },
]

const mapItems: TaskMapNode[] = [
  {
    id: 'q1',
    label: '论文初稿',
    title: '媒体课论文初稿',
    category: 'study',
    icon: 'study',
    taskId: 't2',
    due: '5月8日前',
    summary: '卡在不知道从哪里写',
    x: 30,
    y: 26,
  },
  {
    id: 'q2',
    label: '报名费',
    title: '产品比赛报名费',
    category: 'wallet',
    icon: 'wallet',
    taskId: 't1',
    due: '5月6日前',
    summary: '链接已经整理好了，确认一下就能处理',
    x: 70,
    y: 27,
  },
  {
    id: 'q3',
    label: '提纲',
    title: '媒体批评提纲',
    category: 'study',
    icon: 'study',
    taskId: 't5',
    due: '下周二前',
    summary: '不算最急，但现在启动会更从容',
    x: 28,
    y: 66,
  },
  {
    id: 'q4',
    label: '吃饭',
    title: '和林晚一起吃饭',
    category: 'social',
    icon: 'social',
    taskId: 't3',
    due: '周五 20:00',
    summary: '这件事不难，但别忘了时间',
    x: 71,
    y: 52,
  },
  {
    id: 'q5',
    label: '洗衣服',
    title: '今晚先把衣服收齐',
    category: 'life',
    icon: 'package',
    taskId: 't4',
    due: '今晚',
    summary: '先收齐衣服，这一步最小',
    x: 72,
    y: 73,
  },
]

const calendarEntries: CalendarEntry[] = [
  { id: 'c1', day: '周二', time: '18:00', task: '产品比赛报名费', taskId: 't1' },
  { id: 'c2', day: '周三', time: '20:00', task: '媒体入门论文初稿', taskId: 't2' },
  { id: 'c3', day: '周五', time: '20:00', task: '和林晚一起吃饭', taskId: 't3' },
  { id: 'c4', day: '周六', time: '14:00', task: 'presentation 提纲', taskId: 't5' },
]

const weekColumns = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

function BottomTab({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button type="button" className={`bottom-tab ${active ? 'active' : ''}`} onClick={onClick}>
      <span className="bottom-tab__icon" />
      <span>{label}</span>
    </button>
  )
}

function HomeCard({
  title,
  hint,
  tone,
  onClick,
}: {
  title: string
  hint: string
  tone: string
  onClick: () => void
}) {
  return (
    <button type="button" className={`home-card ${tone}`} onClick={onClick}>
      <span className="home-card__glyph" />
      <strong>{title}</strong>
      <small>{hint}</small>
    </button>
  )
}

function App() {
  const [taskItems, setTaskItems] = useState<TaskItem[]>(initialTaskItems)
  const [page, setPage] = useState<Page>('home')
  const [taskTab, setTaskTab] = useState<TaskStatus>('confirmed')
  const [calendarMode, setCalendarMode] = useState<CalendarMode>('week')
  const [mapFilter, setMapFilter] = useState<MapFilter>('all')
  const [brainDraft, setBrainDraft] = useState('')
  const [selectedMapItemId, setSelectedMapItemId] = useState<string | null>(null)
  const [detailTaskId, setDetailTaskId] = useState<string | null>(null)
  const [startTaskId, setStartTaskId] = useState<string | null>(null)
  const [pendingSheetOpen, setPendingSheetOpen] = useState(false)
  const [materialDraft, setMaterialDraft] = useState('')
  const [materialsExpanded, setMaterialsExpanded] = useState(false)
  const [pendingFocusId, setPendingFocusId] = useState<string | null>('t4')
  const [brainInputRows, setBrainInputRows] = useState(2)
  const [selectedMessageGroupId, setSelectedMessageGroupId] = useState<string>('m1')

  const visibleTasks = taskItems.filter((item) => item.status === taskTab)
  const visibleMessages = messageGroups
  const pendingTasks = taskItems.filter((item) => item.status === 'pending')
  const newMessageTotal = messageGroups
    .filter((item) => item.status === 'new')
    .reduce((total, item) => total + item.count, 0)
  const detailTask = useMemo(
    () => taskItems.find((item) => item.id === detailTaskId) ?? null,
    [detailTaskId],
  )
  const startTask = useMemo(
    () => taskItems.find((item) => item.id === startTaskId) ?? null,
    [startTaskId],
  )
  const pendingFocusTask = useMemo(
    () => pendingTasks.find((item) => item.id === pendingFocusId) ?? pendingTasks[0] ?? null,
    [pendingFocusId, pendingTasks],
  )
  const weekEntriesByDay = useMemo(
    () =>
      weekColumns.map((day) => ({
        day,
        items: calendarEntries.filter((entry) => entry.day === day),
      })),
    [],
  )

  useEffect(() => {
    if (!detailTaskId) {
      setMaterialsExpanded(false)
      setMaterialDraft('')
    }
  }, [detailTaskId])

  const renderHeader = () => {
    switch (page) {
      case 'tasks':
        return (
          <>
            <h1>任务池</h1>
          </>
        )
      case 'messages':
        return (
          <div className="inbox-chrome">
            <button type="button" className="inbox-menu" aria-label="打开轻舟入口">
              <span />
              <span />
              <span />
              <span />
            </button>
            <button type="button" className="inbox-bell" aria-label="查看通知">
              <span />
            </button>
          </div>
        )
      case 'map':
        return (
          <>
            <h1>任务地图</h1>
            <p>看分布，也看轻重缓急。</p>
          </>
        )
      case 'calendar':
        return (
          <>
            <h1>日历</h1>
            <p>先看本周任务。</p>
          </>
        )
      case 'brain':
        return (
          <>
            <h1>脑子倒空</h1>
            <p>想到什么就先说什么，轻舟会帮你慢慢捋顺。</p>
          </>
        )
      case 'quick':
        return (
          <>
            <h1>快速处理</h1>
            <p>轻一点。我们先看最需要处理的。</p>
          </>
        )
      default:
        return (
          <>
            <h1>轻舟</h1>
            <p>今天有三个紧急事件，两条消息待确认。</p>
          </>
        )
    }
  }

  const updateTask = (taskId: string, patch: Partial<TaskItem>) => {
    setTaskItems((current) => current.map((item) => (item.id === taskId ? { ...item, ...patch } : item)))
  }

  const appendMaterial = (taskId: string) => {
    const next = materialDraft.trim()
    if (!next) return
    const target = taskItems.find((item) => item.id === taskId)
    updateTask(taskId, { materials: [...(target?.materials ?? []), next] })
    setMaterialDraft('')
  }

  const removeMaterial = (taskId: string, material: string) => {
    const target = taskItems.find((item) => item.id === taskId)
    updateTask(taskId, {
      materials: (target?.materials ?? []).filter((item) => item !== material),
    })
  }

  const renderPage = () => {
    if (page === 'home') {
      return (
        <>
          <button type="button" className="summary-entry" onClick={() => setPage('quick')}>
            <span className="summary-entry__eyebrow">快速处理</span>
            <strong>轻一点。我们先看最需要处理的。</strong>
          </button>

          <section className="home-grid" aria-label="首页入口">
            <HomeCard
              title="任务池"
              hint="正式事项都在这里"
              tone="tone-cream"
              onClick={() => setPage('tasks')}
            />
            <HomeCard
              title="脑子倒空"
              hint="把脑子里的事都倒出来"
              tone="tone-mint"
              onClick={() => setPage('brain')}
            />
            <HomeCard
              title="任务地图"
              hint="看全局分布和轻重缓急"
              tone="tone-blue"
              onClick={() => setPage('map')}
            />
            <HomeCard
              title="近日待办"
              hint="最近几天先看这里"
              tone="tone-leaf"
              onClick={() => setPage('calendar')}
            />
          </section>
        </>
      )
    }

    if (page === 'quick') {
      return (
        <section className="stack-page">
          <article className="panel-card tone-cream">
            <div className="panel-card__header">
              <h2>先处理的任务</h2>
            </div>
            <div className="list-stack">
              {taskItems
                .filter((item) => item.status === 'confirmed')
                .slice(0, 2)
                .map((item) => (
                  <button key={item.id} type="button" className="sentence-row" onClick={() => setDetailTaskId(item.id)}>
                    <span>{item.sentence}</span>
                    <span className="chevron">{'>'}</span>
                  </button>
                ))}
            </div>
          </article>

          <article className="panel-card tone-mint">
            <div className="panel-card__header">
              <h2>待确认消息</h2>
            </div>
            <div className="message-stack">
              {messageGroups
                .filter((item) => item.status === 'new')
                .slice(0, 2)
                .map((item) => (
                  <button key={item.id} type="button" className="message-card" onClick={() => setPage('messages')}>
                    <strong>{item.name}</strong>
                    <span>{item.latest}</span>
                  </button>
                ))}
            </div>
          </article>
        </section>
      )
    }

    if (page === 'tasks') {
      return (
        <section className="stack-page">
          <div className="segment-row">
            <button
              type="button"
              className={`pill-chip ${taskTab === 'confirmed' ? 'active' : ''}`}
              onClick={() => setTaskTab('confirmed')}
            >
              已确认
            </button>
            <button
              type="button"
              className={`pill-chip ${taskTab === 'pending' ? 'active' : ''}`}
              onClick={() => setTaskTab('pending')}
            >
              待确认
            </button>
          </div>

          <div className="list-stack">
            {visibleTasks.map((item) => (
              <button key={item.id} type="button" className="sentence-row" onClick={() => setDetailTaskId(item.id)}>
                <span>{item.sentence}</span>
                <span className="chevron">{'>'}</span>
              </button>
            ))}
          </div>
        </section>
      )
    }

    if (page === 'messages') {
      return (
        <section className="inbox-page" aria-label="消息收件箱">
          <div className="inbox-entry-row">
            <button type="button" className="inbox-entry inbox-entry--watch">
              <span className="inbox-entry__copy">
                <strong>消息蹲守</strong>
                <small>{messageGroups.length} 个群正在看守</small>
              </span>
            </button>
            <button type="button" className="inbox-entry inbox-entry--caught">
              <span className="inbox-entry__copy">
                <strong>待你确认</strong>
                <small>{newMessageTotal} 条新事项</small>
              </span>
            </button>
          </div>

          <div className="inbox-source-list">
            {visibleMessages.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`inbox-source-card ${selectedMessageGroupId === item.id ? 'is-selected' : ''}`}
                onClick={() => setSelectedMessageGroupId(item.id)}
              >
                <span className={`inbox-source-card__icon inbox-source-card__icon--${item.icon}`} aria-hidden="true" />
                <span className="inbox-source-card__copy">
                  <strong>{item.name}</strong>
                  <span>{item.latest}</span>
                </span>
                {item.status === 'new' ? <em>{item.count}</em> : <i>已处理</i>}
              </button>
            ))}
          </div>
        </section>
      )
    }

    if (page === 'map') {
      return (
        <TaskMap
          nodes={mapItems}
          activeFilter={mapFilter}
          selectedNodeId={selectedMapItemId}
          pendingCount={pendingTasks.length}
          onFilterChange={setMapFilter}
          onSelectNode={setSelectedMapItemId}
          onOpenDetail={setDetailTaskId}
          onStartTask={setStartTaskId}
          onOpenPending={() => setPendingSheetOpen(true)}
        />
      )
    }

    if (page === 'calendar') {
      return (
        <section className="stack-page">
          <div className="segment-row">
            <button
              type="button"
              className={`pill-chip ${calendarMode === 'week' ? 'active' : ''}`}
              onClick={() => setCalendarMode('week')}
            >
              本周
            </button>
            <button
              type="button"
              className={`pill-chip ${calendarMode === 'month' ? 'active' : ''}`}
              onClick={() => setCalendarMode('month')}
            >
              月历
            </button>
          </div>

          {calendarMode === 'week' ? (
            <div className="week-book">
              {weekEntriesByDay.map((column) => (
                <article key={column.day} className="week-day-card">
                  <header>
                    <strong>{column.day}</strong>
                  </header>
                  {column.items.length ? (
                    <div className="week-day-card__items">
                      {column.items.map((entry) => (
                        <button key={entry.id} type="button" className="week-entry" onClick={() => setDetailTaskId(entry.taskId)}>
                          <small>{entry.time}</small>
                          <span>{entry.task}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="week-day-card__empty">休</div>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="month-grid">
              {weekColumns.map((column) => (
                <div key={column} className="month-grid__head">
                  {column}
                </div>
              ))}
              {Array.from({ length: 35 }, (_, index) => {
                const day = index + 1
                const hasTask = [6, 8, 12, 15, 20, 28].includes(day)
                return (
                  <div key={day} className={`month-cell ${hasTask ? 'has-task' : ''}`}>
                    <span>{day <= 30 ? day : ''}</span>
                    {hasTask ? <small>{day === 6 ? '缴费' : day === 8 ? '入门' : day === 20 ? '吃饭' : '待办'}</small> : null}
                  </div>
                )
              })}
            </div>
          )}
        </section>
      )
    }

    return (
      <section className="stack-page brain-page">
        <section className="brain-stage">
          <div className="brain-stage__field">
            <span className="brain-particle particle-a" />
            <span className="brain-particle particle-b" />
            <span className="brain-particle particle-c" />
            <span className="brain-particle particle-d" />
            <span className="brain-particle particle-e" />
            <span className="brain-particle particle-f" />
            <span className="brain-core" />
          </div>
          <article className="brain-dock">
            <textarea
              value={brainDraft}
              rows={brainInputRows}
              onChange={(event) => {
                const value = event.target.value
                setBrainDraft(value)
                const lineCount = value.split('\n').length
                const estimatedRows = Math.ceil(value.length / 28)
                const nextRows = Math.max(2, Math.min(5, Math.max(lineCount, estimatedRows)))
                setBrainInputRows(nextRows)
              }}
              placeholder="想到什么就先说什么。"
            />
            <div className="brain-dock__actions">
              <button type="button" className="secondary-button secondary-button--wide">
                按住说话
              </button>
              <button type="button" className="primary-button primary-button--compact">
                完成
              </button>
            </div>
          </article>
        </section>
      </section>
    )
  }

  return (
    <main className="demo-shell">
      <section className={`mobile-stage ${page === 'messages' ? 'mobile-stage--inbox' : ''}`}>
        <div className="mobile-stage__notch" />

        <header className="screen-header">{renderHeader()}</header>

        <section className="screen-content">{renderPage()}</section>

        <nav className="bottom-nav" aria-label="主导航">
          <BottomTab label="首页" active={page === 'home' || page === 'quick' || page === 'brain'} onClick={() => setPage('home')} />
          <BottomTab label="任务" active={page === 'tasks'} onClick={() => setPage('tasks')} />
          <BottomTab label="消息" active={page === 'messages'} onClick={() => setPage('messages')} />
          <BottomTab label="地图" active={page === 'map'} onClick={() => setPage('map')} />
          <BottomTab label="日历" active={page === 'calendar'} onClick={() => setPage('calendar')} />
        </nav>

        {pendingSheetOpen ? (
          <div className="overlay-layer" role="presentation" onClick={() => setPendingSheetOpen(false)}>
            <section className="sheet-card" role="dialog" aria-label="待分布" onClick={(event) => event.stopPropagation()}>
              <div className="sheet-card__head">
                <div>
                  <h2>待分布</h2>
                  <p>先轻轻确认一下这些事的位置。</p>
                </div>
                <button type="button" className="sheet-close" onClick={() => setPendingSheetOpen(false)}>
                  ×
                </button>
              </div>
              <div className="list-stack">
                <div className="pending-list">
                  {pendingTasks.map((item) => (
                    <article key={item.id} className={`pending-list-item ${pendingFocusId === item.id ? 'active' : ''}`}>
                      <button
                        type="button"
                        className="pending-list-item__main"
                        onClick={() => setPendingFocusId(item.id)}
                      >
                        <strong>{item.sentence}</strong>
                        <span>{item.id === 't4' ? '尾款提醒已经抓到了，先确认一下放哪里。' : '这件事需要提前准备，先轻轻定一下位置。'}</span>
                      </button>
                      <button type="button" className="ghost-link" onClick={() => setDetailTaskId(item.id)}>
                        查看详情
                      </button>
                    </article>
                  ))}
                </div>
                {pendingFocusTask ? (
                  <article className="pending-card pending-card--focus">
                    <strong>{pendingFocusTask.sentence}</strong>
                    <p>{pendingFocusTask.id === 't4' ? '这件事快到眼前了，先放到前面会安心很多。' : '这件事已经该开始准备了。'}</p>
                    <div className="resistance-row">
                      <button type="button" className="mini-option active">
                        顺手的事
                      </button>
                      <button type="button" className="mini-option">
                        有点难动
                      </button>
                      <button type="button" className="mini-option">
                        真不想碰
                      </button>
                    </div>
                    <div className="pending-card__actions">
                      <button type="button" className="ghost-link" onClick={() => setDetailTaskId(pendingFocusTask.id)}>
                        查看详情
                      </button>
                      <button
                        type="button"
                        className="primary-inline"
                        onClick={() => {
                          updateTask(pendingFocusTask.id, { status: 'confirmed' })
                          setPendingSheetOpen(false)
                          setTaskTab('confirmed')
                          setPage('tasks')
                        }}
                      >
                        确认放入
                      </button>
                    </div>
                  </article>
                ) : null}
              </div>
            </section>
          </div>
        ) : null}

        {detailTask ? (
          <div className="overlay-layer" role="presentation" onClick={() => setDetailTaskId(null)}>
            <section className="detail-card" role="dialog" aria-label="事项详情" onClick={(event) => event.stopPropagation()}>
              <div className="detail-card__head">
                <div>
                  <h2>{detailTask.title}</h2>
                  <p>{detailTask.sentence}</p>
                </div>
                <button type="button" className="sheet-close" onClick={() => setDetailTaskId(null)}>
                  ×
                </button>
              </div>

              <div className="detail-card__section">
                <h3>详细说明</h3>
                <textarea
                  value={detailTask.detail}
                  rows={Math.min(8, Math.max(3, detailTask.detail.split('\n').length))}
                  onChange={(event) => updateTask(detailTask.id, { detail: event.target.value })}
                  onInput={(event) => {
                    const target = event.currentTarget
                    target.style.height = '0px'
                    target.style.height = `${Math.min(target.scrollHeight, 220)}px`
                  }}
                  aria-label="详细说明"
                />
              </div>

              {detailTask.basis ? (
                <div className="detail-card__section">
                  <h3>要求依据</h3>
                  <textarea
                    value={detailTask.basis}
                    rows={Math.min(8, Math.max(3, detailTask.basis.split('\n').length))}
                    onChange={(event) => updateTask(detailTask.id, { basis: event.target.value })}
                    onInput={(event) => {
                      const target = event.currentTarget
                      target.style.height = '0px'
                      target.style.height = `${Math.min(target.scrollHeight, 220)}px`
                    }}
                    aria-label="要求依据"
                  />
                </div>
              ) : null}

              <div className="detail-card__section">
                <div className="section-toggle section-toggle--static">
                  <h3>补充材料</h3>
                </div>
                <div className="material-box">
                  {detailTask.materials?.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`material-chip ${materialDraft === item ? 'active' : ''}`}
                      onClick={() => {
                        setMaterialsExpanded(false)
                        setMaterialDraft(item)
                      }}
                    >
                      {item}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={`material-chip material-chip--add ${materialsExpanded ? 'active' : ''}`}
                    onClick={() => {
                      setMaterialDraft('')
                      setMaterialsExpanded((current) => !current)
                    }}
                  >
                    添加
                  </button>
                </div>
                {materialDraft && !materialsExpanded ? (
                  <div className="material-preview">
                    <strong>{materialDraft}</strong>
                    <div className="material-preview__actions">
                      <button type="button" className="ghost-link" onClick={() => removeMaterial(detailTask.id, materialDraft)}>
                        删除
                      </button>
                    </div>
                  </div>
                ) : null}
                {materialsExpanded ? (
                  <div className="material-add-panel">
                    <div className="material-dropzone">
                      <p>上传文件 / 拖入文件，或粘贴链接、文字</p>
                    </div>
                    <div className="material-editor">
                      <input
                        value={materialDraft}
                        onChange={(event) => setMaterialDraft(event.target.value)}
                        placeholder="添加新的补充材料"
                      />
                      <button
                        type="button"
                        className="secondary-inline"
                        onClick={() => {
                          appendMaterial(detailTask.id)
                          setMaterialsExpanded(false)
                        }}
                      >
                        ✓
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="detail-card__actions">
                <button type="button" className="secondary-button" onClick={() => setStartTaskId(detailTask.id)}>
                  帮我开始
                </button>
                <button type="button" className="primary-button" onClick={() => setDetailTaskId(null)}>
                  保存
                </button>
              </div>
            </section>
          </div>
        ) : null}

        {startTask ? (
          <div className="overlay-layer" role="presentation" onClick={() => setStartTaskId(null)}>
            <section className="start-card" role="dialog" aria-label="帮我开始" onClick={(event) => event.stopPropagation()}>
              <button type="button" className="sheet-close start-card__close" onClick={() => setStartTaskId(null)}>
                ×
              </button>
              <p className="start-card__intro">{startTask.startIntro}</p>
              <div className="start-card__content">
                <strong>{startTask.startContent}</strong>
                <div className="start-card__resource">{startTask.startAction}</div>
              </div>
              <p className="start-card__guide">{startTask.startGuide}</p>
            </section>
          </div>
        ) : null}
      </section>
    </main>
  )
}

export default App
