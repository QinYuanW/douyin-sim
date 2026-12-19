<template>
  <div id="ChatDetail">
    <header class="cd-header">
      <button type="button" class="cd-back" aria-label="返回" @click="router.back()">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 5l-7 7 7 7"
            stroke="#161823"
            stroke-width="2.1"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
      <span class="cd-title">聊天详情</span>
      <span class="cd-spacer"></span>
    </header>

    <div class="cd-scroll">
      <section class="cd-card">
        <div class="cd-peer-row" @click="goChat">
          <img
            v-if="activeChat?.avatar"
            :src="activeChat.avatar"
            alt=""
            class="cd-avatar"
          />
          <div v-else class="cd-avatar fallback">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="9" r="3.6" fill="#FFFFFF" />
              <path d="M5.5 19c.8-3 3.2-4.6 6.5-4.6s5.7 1.6 6.5 4.6" fill="#FFFFFF" />
            </svg>
          </div>
          <div class="cd-peer-meta">
            <div class="cd-peer-name">{{ activeChat?.title || '抖音用户' }}</div>
            <div class="cd-peer-sub">{{ activeChat?.statusText || '点击返回继续聊天' }}</div>
          </div>
          <svg class="cd-chevron" viewBox="0 0 16 16" fill="none">
            <path d="M6 4l4 4-4 4" stroke="#B0B3BB" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </section>

      <section class="cd-card">
        <div class="cd-row" @click="toggleMute">
          <span>消息免打扰</span>
          <button
            type="button"
            class="cd-switch"
            :class="{ on: Boolean(activeChat?.isMuted) }"
            role="switch"
            :aria-checked="Boolean(activeChat?.isMuted)"
          >
            <span class="cd-thumb"></span>
          </button>
        </div>
        <div class="cd-row" @click="togglePin">
          <span>置顶聊天</span>
          <button
            type="button"
            class="cd-switch"
            :class="{ on: Boolean(activeChat?.isPinned) }"
            role="switch"
            :aria-checked="Boolean(activeChat?.isPinned)"
          >
            <span class="cd-thumb"></span>
          </button>
        </div>
      </section>

      <section class="cd-card">
        <div class="cd-row clickable" @click="nav('/set-remark')">
          <span>设置备注</span>
          <svg class="cd-chevron" viewBox="0 0 16 16" fill="none">
            <path d="M6 4l4 4-4 4" stroke="#B0B3BB" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <div class="cd-row clickable" @click="nav('/home/report', { mode: 'chat' })">
          <span>举报</span>
          <svg class="cd-chevron" viewBox="0 0 16 16" fill="none">
            <path d="M6 4l4 4-4 4" stroke="#B0B3BB" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
        <div class="cd-row clickable danger" @click="blockDialog = true">
          <span>拉黑</span>
          <svg class="cd-chevron" viewBox="0 0 16 16" fill="none">
            <path d="M6 4l4 4-4 4" stroke="#B0B3BB" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </section>
    </div>

    <BlockDialog v-model="blockDialog" />
  </div>
</template>

<script setup lang="ts">
import BlockDialog from '../components/BlockDialog.vue'
import { useDmStore } from '@/store/dmStore'
import { useNav } from '@/utils/hooks/useNav'
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

defineOptions({
  name: 'ChatDetail'
})

const route = useRoute()
const router = useRouter()
const nav = useNav()
const dmStore = useDmStore()
const blockDialog = ref(false)

const chatId = computed(() => {
  const q = route.query.id
  if (typeof q === 'string' && dmStore.getChatById(q)) return q
  if (dmStore.activeChatId && dmStore.getChatById(dmStore.activeChatId)) return dmStore.activeChatId
  return 'dm-linxia'
})

const activeChat = computed(() => dmStore.getChatById(chatId.value))

function toggleMute() {
  dmStore.toggleMute(chatId.value)
}

function togglePin() {
  dmStore.togglePin(chatId.value)
}

function goChat() {
  router.back()
}
</script>

<style scoped lang="less">
#ChatDetail {
  position: fixed;
  inset: 0;
  background: #f5f6f8;
  color: #161823;
  display: flex;
  flex-direction: column;
  font-size: 14rem;
  overflow: hidden;
}

.cd-header {
  height: 48rem;
  padding: 0 12rem;
  background: #ffffff;
  border-bottom: 1px solid #f0f0f2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.cd-back {
  width: 30rem;
  height: 30rem;
  border: 0;
  background: transparent;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  svg {
    width: 22rem;
    height: 22rem;
  }
}

.cd-title {
  font-size: 16.5rem;
  font-weight: 600;
  color: #161823;
}

.cd-spacer {
  width: 30rem;
}

.cd-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 12rem;
  display: flex;
  flex-direction: column;
  gap: 10rem;
}

.cd-card {
  background: #ffffff;
  border-radius: 12rem;
  overflow: hidden;
}

.cd-peer-row {
  display: flex;
  align-items: center;
  gap: 12rem;
  padding: 12rem 14rem;
  cursor: pointer;
}

.cd-avatar {
  width: 48rem;
  height: 48rem;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;

  &.fallback {
    background: #d8dbe2;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 30rem;
      height: 30rem;
    }
  }
}

.cd-peer-meta {
  flex: 1;
  min-width: 0;

  .cd-peer-name {
    font-size: 15.5rem;
    font-weight: 600;
    color: #161823;
  }

  .cd-peer-sub {
    margin-top: 3rem;
    font-size: 12rem;
    color: #8a8b93;
  }
}

.cd-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14rem;
  font-size: 15rem;
  color: #161823;
  border-bottom: 1px solid #f4f5f7;
  cursor: pointer;

  &:last-child {
    border-bottom: 0;
  }

  &.clickable:active {
    background: #fafbfc;
  }

  &.danger {
    color: #fe2c55;
  }
}

.cd-chevron {
  width: 16rem;
  height: 16rem;
  flex-shrink: 0;
}

.cd-switch {
  width: 44rem;
  height: 24rem;
  border-radius: 999px;
  border: 0;
  background: #dcdfe6;
  padding: 2rem;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  transition: background-color 0.18s ease;

  .cd-thumb {
    width: 20rem;
    height: 20rem;
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 1rem 3rem rgba(0, 0, 0, 0.18);
    transition: transform 0.18s ease;
  }

  &.on {
    background: #24d665;

    .cd-thumb {
      transform: translateX(20rem);
    }
  }
}
</style>
