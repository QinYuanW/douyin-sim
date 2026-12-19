import { defineStore } from 'pinia'

export type DmMessageType = 'time' | 'text' | 'voice' | 'card' | 'system'

export interface DmCardPayload {
  variant: 'doc' | 'contact'
  tag: string
  sub: string
  title: string
  btnText: string
  detail: string
}

export interface DmMessage {
  id: string
  type: DmMessageType
  sender?: 'me' | 'peer'
  text?: string
  timeLabel?: string
  readState?: '已送达' | '已读'
  duration?: number
  card?: DmCardPayload
}

export interface DmChatItem {
  id: string
  type: 'interact' | 'img' | 'default-user'
  avatar?: string
  title: string
  tag?: string
  preview: string
  time: string
  unread: number
  online?: boolean
  hasRing?: boolean
  hasStar?: boolean
  isGroup?: boolean
  isPinned?: boolean
  isMuted?: boolean
  cardSent?: boolean
  statusText?: string
  messages: DmMessage[]
}

export interface DmInteractionItem {
  id: string
  type: 'like' | 'comment' | 'at' | 'visit'
  actorName: string
  actorAvatar: string
  desc: string
  time: string
  poster?: string
  chatId?: string
}

export interface DmToastBanner {
  visible: boolean
  chatId: string
  avatar: string
  name: string
  preview: string
  timeText: string
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`
}

function nowTimeStr(): string {
  const d = new Date()
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

let msgSeq = 100
function nextId(prefix: string): string {
  msgSeq += 1
  return `${prefix}-${Date.now()}-${msgSeq}`
}

const AUTO_REPLIES = [
  '收到啦，我这边先看一下，待会给你回复。',
  '好的没问题，这个周末正好有空可以碰一下。',
  '刚才没看到消息，谢啦！晚点我发你具体位置。',
  '嗯嗯可以的，按这个节奏安排挺合适。',
  '太棒了，方便的话加个微信把资料发我呗。'
]

const INCOMING_POOL = [
  {
    chatId: 'dm-linxia',
    text: '哈喽，刚看到你新发的动态，晚点一起喝杯咖啡吗？'
  },
  {
    chatId: 'dm-zhoumingyuan',
    text: '资料我刚才粗略翻了一遍，整理得很清晰！'
  },
  {
    chatId: 'dm-cheng',
    text: '下周三下午方便对一下项目排期吗？'
  },
  {
    chatId: 'dm-kai',
    text: '上次问你的那个模板还有吗，麻烦再发我一下'
  },
  {
    chatId: 'dm-qingning',
    text: '我这边朋友也想了解下，怎么联系比较方便？'
  },
  {
    chatId: 'dm-qiyue',
    text: '收到你的主页链接了，刚点关注！'
  }
]

const STORY_TO_CHAT: Record<string, string> = {
  story1: 'dm-linxia',
  story2: 'dm-zhoumingyuan',
  story3: 'dm-cheng',
  story4: 'dm-qingning',
  story5: 'dm-qiyue'
}

export const useDmStore = defineStore('dm', {
  state: () => ({
    activeChatId: '',
    typingByChatId: {} as Record<string, boolean>,
    incomingCursor: 0,
    toastTimer: 0 as number,
    replyTimers: {} as Record<string, number>,
    toastBanner: {
      visible: false,
      chatId: '',
      avatar: '',
      name: '',
      preview: '',
      timeText: '刚刚'
    } as DmToastBanner,
    stories: [
      { id: 'story1', name: '限时日常', avatar: '/custom/netizens/story-1.jpg', hasPlus: true },
      { id: 'story2', name: '陈思琪', avatar: '/custom/netizens/story-2.jpg', hasPlus: false },
      { id: 'story3', name: '陆子轩', avatar: '/custom/netizens/story-3.jpg', hasPlus: false },
      { id: 'story4', name: '林嘉禾', avatar: '/custom/netizens/story-4.jpg', hasPlus: false },
      { id: 'story5', name: '沈知意', avatar: '/custom/netizens/story-5.jpg', hasPlus: false }
    ],
    messageItems: [
      {
        id: 'interact',
        type: 'interact',
        title: '互动消息',
        preview: '陈思琪 等 38 人近期访问过你的主页',
        time: '12:18',
        unread: 13,
        messages: []
      },
      {
        id: 'dm-linxia',
        type: 'img',
        avatar: '/custom/netizens/msg-1.jpg',
        title: '林夏',
        preview: '刚刷到你推荐的那家店，周末打算去看看',
        time: '16:12',
        unread: 2,
        online: true,
        isPinned: true,
        statusText: '20分钟内在线',
        messages: [
          { id: 'lx-1', type: 'time', timeLabel: '今天 16:08' },
          { id: 'lx-2', type: 'text', sender: 'peer', text: '嗨，你上次拍的那条咖啡店视频是在哪个区呀？' },
          { id: 'lx-3', type: 'text', sender: 'me', text: '在南山那块，地铁口步行五分钟就到，采光特别好。', readState: '已读' },
          { id: 'lx-4', type: 'text', sender: 'peer', text: '刚刷到你推荐的那家店，周末打算去看看' }
        ]
      },
      {
        id: 'dm-zhoumingyuan',
        type: 'img',
        avatar: '/custom/netizens/msg-3.jpg',
        title: '周明远',
        preview: '我们已互相关注，可以开始聊天了',
        time: '15:40',
        unread: 1,
        online: true,
        statusText: '在线',
        messages: [
          { id: 'zm-1', type: 'time', timeLabel: '今天 15:40' },
          { id: 'zm-2', type: 'system', text: '你们已互相关注，快打个招呼吧' },
          { id: 'zm-3', type: 'text', sender: 'peer', text: '你好，看了你分享的运营流程拆解，挺干货的，方便交流一下吗？' }
        ]
      },
      {
        id: 'group-hiking',
        type: 'img',
        isGroup: true,
        avatar: '/custom/netizens/group-4grid.jpg',
        title: '周末摄影徒步搭子群',
        tag: '[有人@我]',
        preview: '林嘉禾: 周六西湖环线集合时间定好了',
        time: '14:24',
        unread: 8,
        statusText: '群聊 · 36人',
        messages: [
          { id: 'gh-1', type: 'time', timeLabel: '今天 14:20' },
          { id: 'gh-2', type: 'text', sender: 'peer', text: '大家周末天气不错，周六早上 8:30 老地方集合。' },
          { id: 'gh-3', type: 'voice', sender: 'peer', duration: 7 },
          { id: 'gh-4', type: 'text', sender: 'me', text: '收到，我带个备用电池和广角镜头。', readState: '已读' },
          { id: 'gh-5', type: 'text', sender: 'peer', text: '林嘉禾: 周六西湖环线集合时间定好了' }
        ]
      },
      {
        id: 'dm-cheng',
        type: 'img',
        avatar: '/custom/netizens/dm-1.jpg',
        title: '橙',
        preview: '刚刷到你那条视频了哈哈',
        time: '13:45',
        unread: 0,
        online: true,
        statusText: '在线',
        messages: [
          { id: 'ch-1', type: 'time', timeLabel: '今天 13:42' },
          { id: 'ch-2', type: 'text', sender: 'peer', text: '刚刷到你那条视频了哈哈，剪辑节奏真丝滑' },
          { id: 'ch-3', type: 'text', sender: 'me', text: '哈哈谢谢捧场，最近在测试新的分镜脚本。', readState: '已读' }
        ]
      },
      {
        id: 'dm-hangzhou-car',
        type: 'img',
        avatar: '/custom/netizens/dm-6.jpg',
        title: '杭城周末拼车（江浙沪）',
        preview: '昨天在线',
        time: '12/16',
        unread: 0,
        statusText: '昨天在线',
        messages: [
          { id: 'hc-1', type: 'time', timeLabel: '12/16 19:20' },
          { id: 'hc-2', type: 'text', sender: 'peer', text: '本周五晚上有从杭州去上海的车位吗？' },
          { id: 'hc-3', type: 'text', sender: 'me', text: '群公告里有车友排班表，可以直接看最新空位。', readState: '已读' }
        ]
      },
      {
        id: 'dm-kai',
        type: 'img',
        avatar: '/custom/netizens/msg-4.jpg',
        title: 'Kai',
        preview: '这个配色挺耐看的',
        time: '12/15',
        unread: 0,
        statusText: '3小时前在线',
        messages: [
          { id: 'ka-1', type: 'time', timeLabel: '12/15 17:10' },
          { id: 'ka-2', type: 'text', sender: 'peer', text: '这个配色挺耐看的，字体用的哪款呀？' },
          { id: 'ka-3', type: 'text', sender: 'me', text: 'Inter 搭配思源黑体，数字用的等宽字体。', readState: '已读' }
        ]
      },
      {
        id: 'dm-qingning',
        type: 'img',
        hasRing: true,
        avatar: '/custom/netizens/dm-2.jpg',
        title: '青柠微风',
        preview: '直接私信问他就好了',
        time: '12/15',
        unread: 0,
        online: true,
        statusText: '刚刚活跃',
        messages: [
          { id: 'qn-1', type: 'time', timeLabel: '12/15 11:05' },
          { id: 'qn-2', type: 'text', sender: 'peer', text: '直接私信问他就好了，平时回得挺快的。' },
          { id: 'qn-3', type: 'text', sender: 'me', text: '好的，我待会发个方案卡片给他看看。', readState: '已读' }
        ]
      },
      {
        id: 'dm-user6842',
        type: 'default-user',
        title: '用户6842910537218',
        preview: '发一份资料清单看看可以吗',
        time: '12/14',
        unread: 0,
        statusText: '在线',
        messages: [
          { id: 'u6-1', type: 'time', timeLabel: '12/14 10:15' },
          { id: 'u6-2', type: 'text', sender: 'peer', text: '发一份资料清单看看可以吗' }
        ]
      },
      {
        id: 'dm-xiaohe',
        type: 'img',
        avatar: '/custom/netizens/dm-3.jpg',
        title: '小禾·',
        preview: '已读 · 杭州这边周末人挺多的',
        time: '12/14',
        unread: 0,
        statusText: '昨天在线',
        messages: [
          { id: 'xh-1', type: 'time', timeLabel: '12/14 18:30' },
          { id: 'xh-2', type: 'text', sender: 'me', text: '周日打算早点出门，避开高峰期。', readState: '已读' },
          { id: 'xh-3', type: 'text', sender: 'peer', text: '杭州这边周末人挺多的，建议九点前到。' }
        ]
      },
      {
        id: 'group-suwanqing',
        type: 'img',
        isGroup: true,
        avatar: '/custom/netizens/msg-2.jpg',
        title: '苏婉清好物分享群3',
        hasStar: true,
        preview: '许晴: 链接刚发群公告了',
        time: '12/13',
        unread: 5,
        isMuted: true,
        statusText: '群聊 · 128人',
        messages: [
          { id: 'sw-1', type: 'time', timeLabel: '12/13 20:15' },
          { id: 'sw-2', type: 'text', sender: 'peer', text: '许晴: 链接刚发群公告了，大家自取哈。' }
        ]
      },
      {
        id: 'dm-shunsui',
        type: 'img',
        avatar: '/custom/netizens/msg-6.jpg',
        title: '顺遂安康，福气满满',
        preview: '今天在线',
        time: '12/12',
        unread: 0,
        statusText: '今天在线',
        messages: [
          { id: 'ss-1', type: 'time', timeLabel: '12/12 09:30' },
          { id: 'ss-2', type: 'text', sender: 'peer', text: '你好，看了你的内容挺受启发，后续有机会交流。' }
        ]
      },
      {
        id: 'dm-qiyue',
        type: 'img',
        hasRing: true,
        avatar: '/custom/netizens/dm-4.jpg',
        title: '七月',
        preview: '可以看我主页简介，留了联系方式',
        time: '12/10',
        unread: 0,
        statusText: '1小时前在线',
        messages: [
          { id: 'qy-1', type: 'time', timeLabel: '12/10 15:22' },
          { id: 'qy-2', type: 'text', sender: 'peer', text: '可以看我主页简介，留了联系方式。' }
        ]
      },
      {
        id: 'dm-yunan',
        type: 'img',
        avatar: '/custom/netizens/dm-5.jpg',
        title: '屿南',
        preview: '昨天在线',
        time: '12/08',
        unread: 0,
        statusText: '昨天在线',
        messages: [
          { id: 'yn-1', type: 'time', timeLabel: '12/08 11:45' },
          { id: 'yn-2', type: 'text', sender: 'me', text: '好的，后续有新进展再同步你。', readState: '已读' }
        ]
      }
    ] as DmChatItem[],
    interactions: [
      {
        id: 'int-1',
        type: 'like',
        actorName: '陈思琪',
        actorAvatar: '/custom/netizens/story-2.jpg',
        desc: '赞了你的作品',
        time: '刚刚',
        poster: '/custom/work-1.jpg',
        chatId: 'dm-linxia'
      },
      {
        id: 'int-2',
        type: 'comment',
        actorName: '周明远',
        actorAvatar: '/custom/netizens/msg-3.jpg',
        desc: '评论：这套流程拆解得很落地，怎么对接？',
        time: '5分钟前',
        poster: '/custom/work-2.jpg',
        chatId: 'dm-zhoumingyuan'
      },
      {
        id: 'int-3',
        type: 'at',
        actorName: '林嘉禾',
        actorAvatar: '/custom/netizens/story-4.jpg',
        desc: '在评论中 @了你：看置顶那条链接',
        time: '18分钟前',
        poster: '/custom/work-1.jpg',
        chatId: 'dm-qingning'
      },
      {
        id: 'int-4',
        type: 'visit',
        actorName: 'Kai',
        actorAvatar: '/custom/netizens/msg-4.jpg',
        desc: '近期访问过你的主页',
        time: '32分钟前',
        chatId: 'dm-kai'
      },
      {
        id: 'int-5',
        type: 'like',
        actorName: '橙',
        actorAvatar: '/custom/netizens/dm-1.jpg',
        desc: '赞了你的评论',
        time: '1小时前',
        poster: '/custom/work-2.jpg',
        chatId: 'dm-cheng'
      },
      {
        id: 'int-6',
        type: 'comment',
        actorName: '小禾·',
        actorAvatar: '/custom/netizens/dm-3.jpg',
        desc: '评论：画面质感不错，期待下期更新',
        time: '2小时前',
        poster: '/custom/work-1.jpg',
        chatId: 'dm-xiaohe'
      },
      {
        id: 'int-7',
        type: 'visit',
        actorName: '七月',
        actorAvatar: '/custom/netizens/dm-4.jpg',
        desc: '近期访问过你的主页',
        time: '3小时前',
        chatId: 'dm-qiyue'
      },
      {
        id: 'int-8',
        type: 'at',
        actorName: '陆子轩',
        actorAvatar: '/custom/netizens/story-3.jpg',
        desc: '在视频中 @了你',
        time: '昨天',
        poster: '/custom/work-2.jpg',
        chatId: 'dm-yunan'
      }
    ] as DmInteractionItem[]
  }),
  getters: {
    totalUnreadCount(state): number {
      return state.messageItems.reduce((sum, item) => sum + (item.unread > 0 ? item.unread : 0), 0)
    },
    totalUnreadBadge(): string {
      const n = this.totalUnreadCount
      if (n <= 0) return ''
      return n > 99 ? '99+' : String(n)
    },
    joinedGroupItems(state): DmChatItem[] {
      return state.messageItems.filter((item) => item.isGroup)
    }
  },
  actions: {
    getChatById(id: string): DmChatItem | undefined {
      return this.messageItems.find((item) => item.id === id)
    },
    resolveStoryChatId(storyId: string): string {
      return STORY_TO_CHAT[storyId] || 'dm-linxia'
    },
    bumpItemAfterInteract(id: string) {
      const idx = this.messageItems.findIndex((v) => v.id === id)
      if (idx <= 1) return
      const [item] = this.messageItems.splice(idx, 1)
      let insertAt = 1
      while (insertAt < this.messageItems.length && this.messageItems[insertAt].isPinned && !item.isPinned) {
        insertAt += 1
      }
      this.messageItems.splice(insertAt, 0, item)
    },
    openChat(id: string) {
      this.activeChatId = id
      const target = this.getChatById(id)
      if (target) {
        target.unread = 0
        if (target.tag === '[有人@我]') target.tag = ''
      }
      if (this.toastBanner.visible && this.toastBanner.chatId === id) {
        this.hideToast()
      }
    },
    closeChat() {
      this.activeChatId = ''
    },
    hideToast() {
      if (this.toastTimer) {
        window.clearTimeout(this.toastTimer)
        this.toastTimer = 0
      }
      this.toastBanner.visible = false
    },
    showToast(item: DmChatItem, preview: string) {
      if (this.toastTimer) {
        window.clearTimeout(this.toastTimer)
      }
      this.toastBanner = {
        visible: true,
        chatId: item.id,
        avatar: item.avatar || '/custom/netizens/msg-1.jpg',
        name: item.title,
        preview,
        timeText: '刚刚'
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.visible = false
        this.toastTimer = 0
      }, 4500)
    },
    schedulePeerReply(chatId: string) {
      if (this.replyTimers[chatId]) {
        window.clearTimeout(this.replyTimers[chatId])
      }
      this.typingByChatId[chatId] = true
      const timer = window.setTimeout(() => {
        delete this.replyTimers[chatId]
        this.typingByChatId[chatId] = false
        const target = this.getChatById(chatId)
        if (!target) return
        const replyText = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)]
        target.messages.push({
          id: nextId('reply'),
          type: 'text',
          sender: 'peer',
          text: replyText
        })
        target.preview = replyText
        target.time = '刚刚'
        target.cardSent = false
        if (this.activeChatId !== chatId) {
          target.unread += 1
          this.showToast(target, replyText)
        } else {
          target.messages.forEach((m) => {
            if (m.sender === 'me' && m.readState === '已送达') {
              m.readState = '已读'
            }
          })
        }
        this.bumpItemAfterInteract(chatId)
      }, 1300)
      this.replyTimers[chatId] = timer
    },
    sendText(chatId: string, text: string) {
      const clean = text.trim()
      if (!clean) return
      const target = this.getChatById(chatId)
      if (!target) return
      target.messages.push({
        id: nextId('msg'),
        type: 'text',
        sender: 'me',
        text: clean,
        readState: '已送达'
      })
      target.preview = clean
      target.time = '刚刚'
      target.cardSent = false
      target.unread = 0
      this.bumpItemAfterInteract(chatId)
      this.schedulePeerReply(chatId)
    },
    sendVoice(chatId: string, duration: number) {
      const target = this.getChatById(chatId)
      if (!target) return
      const sec = Math.max(5, Math.min(9, Math.round(duration)))
      target.messages.push({
        id: nextId('voice'),
        type: 'voice',
        sender: 'me',
        duration: sec,
        readState: '已送达'
      })
      target.preview = `[语音] ${sec}"`
      target.time = '刚刚'
      target.cardSent = false
      target.unread = 0
      this.bumpItemAfterInteract(chatId)
      this.schedulePeerReply(chatId)
    },
    sendCard(chatId: string, variant: 'doc' | 'contact') {
      const target = this.getChatById(chatId)
      if (!target) return
      const card: DmCardPayload =
        variant === 'contact'
          ? {
              variant: 'contact',
              tag: '微信名片',
              sub: '添加后同步详细资料与定位',
              title: '联系顾问 · 微信：ai9000_demo',
              btnText: '立即添加',
              detail: '微信号：ai9000_demo（备注“抖音私信”即可优先通过）'
            }
          : {
              variant: 'doc',
              tag: '专属资料',
              sub: '含流程清单与参考报价明细',
              title: '《2026 私域承接与线索转化参考手册》',
              btnText: '点击查看',
              detail: '已生成在线资料链接：https://demo.9000ai.cn/guide/2026'
            }
      target.messages.push({
        id: nextId('card'),
        type: 'card',
        sender: 'me',
        card,
        readState: '已送达'
      })
      target.preview = variant === 'contact' ? '微信名片：ai9000_demo' : card.title
      target.cardSent = true
      target.time = '刚刚'
      target.unread = 0
      this.bumpItemAfterInteract(chatId)
      this.schedulePeerReply(chatId)
    },
    appendSystemTip(chatId: string, tip: string) {
      const target = this.getChatById(chatId)
      if (!target) return
      target.messages.push({
        id: nextId('sys'),
        type: 'system',
        text: tip
      })
    },
    createGroupChat(memberNames: string[]): DmChatItem {
      const cleanNames = memberNames.filter(Boolean)
      const groupTitle = cleanNames.length ? `${cleanNames.slice(0, 2).join('、')}等人的群聊` : '新交流群聊'
      const newId = `group-${Date.now()}`
      const item: DmChatItem = {
        id: newId,
        type: 'img',
        isGroup: true,
        avatar: '/custom/netizens/group-4grid.jpg',
        title: groupTitle,
        preview: '你已发起群聊，可以开始沟通了',
        time: nowTimeStr(),
        unread: 0,
        statusText: `群聊 · ${Math.max(2, cleanNames.length + 1)}人`,
        messages: [
          { id: nextId('t'), type: 'time', timeLabel: `今天 ${nowTimeStr()}` },
          {
            id: nextId('sys'),
            type: 'system',
            text: cleanNames.length
              ? `你邀请了 ${cleanNames.join('、')} 加入了群聊`
              : '群聊已创建，快发第一条消息吧'
          }
        ]
      }
      this.messageItems.splice(1, 0, item)
      return item
    },
    simulateIncomingMessage(): DmChatItem | null {
      const candidates = INCOMING_POOL.filter((entry) => entry.chatId !== this.activeChatId)
      const pool = candidates.length ? candidates : INCOMING_POOL
      const pick = pool[this.incomingCursor % pool.length]
      this.incomingCursor += 1
      const target = this.getChatById(pick.chatId)
      if (!target) return null
      target.messages.push({
        id: nextId('in'),
        type: 'text',
        sender: 'peer',
        text: pick.text
      })
      target.preview = pick.text
      target.time = '刚刚'
      target.cardSent = false
      target.unread += 1
      const idx = this.messageItems.findIndex((v) => v.id === target.id)
      if (idx > 1) {
        const [moved] = this.messageItems.splice(idx, 1)
        this.messageItems.splice(1, 0, moved)
      }
      this.showToast(target, pick.text)
      return target
    },
    togglePin(chatId: string) {
      const target = this.getChatById(chatId)
      if (!target || target.id === 'interact') return
      target.isPinned = !target.isPinned
      const idx = this.messageItems.findIndex((v) => v.id === chatId)
      if (idx > 1) {
        const [moved] = this.messageItems.splice(idx, 1)
        if (moved.isPinned) {
          this.messageItems.splice(1, 0, moved)
        } else {
          let insertAt = 1
          while (insertAt < this.messageItems.length && this.messageItems[insertAt].isPinned) {
            insertAt += 1
          }
          this.messageItems.splice(insertAt, 0, moved)
        }
      }
    },
    toggleMute(chatId: string) {
      const target = this.getChatById(chatId)
      if (!target) return
      target.isMuted = !target.isMuted
    }
  }
})
