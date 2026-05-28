import { useEffect, useMemo, useState } from 'react'
import './App.css'

type MediumId = 'game' | 'film' | 'novel' | 'short'
type ThemeMode = 'system' | 'light' | 'dark'

type Medium = {
  id: MediumId
  name: string
  promise: string
  focus: string
  output: string
}

type Entity = {
  type: string
  name: string
  traits: string[]
}

type PipelineStage = {
  title: string
  subtitle: string
  status: 'done' | 'running' | 'queued'
  deliverables: string[]
}

const mediums: Medium[] = [
  {
    id: 'game',
    name: '互动游戏',
    promise: '可探索、可选择、可数值化',
    focus: 'GameState / 事件 DAG / 战斗与经济平衡',
    output: '可玩的剧情 Demo 与配置化游戏数据',
  },
  {
    id: 'film',
    name: '影视剧本',
    promise: '强冲突、强场面、强节奏',
    focus: '三幕式 / 场次表 / 人物弧光 / 拍摄调度',
    output: '剧集大纲、分场剧本、镜头与美术提示',
  },
  {
    id: 'novel',
    name: '长篇小说',
    promise: '世界观扎实、人物持续成长',
    focus: '设定圣经 / 章节节拍 / 长线伏笔 / 连载钩子',
    output: '卷纲、章纲、人物关系网与连载计划',
  },
  {
    id: 'short',
    name: '短视频脚本',
    promise: '开头即钩子、转折可传播',
    focus: '黄金 3 秒 / 情绪曲线 / 踩梯子 / 爆点复用',
    output: '拍摄脚本、分镜、口播、封面标题与素材清单',
  },
]

const stages: PipelineStage[] = [
  {
    title: '世界设定抽取',
    subtitle: '从原始素材中建立结构化知识库',
    status: 'done',
    deliverables: ['角色/地点/物品/势力/概念', '别名消歧', '跨章节状态追踪'],
  },
  {
    title: '叙事骨架生成',
    subtitle: '用 Agent 闭环生成可审查的故事结构',
    status: 'done',
    deliverables: ['故事主题', '角色弧光', '时钟理论', '踩梯子节奏'],
  },
  {
    title: '事件与场景网络',
    subtitle: '把线性叙事拆成可运行的事件图谱',
    status: 'running',
    deliverables: ['锚点事件', '主体事件', '支线事件', '场景分支'],
  },
  {
    title: '媒介化适配',
    subtitle: '按游戏、影视、小说、短视频生成不同交付物',
    status: 'queued',
    deliverables: ['数值平衡', '场次调度', '章节节拍', '拍摄清单'],
  },
  {
    title: '多模态 Demo',
    subtitle: '生成场景图、视频提示词与可预览原型',
    status: 'queued',
    deliverables: ['场景概念图提示词', '分镜视频提示词', 'Demo 预览'],
  },
]

const entities: Entity[] = [
  { type: '角色', name: '林澈', traits: ['失忆主角', '隐性技能：共鸣', '核心欲望：找回真相'] },
  { type: '地点', name: '雾港第七码头', traits: ['潮湿霓虹', '黑市入口', '第一幕冲突场'] },
  { type: '势力', name: '白塔档案局', traits: ['控制记忆交易', '表面秩序', '反派中枢'] },
  { type: '物品', name: '裂纹怀表', traits: ['倒计时装置', '触发回忆', '结局钥匙'] },
  { type: '概念', name: '记忆税', traits: ['世界规则', '阶层压迫', '传播议题'] },
  { type: '技能', name: '共感回放', traits: ['读取情绪残影', '解锁隐藏事件', '高代价使用'] },
]

const beats = [
  { label: 'Hook', title: '主角在直播事故中听见未来的自己求救。', intensity: 88 },
  { label: 'Ladder 1', title: '每找到一段记忆，就会失去一个现实关系。', intensity: 64 },
  { label: 'Midpoint', title: '白塔不是敌人，而是在阻止更大的叙事坍塌。', intensity: 92 },
  { label: 'Clock', title: '怀表剩余 72 小时，雾港所有记忆将被清算。', intensity: 96 },
  { label: 'Finale', title: '主角必须选择保留真相，还是保留被爱过的证据。', intensity: 100 },
]

const agentLogs = [
  'WorldBuilder 完成实体合并：42 个角色、18 个地点、9 个势力。',
  'PlotArchitect 生成三幕式骨架，并标记 5 个传播钩子。',
  'ContinuityReviewer 发现第 7 场动机冲突，已回写修订建议。',
  'MediaAdapter 正在把同一事件图谱投影到游戏/影视/小说/短视频交付物。',
]

function App() {
  const [activeMedium, setActiveMedium] = useState<MediumId>('game')
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const storedTheme = localStorage.getItem('storyflow-theme')
    return storedTheme === 'light' || storedTheme === 'dark' || storedTheme === 'system'
      ? storedTheme
      : 'system'
  })
  const [brief, setBrief] = useState(
    '近未来海港城市，记忆可以被交易。失忆调查员追查一枚倒计时怀表，逐步发现自己的记忆是城市稳定的最后封印。',
  )
  const [isGenerated, setIsGenerated] = useState(false)

  const selectedMedium = useMemo(
    () => mediums.find((medium) => medium.id === activeMedium) ?? mediums[0],
    [activeMedium],
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('storyflow-theme', theme)
  }, [theme])

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#section-0" aria-label="StoryFlow Studio 首页">
          <span className="brand-mark">S</span>
          <span>StoryFlow</span>
        </a>

        <nav className="nav-stack" aria-label="主导航">
          {['输入', '设定', '叙事', '媒介', '交付'].map((item, index) => (
            <a href={`#section-${index}`} key={item}>
              {item}
            </a>
          ))}
        </nav>

        <label className="theme-control">
          <span>主题</span>
          <select value={theme} onChange={(event) => setTheme(event.target.value as ThemeMode)}>
            <option value="system">系统</option>
            <option value="light">浅色</option>
            <option value="dark">暗色</option>
          </select>
        </label>
      </header>

      <section className="workspace">
        <header className="hero-panel reveal" id="section-0">
          <div className="hero-copy">
            <span className="eyebrow">故事资产工作台</span>
            <h1>把素材整理成可复用的故事工程。</h1>
            <p>
              系统不只输出文本。它先建立设定圣经和实体库，再生成大纲、事件网络、场景网络，最后按游戏、影视、小说和短视频投递不同生产包。
            </p>
          </div>

          <form className="engine-card" onSubmit={(event) => event.preventDefault()}>
            <div className="engine-card-header">
              <span>创作需求</span>
              <strong>{isGenerated ? '样例方案已生成' : '等待输入'}</strong>
            </div>
            <textarea
              aria-label="创作需求"
              value={brief}
              onChange={(event) => setBrief(event.target.value)}
            />
            <button type="button" onClick={() => setIsGenerated(true)}>
              生成故事工程蓝图
            </button>
          </form>
        </header>

        <section className="status-row reveal" aria-label="系统状态">
          <article>
            <span>知识库</span>
            <strong>132</strong>
            <small>结构化实体</small>
          </article>
          <article>
            <span>事件图</span>
            <strong>47</strong>
            <small>可调度节点</small>
          </article>
          <article>
            <span>审查</span>
            <strong>3</strong>
            <small>闭环检查层</small>
          </article>
          <article>
            <span>交付</span>
            <strong>4</strong>
            <small>媒介视图</small>
          </article>
        </section>

        <section className="media-grid reveal" aria-label="媒介类型">
          {mediums.map((medium) => (
            <button
              className={`media-card ${activeMedium === medium.id ? 'active' : ''}`}
              key={medium.id}
              type="button"
              onClick={() => setActiveMedium(medium.id)}
            >
              <span>{medium.name}</span>
              <strong>{medium.promise}</strong>
              <small>{medium.output}</small>
            </button>
          ))}
        </section>

        <section className="section-card reveal" id="section-1">
          <div className="section-heading">
            <span className="eyebrow">Structured knowledge base</span>
            <h2>设定圣经与基础实体库</h2>
            <p>所有下游叙事生产都从统一的角色、地点、技能、物品、势力、概念和关系图谱开始。</p>
          </div>
          <div className="entity-grid">
            {entities.map((entity) => (
              <article className="entity-card" key={entity.name}>
                <span>{entity.type}</span>
                <h3>{entity.name}</h3>
                <ul>
                  {entity.traits.map((trait) => (
                    <li key={trait}>{trait}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="split-layout reveal" id="section-2">
          <div className="section-card">
            <div className="section-heading">
              <span className="eyebrow">Narrative beats</span>
              <h2>故事起伏、时钟理论与踩梯子</h2>
              <p>用可量化的情绪强度和事件依赖，保证故事有钩子、有升级、有倒计时压力。</p>
            </div>
            <div className="beat-list">
              {beats.map((beat) => (
                <article className="beat-row" key={beat.label}>
                  <div>
                    <span>{beat.label}</span>
                    <strong>{beat.title}</strong>
                  </div>
                  <meter min="0" max="100" value={beat.intensity}>
                    {beat.intensity}
                  </meter>
                </article>
              ))}
            </div>
          </div>

          <div className="section-card graph-card">
            <div className="section-heading">
              <span className="eyebrow">Event DAG</span>
              <h2>事件网络</h2>
            </div>
            <div className="graph">
              <span className="node start">开局事故</span>
              <span className="node">码头调查</span>
              <span className="node">白塔交易</span>
              <span className="node">记忆反噬</span>
              <span className="node final">72h 终局</span>
            </div>
          </div>
        </section>

        <section className="section-card reveal" id="section-3">
          <div className="section-heading">
            <span className="eyebrow">Media adapter</span>
            <h2>{selectedMedium.name}交付视图</h2>
            <p>{selectedMedium.focus}</p>
          </div>
          <div className="deliverable-panel">
            <div>
              <span>核心交付</span>
              <strong>{selectedMedium.output}</strong>
            </div>
            <div>
              <span>叙事承诺</span>
              <strong>{selectedMedium.promise}</strong>
            </div>
            <div>
              <span>质量指标</span>
              <strong>吸引力、传播性、一致性、可制作性</strong>
            </div>
          </div>
        </section>

        <section className="split-layout bottom-grid reveal" id="section-4">
          <div className="section-card">
            <div className="section-heading">
              <span className="eyebrow">Agent console</span>
              <h2>闭环审查日志</h2>
            </div>
            <div className="log-list">
              {agentLogs.map((log) => (
                <p key={log}>{log}</p>
              ))}
            </div>
          </div>

          <div className="section-card demo-card">
            <div className="section-heading">
              <span className="eyebrow">Multimodal demo</span>
              <h2>场景图 / 视频提示词</h2>
            </div>
            <p>
              雨夜海港，第七码头，失忆调查员握着裂纹怀表，远处白塔像一台记录城市记忆的服务器。低饱和画面，纪实摄影构图，冷静的系统界面叠层。
            </p>
          </div>
        </section>

        <section className="pipeline-strip reveal" aria-label="生成流水线">
          {stages.map((stage, index) => (
            <article className={`stage ${stage.status}`} key={stage.title}>
              <span className="stage-index">0{index + 1}</span>
              <h3>{stage.title}</h3>
              <p>{stage.subtitle}</p>
              <div>
                {stage.deliverables.map((deliverable) => (
                  <small key={deliverable}>{deliverable}</small>
                ))}
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  )
}

export default App
