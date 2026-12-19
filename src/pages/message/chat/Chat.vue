<template>
  <div class="dy-chat-page">
    <!-- 白底顶栏 -->
    <header class="dy-chat-navbar">
      <div class="dy-chat-left">
        <button type="button" class="dy-back-btn" aria-label="返回" @click="goBack">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 5l-7 7 7 7"
              stroke="#161823"
              stroke-width="2.1"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span v-if="dmStore.totalUnreadCount > 0" class="dy-back-unread">
            {{ dmStore.totalUnreadBadge }}
          </span>
        </button>

        <div class="dy-chat-peer">
          <div class="dy-chat-peer-ava">
            <img v-if="peerAvatar" :src="peerAvatar" alt="" />
            <div v-else class="dy-peer-fallback">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="9" r="3.6" fill="#FFFFFF" />
                <path d="M5.5 19c.8-3 3.2-4.6 6.5-4.6s5.7 1.6 6.5 4.6" fill="#FFFFFF" />
              </svg>
            </div>
            <span v-if="activeChat?.online" class="dy-chat-peer-dot"></span>
          </div>
          <div class="dy-chat-peer-meta">
            <span class="dy-chat-peer-name">{{ activeChat?.title || '抖音私信' }}</span>
            <span class="dy-chat-peer-status" :class="{ typing: isPeerTyping }">
              {{ isPeerTyping ? '对方正在输入...' : (activeChat?.statusText || '在线') }}
            </span>
          </div>
        </div>
      </div>

      <div class="dy-chat-right">
        <button type="button" class="dy-nav-ico" aria-label="语音通话" @click="startCall('audio')">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1l-2.22 2.2Z"
              stroke="#161823"
              stroke-width="1.75"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button type="button" class="dy-nav-ico" aria-label="视频通话" @click="startCall('video')">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="6.5" width="13" height="11" rx="2.2" stroke="#161823" stroke-width="1.75" />
            <path
              d="M16 10.2l4.5-2.6a.6.6 0 0 1 .9.52v7.76a.6.6 0 0 1-.9.52L16 13.8"
              stroke="#161823"
              stroke-width="1.75"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <button type="button" class="dy-nav-ico" aria-label="聊天详情" @click="goDetail">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="5.5" cy="12" r="1.7" fill="#161823" />
            <circle cx="12" cy="12" r="1.7" fill="#161823" />
            <circle cx="18.5" cy="12" r="1.7" fill="#161823" />
          </svg>
        </button>
      </div>
    </header>

    <!-- 消息列表区 -->
    <div ref="scrollEl" class="dy-chat-scroll" @click="closePanels">
      <template v-if="activeChat">
        <div v-for="msg in activeChat.messages" :key="msg.id" class="dy-msg-wrap">
          <div v-if="msg.type === 'time'" class="dy-time-chip">{{ msg.timeLabel }}</div>
          <div v-else-if="msg.type === 'system'" class="dy-sys-tip">{{ msg.text }}</div>

          <div v-else class="dy-msg-row" :class="msg.sender === 'me' ? 'me' : 'peer'">
            <img
              class="dy-msg-ava"
              :src="msg.sender === 'me' ? myAvatar : (peerAvatar || '/custom/netizens/msg-1.jpg')"
              alt=""
            />
            <div class="dy-msg-col">
              <!-- 普通文本消息 -->
              <div v-if="msg.type === 'text'" class="dy-bubble">{{ msg.text }}</div>

              <!-- 语音消息（可点击模拟播放） -->
              <button
                v-else-if="msg.type === 'voice'"
                type="button"
                class="dy-voice-bubble"
                :class="{ playing: playingVoiceId === msg.id }"
                :style="{ width: voiceWidth(msg.duration || 5) }"
                @click.stop="togglePlayVoice(msg)"
              >
                <svg class="dy-voice-wave" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 9.5a5 5 0 0 1 0 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  <path d="M9 7a8.5 8.5 0 0 1 0 10" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  <path d="M13 4.5a12 12 0 0 1 0 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                </svg>
                <span class="dy-voice-dur">{{ msg.duration || 5 }}"</span>
              </button>

              <!-- 资料卡 / 微信名片卡（1:1 对标 douyin-dm-sim） -->
              <div
                v-else-if="msg.type === 'card' && msg.card"
                class="dy-lead-card"
                :class="msg.card.variant === 'contact' ? 'is-contact' : 'is-doc'"
                @click.stop="openCardSheet(msg.card)"
              >
                <div class="dy-card-head">
                  <div class="dy-card-ico">
                    <svg v-if="msg.card.variant === 'contact'" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-6 8a6 6 0 0 1 12 0M16 11h5m-2.5-2.5v5"
                        stroke="#FFFFFF"
                        stroke-width="2"
                        stroke-linecap="round"
                      />
                    </svg>
                    <svg v-else viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 4h8l4 4v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"
                        stroke="#FFFFFF"
                        stroke-width="1.9"
                        stroke-linejoin="round"
                      />
                      <path d="M9 12h6M9 16h4" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" />
                    </svg>
                  </div>
                  <div class="dy-card-meta">
                    <div class="dy-card-tag">{{ msg.card.tag }}</div>
                    <div class="dy-card-sub">{{ msg.card.sub }}</div>
                  </div>
                </div>
                <div class="dy-card-body">
                  <div class="dy-card-title">{{ msg.card.title }}</div>
                  <div class="dy-card-btn">
                    <span>{{ msg.card.btnText }}</span>
                    <svg viewBox="0 0 16 16" fill="none">
                      <path
                        d="M6 4l4 4-4 4"
                        stroke="#FFFFFF"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <span v-if="msg.sender === 'me' && msg.readState" class="dy-read-state">
                {{ msg.readState }}
              </span>
            </div>
          </div>
        </div>

        <div v-if="isPeerTyping" class="dy-msg-row peer">
          <img class="dy-msg-ava" :src="peerAvatar || '/custom/netizens/msg-1.jpg'" alt="" />
          <div class="dy-bubble dy-typing-bubble">
            <span></span><span></span><span></span>
          </div>
        </div>
      </template>
    </div>

    <!-- 快捷语面板 -->
    <div v-if="showQuickPanel" class="dy-quick-panel">
      <div class="dy-quick-title">快捷回复与表情标签</div>
      <div class="dy-quick-pills">
        <button
          v-for="pill in quickPhrases"
          :key="pill"
          type="button"
          class="dy-quick-pill"
          @click="insertQuickText(pill)"
        >
          {{ pill }}
        </button>
      </div>
    </div>

    <!-- 底部 + 功能抽屉 -->
    <div v-if="showMoreDrawer" class="dy-more-drawer">
      <button type="button" class="dy-more-item" @click="sendCard('doc')">
        <span class="dy-more-ico is-doc">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M6 4h8l4 4v12H6V4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" />
            <path d="M9 12h6M9 16h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </span>
        <span>发资料卡</span>
      </button>
      <button type="button" class="dy-more-item" @click="sendCard('contact')">
        <span class="dy-more-ico is-contact">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="10" cy="8.5" r="3.5" stroke="currentColor" stroke-width="1.8" />
            <path d="M4 19a6 6 0 0 1 12 0M17 11h4m-2-2v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </span>
        <span>发微信名片</span>
      </button>
      <button type="button" class="dy-more-item" @click="sendVoiceNow">
        <span class="dy-more-ico is-voice">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="9" y="4" width="6" height="10" rx="3" stroke="currentColor" stroke-width="1.8" />
            <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
        </span>
        <span>发语音条</span>
      </button>
      <button type="button" class="dy-more-item" @click="startCall('audio')">
        <span class="dy-more-ico is-call">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1l-2.22 2.2Z"
              stroke="currentColor"
              stroke-width="1.75"
            />
          </svg>
        </span>
        <span>语音通话</span>
      </button>
    </div>

    <!-- 底部白底输入栏 -->
    <footer class="dy-composer">
      <button
        type="button"
        class="dy-comp-btn"
        :aria-label="voiceMode ? '切换键盘' : '切换语音'"
        @click="toggleVoiceMode"
      >
        <svg v-if="voiceMode" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="6" width="18" height="12" rx="2.5" stroke="#161823" stroke-width="1.75" />
          <path d="M7 10h2m2 0h2m2 0h2M7 14h10" stroke="#161823" stroke-width="1.75" stroke-linecap="round" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none">
          <rect x="9" y="4" width="6" height="10" rx="3" stroke="#161823" stroke-width="1.75" />
          <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" stroke="#161823" stroke-width="1.75" stroke-linecap="round" />
        </svg>
      </button>

      <div v-if="!voiceMode" class="dy-input-box">
        <input
          ref="inputRef"
          v-model="draft"
          type="text"
          class="dy-text-input"
          placeholder="发送信息..."
          @focus="closePanels"
          @keyup.enter="submitText"
        />
      </div>
      <button
        v-else
        type="button"
        class="dy-hold-talk"
        :class="{ active: isHoldingTalk }"
        @mousedown="isHoldingTalk = true"
        @mouseup="finishHoldTalk"
        @mouseleave="isHoldingTalk = false"
        @click="sendVoiceNow"
      >
        点击发送 6" 语音消息
      </button>

      <button
        type="button"
        class="dy-comp-btn"
        aria-label="快捷回复"
        @click="toggleQuickPanel"
      >
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="#161823" stroke-width="1.75" />
          <circle cx="9.2" cy="10.2" r="1.1" fill="#161823" />
          <circle cx="14.8" cy="10.2" r="1.1" fill="#161823" />
          <path d="M8.5 14.3a4 4 0 0 0 7 0" stroke="#161823" stroke-width="1.75" stroke-linecap="round" />
        </svg>
      </button>

      <button v-if="draft.trim() && !voiceMode" type="button" class="dy-send-btn" @click="submitText">
        发送
      </button>
      <button v-else type="button" class="dy-comp-btn" aria-label="更多" @click="toggleMoreDrawer">
        <svg viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#161823" stroke-width="1.75" />
          <path d="M12 8.2v7.6M8.2 12h7.6" stroke="#161823" stroke-width="1.75" stroke-linecap="round" />
        </svg>
      </button>
    </footer>

    <!-- 卡片详情底部白色弹窗 -->
    <transition name="dy-sheet-fade">
      <div v-if="detailCard" class="dy-sheet-mask" @click="detailCard = null">
        <div class="dy-sheet-card" @click.stop>
          <div class="dy-sheet-tag" :class="detailCard.variant === 'contact' ? 'is-contact' : 'is-doc'">
            {{ detailCard.tag }}
          </div>
          <div class="dy-sheet-title">{{ detailCard.title }}</div>
          <div class="dy-sheet-desc">{{ detailCard.detail }}</div>
          <button
            type="button"
            class="dy-sheet-primary"
            :class="detailCard.variant === 'contact' ? 'is-contact' : 'is-doc'"
            @click="copyCardDetail"
          >
            {{ copiedTip ? '已复制信息' : (detailCard.variant === 'contact' ? '复制微信号' : '复制资料链接') }}
          </button>
          <button type="button" class="dy-sheet-cancel" @click="detailCard = null">关闭</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { type DmCardPayload, type DmMessage, useDmStore } from '@/store/dmStore'
import { useBaseStore } from '@/store/pinia'
import bus, { EVENT_KEY } from '@/utils/bus'
import { useNav } from '@/utils/hooks/useNav'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

defineOptions({
  name: 'Chat'
})

const route = useRoute()
const router = useRouter()
const nav = useNav()
const dmStore = useDmStore()
const baseStore = useBaseStore()

const draft = ref('')
const voiceMode = ref(false)
const isHoldingTalk = ref(false)
const showQuickPanel = ref(false)
const showMoreDrawer = ref(false)
const playingVoiceId = ref('')
const detailCard = ref<DmCardPayload | null>(null)
const copiedTip = ref(false)
const scrollEl = ref<HTMLDivElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)
let voiceTimer = 0

const quickPhrases = [
  '收到，我马上安排发你',
  '方便留个联系方式吗？',
  '周末随时欢迎过来聊聊',
  '[赞]',
  '[玫瑰]',
  '[握手]'
]

const chatId = computed(() => {
  const q = route.query.id
  if (typeof q === 'string' && dmStore.getChatById(q)) return q
  if (dmStore.activeChatId && dmStore.getChatById(dmStore.activeChatId)) return dmStore.activeChatId
  return 'dm-linxia'
})

const activeChat = computed(() => dmStore.getChatById(chatId.value))
const peerAvatar = computed(() => activeChat.value?.avatar || '')
const myAvatar = computed(() => baseStore.userinfo.avatar_168x168?.url_list?.[0] || '/custom/avatar-me.jpg')
const isPeerTyping = computed(() => Boolean(dmStore.typingByChatId[chatId.value]))

function scrollToBottom() {
  nextTick(() => {
    const el = scrollEl.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

function voiceWidth(duration: number): string {
  const w = Math.min(186, Math.max(82, 68 + duration * 11))
  return `${w}rem`
}

function togglePlayVoice(msg: DmMessage) {
  if (voiceTimer) window.clearTimeout(voiceTimer)
  if (playingVoiceId.value === msg.id) {
    playingVoiceId.value = ''
    return
  }
  playingVoiceId.value = msg.id
  voiceTimer = window.setTimeout(() => {
    playingVoiceId.value = ''
    voiceTimer = 0
  }, 2400)
}

function goBack() {
  dmStore.closeChat()
  router.back()
}

function goDetail() {
  nav('/message/chat/detail', { id: chatId.value })
}

function startCall(kind: 'audio' | 'video') {
  closePanels()
  dmStore.appendSystemTip(chatId.value, kind === 'video' ? '已发起视频通话请求' : '已发起语音通话请求')
  if (kind === 'audio') {
    bus.emit(EVENT_KEY.SHOW_AUDIO_CALL)
  }
  scrollToBottom()
}

function closePanels() {
  showQuickPanel.value = false
  showMoreDrawer.value = false
}

function toggleVoiceMode() {
  voiceMode.value = !voiceMode.value
  closePanels()
}

function toggleQuickPanel() {
  showQuickPanel.value = !showQuickPanel.value
  if (showQuickPanel.value) {
    showMoreDrawer.value = false
    voiceMode.value = false
  }
}

function toggleMoreDrawer() {
  showMoreDrawer.value = !showMoreDrawer.value
  if (showMoreDrawer.value) {
    showQuickPanel.value = false
  }
}

function submitText() {
  const text = draft.value.trim()
  if (!text) return
  draft.value = ''
  dmStore.sendText(chatId.value, text)
  scrollToBottom()
}

function insertQuickText(pill: string) {
  if (pill.startsWith('[')) {
    draft.value = `${draft.value}${pill}`
    showQuickPanel.value = false
    nextTick(() => inputRef.value?.focus())
  } else {
    showQuickPanel.value = false
    dmStore.sendText(chatId.value, pill)
    scrollToBottom()
  }
}

function sendVoiceNow() {
  isHoldingTalk.value = false
  const dur = 5 + Math.floor(Math.random() * 5)
  dmStore.sendVoice(chatId.value, dur)
  closePanels()
  scrollToBottom()
}

function finishHoldTalk() {
  isHoldingTalk.value = false
}

function sendCard(variant: 'doc' | 'contact') {
  dmStore.sendCard(chatId.value, variant)
  closePanels()
  scrollToBottom()
}

function openCardSheet(card: DmCardPayload) {
  copiedTip.value = false
  detailCard.value = card
}

function copyCardDetail() {
  if (detailCard.value && navigator.clipboard) {
    navigator.clipboard.writeText(detailCard.value.detail).catch(() => {})
  }
  copiedTip.value = true
  window.setTimeout(() => {
    copiedTip.value = false
  }, 1600)
}

watch(
  () => [activeChat.value?.messages.length, isPeerTyping.value],
  () => scrollToBottom()
)

watch(
  chatId,
  (id) => {
    dmStore.openChat(id)
    scrollToBottom()
  }
)

onMounted(() => {
  dmStore.openChat(chatId.value)
  scrollToBottom()
})

onUnmounted(() => {
  if (voiceTimer) window.clearTimeout(voiceTimer)
  dmStore.closeChat()
})
</script>

<style scoped lang="less">
.dy-chat-page {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  color: #161823;
  overflow: hidden;
  font-size: 14rem;
}

.dy-chat-navbar {
  height: 48rem;
  padding: 0 12rem;
  background: #ffffff;
  border-bottom: 1px solid #f0f0f2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8rem;
  flex-shrink: 0;
}

.dy-chat-left {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6rem;
}

.dy-back-btn {
  border: 0;
  background: transparent;
  display: inline-flex;
  align-items: center;
  gap: 2rem;
  padding: 4rem 4rem 4rem 0;
  cursor: pointer;
  flex-shrink: 0;

  svg {
    width: 22rem;
    height: 22rem;
  }
}

.dy-back-unread {
  min-width: 18rem;
  height: 17rem;
  padding: 0 5rem;
  border-radius: 999px;
  background: #f1f2f5;
  color: #161823;
  font-size: 10.5rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dy-chat-peer {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8rem;
}

.dy-chat-peer-ava {
  position: relative;
  width: 30rem;
  height: 30rem;
  flex-shrink: 0;

  img,
  .dy-peer-fallback {
    width: 30rem;
    height: 30rem;
    border-radius: 50%;
    object-fit: cover;
    display: block;
  }

  .dy-peer-fallback {
    background: #d8dbe2;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 20rem;
      height: 20rem;
    }
  }

  .dy-chat-peer-dot {
    position: absolute;
    right: -1rem;
    bottom: -1rem;
    width: 9rem;
    height: 9rem;
    border-radius: 50%;
    background: #24d665;
    border: 1.5rem solid #ffffff;
  }
}

.dy-chat-peer-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;

  .dy-chat-peer-name {
    font-size: 14.5rem;
    font-weight: 600;
    color: #161823;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.25;
  }

  .dy-chat-peer-status {
    font-size: 10.5rem;
    color: #8a8b93;
    line-height: 1.2;

    &.typing {
      color: #4c8df6;
    }
  }
}

.dy-chat-right {
  display: flex;
  align-items: center;
  gap: 10rem;
  flex-shrink: 0;
}

.dy-nav-ico {
  border: 0;
  background: transparent;
  width: 26rem;
  height: 26rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  svg {
    width: 21rem;
    height: 21rem;
  }
}

.dy-chat-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  background: #ffffff;
  padding: 12rem 12rem 16rem;
  display: flex;
  flex-direction: column;
  gap: 12rem;
}

.dy-msg-wrap {
  display: flex;
  flex-direction: column;
}

.dy-time-chip {
  align-self: center;
  font-size: 11rem;
  color: #a8a9b0;
  padding: 2rem 8rem;
  font-variant-numeric: tabular-nums;
}

.dy-sys-tip {
  align-self: center;
  font-size: 11rem;
  color: #8a8b93;
  background: #f5f6f8;
  padding: 4rem 11rem;
  border-radius: 999px;
  text-align: center;
}

.dy-msg-row {
  display: flex;
  align-items: flex-start;
  gap: 8rem;

  &.me {
    flex-direction: row-reverse;

    .dy-msg-col {
      align-items: flex-end;
    }

    .dy-bubble {
      background: #4c8df6;
      color: #ffffff;
      border-top-left-radius: 14rem;
      border-top-right-radius: 4rem;
    }

    .dy-voice-bubble {
      background: #4c8df6;
      color: #ffffff;
      flex-direction: row-reverse;

      .dy-voice-wave {
        transform: rotate(180deg);
      }
    }
  }
}

.dy-msg-ava {
  width: 34rem;
  height: 34rem;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  background: #f1f2f5;
}

.dy-msg-col {
  display: flex;
  flex-direction: column;
  max-width: 238rem;
}

.dy-bubble {
  padding: 9rem 12rem;
  border-radius: 14rem;
  border-top-left-radius: 4rem;
  font-size: 13.5rem;
  line-height: 1.48;
  color: #161823;
  background: #f1f2f5;
  word-break: break-word;
}

.dy-typing-bubble {
  display: inline-flex;
  align-items: center;
  gap: 4rem;
  padding: 12rem 14rem;

  span {
    width: 6rem;
    height: 6rem;
    border-radius: 50%;
    background: #9ea1aa;
    animation: dyBounce 1.1s infinite ease-in-out;

    &:nth-child(2) {
      animation-delay: 0.16s;
    }
    &:nth-child(3) {
      animation-delay: 0.32s;
    }
  }
}

.dy-voice-bubble {
  border: 0;
  height: 38rem;
  padding: 0 12rem;
  border-radius: 14rem;
  background: #f1f2f5;
  color: #161823;
  display: inline-flex;
  align-items: center;
  gap: 6rem;
  cursor: pointer;

  .dy-voice-wave {
    width: 17rem;
    height: 17rem;
  }

  .dy-voice-dur {
    font-size: 13rem;
    font-variant-numeric: tabular-nums;
  }

  &.playing .dy-voice-wave {
    animation: dyPulse 0.7s infinite alternate;
  }
}

.dy-read-state {
  margin-top: 3rem;
  font-size: 10.5rem;
  color: #a8a9b0;
  padding-right: 2rem;
}

/* 资料卡 / 微信名片卡 */
.dy-lead-card {
  width: 228rem;
  background: #ffffff;
  border: 1px solid #e6e8ee;
  border-radius: 12rem;
  overflow: hidden;
  box-shadow: 0 3rem 12rem rgba(22, 24, 35, 0.06);
  cursor: pointer;

  .dy-card-head {
    padding: 9rem 11rem;
    display: flex;
    align-items: center;
    gap: 8rem;
    background: linear-gradient(135deg, #fff5f7 0%, #ffffff 100%);
    border-bottom: 1px solid #f2f3f5;
  }

  &.is-contact .dy-card-head {
    background: linear-gradient(135deg, #effdf5 0%, #ffffff 100%);
  }

  .dy-card-ico {
    width: 30rem;
    height: 30rem;
    border-radius: 8rem;
    background: #fe2c55;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    svg {
      width: 18rem;
      height: 18rem;
    }
  }

  &.is-contact .dy-card-ico {
    background: #07c160;
  }

  .dy-card-meta {
    flex: 1;
    min-width: 0;

    .dy-card-tag {
      font-size: 10.5rem;
      font-weight: 600;
      color: #fe2c55;
    }

    .dy-card-sub {
      font-size: 10.5rem;
      color: #8a8b93;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  &.is-contact .dy-card-tag {
    color: #07a954;
  }

  .dy-card-body {
    padding: 9rem 11rem 10rem;

    .dy-card-title {
      font-size: 12.5rem;
      font-weight: 600;
      color: #161823;
      line-height: 1.4;
      margin-bottom: 8rem;
    }

    .dy-card-btn {
      height: 28rem;
      width: 100%;
      border-radius: 7rem;
      background: #fe2c55;
      color: #ffffff;
      font-size: 11.5rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 3rem;

      svg {
        width: 13rem;
        height: 13rem;
      }
    }
  }

  &.is-contact .dy-card-btn {
    background: #07c160;
  }
}

.dy-quick-panel {
  border-top: 1px solid #f0f0f2;
  background: #fafbfc;
  padding: 10rem 12rem;
  flex-shrink: 0;

  .dy-quick-title {
    font-size: 11.5rem;
    color: #8a8b93;
    margin-bottom: 8rem;
  }

  .dy-quick-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 8rem;
  }

  .dy-quick-pill {
    border: 1px solid #e4e6ec;
    background: #ffffff;
    color: #161823;
    border-radius: 999px;
    padding: 5rem 11rem;
    font-size: 12.5rem;
    cursor: pointer;

    &:active {
      background: #f1f2f5;
    }
  }
}

.dy-more-drawer {
  border-top: 1px solid #f0f0f2;
  background: #f7f8fa;
  padding: 14rem 12rem 16rem;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8rem;
  flex-shrink: 0;

  .dy-more-item {
    border: 0;
    background: transparent;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6rem;
    font-size: 11.5rem;
    color: #4e5058;
    cursor: pointer;

    .dy-more-ico {
      width: 48rem;
      height: 48rem;
      border-radius: 12rem;
      background: #ffffff;
      border: 1px solid #eceef2;
      display: flex;
      align-items: center;
      justify-content: center;

      svg {
        width: 22rem;
        height: 22rem;
      }

      &.is-doc {
        color: #fe2c55;
      }
      &.is-contact {
        color: #07c160;
      }
      &.is-voice {
        color: #4c8df6;
      }
      &.is-call {
        color: #161823;
      }
    }
  }
}

.dy-composer {
  background: #ffffff;
  border-top: 1px solid #f0f0f2;
  padding: 8rem 10rem 12rem;
  display: flex;
  align-items: center;
  gap: 8rem;
  flex-shrink: 0;
}

.dy-comp-btn {
  border: 0;
  background: transparent;
  width: 28rem;
  height: 28rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;

  svg {
    width: 23rem;
    height: 23rem;
  }
}

.dy-input-box {
  flex: 1;
  min-width: 0;
  background: #f4f5f7;
  border-radius: 18rem;
  padding: 7rem 12rem;
  display: flex;
  align-items: center;

  .dy-text-input {
    width: 100%;
    border: 0;
    background: transparent;
    outline: none;
    font-size: 14rem;
    color: #161823;

    &::placeholder {
      color: #a8a9b0;
    }
  }
}

.dy-hold-talk {
  flex: 1;
  height: 36rem;
  border: 1px solid #e4e6ec;
  border-radius: 18rem;
  background: #f7f8fa;
  color: #161823;
  font-size: 13.5rem;
  font-weight: 500;
  cursor: pointer;

  &.active {
    background: #e6e8ee;
  }
}

.dy-send-btn {
  border: 0;
  background: #fe2c55;
  color: #ffffff;
  height: 30rem;
  padding: 0 12rem;
  border-radius: 15rem;
  font-size: 12.5rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
}

.dy-sheet-mask {
  position: absolute;
  inset: 0;
  z-index: 40;
  background: rgba(15, 23, 42, 0.42);
  display: flex;
  align-items: flex-end;
}

.dy-sheet-card {
  width: 100%;
  background: #ffffff;
  border-radius: 16rem 16rem 0 0;
  padding: 18rem 16rem 20rem;
  display: flex;
  flex-direction: column;
  gap: 10rem;

  .dy-sheet-tag {
    align-self: flex-start;
    padding: 3rem 9rem;
    border-radius: 6rem;
    font-size: 11.5rem;
    font-weight: 600;

    &.is-doc {
      background: #fff0f3;
      color: #fe2c55;
    }
    &.is-contact {
      background: #ecfdf3;
      color: #07a954;
    }
  }

  .dy-sheet-title {
    font-size: 16rem;
    font-weight: 600;
    color: #161823;
    line-height: 1.4;
  }

  .dy-sheet-desc {
    font-size: 13.5rem;
    color: #5b5e66;
    background: #f5f6f8;
    padding: 10rem 12rem;
    border-radius: 8rem;
    line-height: 1.5;
    word-break: break-all;
  }

  .dy-sheet-primary {
    border: 0;
    height: 40rem;
    border-radius: 8rem;
    color: #ffffff;
    font-size: 14.5rem;
    font-weight: 600;
    cursor: pointer;

    &.is-doc {
      background: #fe2c55;
    }
    &.is-contact {
      background: #07c160;
    }
  }

  .dy-sheet-cancel {
    border: 0;
    height: 36rem;
    border-radius: 8rem;
    background: #f4f5f7;
    color: #4e5058;
    font-size: 14rem;
    cursor: pointer;
  }
}

.dy-sheet-fade-enter-active,
.dy-sheet-fade-leave-active {
  transition: opacity 0.18s ease;
}
.dy-sheet-fade-enter-from,
.dy-sheet-fade-leave-to {
  opacity: 0;
}

@keyframes dyBounce {
  0%, 80%, 100% {
    transform: translateY(0);
    opacity: 0.45;
  }
  40% {
    transform: translateY(-4rem);
    opacity: 1;
  }
}

@keyframes dyPulse {
  from { opacity: 0.45; }
  to { opacity: 1; }
}
</style>
