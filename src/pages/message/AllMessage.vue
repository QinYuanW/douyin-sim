<template>
  <div id="AllMessage">
    <header class="am-header">
      <button type="button" class="am-back" aria-label="返回" @click="router.back()">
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

      <button type="button" class="am-title-btn" @click="data.isShowType = !data.isShowType">
        <span>{{ showTypeText }}</span>
        <svg
          :class="{ open: data.isShowType }"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="#161823"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>

      <span class="am-spacer"></span>
    </header>

    <transition name="fade">
      <div v-if="data.isShowType" class="am-type-overlay" @click="data.isShowType = false">
        <div class="am-type-sheet" @click.stop>
          <button
            v-for="opt in filterOptions"
            :key="opt.key"
            type="button"
            class="am-type-row"
            :class="{ active: data.selectType === opt.key }"
            @click="selectFilter(opt.key)"
          >
            <span>{{ opt.label }}</span>
            <svg v-if="data.selectType === opt.key" viewBox="0 0 20 20" fill="none">
              <path
                d="M4.5 10.5l3.5 3.5 7.5-7.5"
                stroke="#FE2C55"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </transition>

    <div class="am-scroll">
      <div v-if="filteredInteractions.length === 0" class="am-empty">暂无此类互动消息</div>
      <div
        v-for="item in filteredInteractions"
        :key="item.id"
        class="am-row"
        @click="openActorChat(item)"
      >
        <img :src="item.actorAvatar" alt="" class="am-avatar" />
        <div class="am-main">
          <div class="am-name-line">
            <span class="am-name">{{ item.actorName }}</span>
            <span class="am-type-pill" :class="`t-${item.type}`">{{ typeBadgeLabel(item.type) }}</span>
          </div>
          <div class="am-desc">{{ item.desc }}</div>
          <div class="am-time">{{ item.time }}</div>
        </div>
        <img v-if="item.poster" :src="item.poster" alt="" class="am-poster" />
        <button v-else type="button" class="am-dm-btn" @click.stop="openActorChat(item)">
          私信
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { type DmInteractionItem, useDmStore } from '@/store/dmStore'
import { useNav } from '@/utils/hooks/useNav'
import { computed, reactive } from 'vue'
import { useRouter } from 'vue-router'

defineOptions({
  name: 'AllMessage'
})

const router = useRouter()
const nav = useNav()
const dmStore = useDmStore()

type FilterKey = 'all' | 'like' | 'at' | 'comment'

const filterOptions: Array<{ key: FilterKey; label: string }> = [
  { key: 'all', label: '全部消息' },
  { key: 'like', label: '赞' },
  { key: 'at', label: '@我的' },
  { key: 'comment', label: '评论' }
]

const data = reactive({
  isShowType: false,
  selectType: 'all' as FilterKey
})

const showTypeText = computed(() => {
  return filterOptions.find((v) => v.key === data.selectType)?.label || '全部消息'
})

const filteredInteractions = computed(() => {
  if (data.selectType === 'all') return dmStore.interactions
  return dmStore.interactions.filter((item) => item.type === data.selectType)
})

function typeBadgeLabel(t: DmInteractionItem['type']): string {
  if (t === 'like') return '点赞'
  if (t === 'comment') return '评论'
  if (t === 'at') return '@我'
  return '访客'
}

function selectFilter(key: FilterKey) {
  data.selectType = key
  data.isShowType = false
}

function openActorChat(item: DmInteractionItem) {
  const targetId = item.chatId || 'dm-linxia'
  dmStore.openChat(targetId)
  nav('/message/chat', { id: targetId })
}
</script>

<style scoped lang="less">
#AllMessage {
  position: fixed;
  inset: 0;
  background: #ffffff;
  color: #161823;
  display: flex;
  flex-direction: column;
  font-size: 14rem;
  overflow: hidden;
}

.am-header {
  height: 48rem;
  padding: 0 12rem;
  border-bottom: 1px solid #f0f0f2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  background: #ffffff;
  z-index: 20;
}

.am-back {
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

.am-title-btn {
  border: 0;
  background: transparent;
  display: inline-flex;
  align-items: center;
  gap: 4rem;
  font-size: 16.5rem;
  font-weight: 600;
  color: #161823;
  cursor: pointer;

  svg {
    width: 15rem;
    height: 15rem;
    transition: transform 0.2s ease;

    &.open {
      transform: rotate(180deg);
    }
  }
}

.am-spacer {
  width: 30rem;
}

.am-type-overlay {
  position: absolute;
  top: 48rem;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(15, 23, 42, 0.35);
  z-index: 30;
}

.am-type-sheet {
  background: #ffffff;
  border-radius: 0 0 14rem 14rem;
  padding: 4rem 0 8rem;
  box-shadow: 0 10rem 26rem rgba(22, 24, 35, 0.14);
}

.am-type-row {
  width: 100%;
  border: 0;
  background: transparent;
  padding: 12rem 18rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14.5rem;
  color: #161823;
  cursor: pointer;

  &.active {
    color: #fe2c55;
    font-weight: 600;
  }

  svg {
    width: 18rem;
    height: 18rem;
  }
}

.am-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 6rem 14rem 20rem;
}

.am-empty {
  padding: 60rem 0;
  text-align: center;
  color: #8a8b93;
  font-size: 14rem;
}

.am-row {
  display: flex;
  align-items: center;
  gap: 11rem;
  padding: 10rem 0;
  border-bottom: 1px solid #f4f5f7;
  cursor: pointer;

  &:active {
    background: #fafbfc;
  }
}

.am-avatar {
  width: 48rem;
  height: 48rem;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.am-main {
  flex: 1;
  min-width: 0;
}

.am-name-line {
  display: flex;
  align-items: center;
  gap: 6rem;
}

.am-name {
  font-size: 14.5rem;
  font-weight: 600;
  color: #161823;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.am-type-pill {
  font-size: 10.5rem;
  padding: 1rem 6rem;
  border-radius: 999px;
  flex-shrink: 0;

  &.t-like {
    background: #fff0f3;
    color: #fe2c55;
  }
  &.t-comment {
    background: #eef4ff;
    color: #2f6bff;
  }
  &.t-at {
    background: #ecfdf3;
    color: #07a954;
  }
  &.t-visit {
    background: #f4f5f7;
    color: #6b6e76;
  }
}

.am-desc {
  margin-top: 3rem;
  font-size: 13rem;
  color: #4e5058;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.am-time {
  margin-top: 3rem;
  font-size: 11.5rem;
  color: #a8a9b0;
  font-variant-numeric: tabular-nums;
}

.am-poster {
  width: 48rem;
  height: 60rem;
  border-radius: 6rem;
  object-fit: cover;
  flex-shrink: 0;
}

.am-dm-btn {
  border: 0;
  height: 28rem;
  padding: 0 12rem;
  border-radius: 6rem;
  background: #f1f2f5;
  color: #161823;
  font-size: 12rem;
  font-weight: 500;
  cursor: pointer;
  flex-shrink: 0;
}
</style>
