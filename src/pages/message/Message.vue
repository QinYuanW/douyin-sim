<template>
  <div id="Message" :class="data.createChatDialog ? 'disable-scroll' : ''">
    <!-- 顶部悬浮私信通知横幅（移植自 douyin-dm-sim） -->
    <transition name="dy-toast-slide">
      <div
        v-if="dmStore.toastBanner.visible"
        class="dy-toast-banner"
        role="status"
        @click="openChatFromToast"
      >
        <div class="dy-toast-avatar-wrap">
          <img :src="dmStore.toastBanner.avatar" alt="" class="dy-toast-avatar" />
          <span class="dy-toast-app-badge" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M14.6 4v9.4a3.6 3.6 0 1 1-2.5-3.43V7.38a6.2 6.2 0 1 0 5.1 6.08V8.8a6.9 6.9 0 0 0 3.7 1.1V7.28a4.2 4.2 0 0 1-3.7-3.28h-2.6Z"
                fill="#FFFFFF"
              />
            </svg>
          </span>
        </div>
        <div class="dy-toast-body">
          <div class="dy-toast-head">
            <span class="dy-toast-name">{{ dmStore.toastBanner.name }}</span>
            <span class="dy-toast-time">{{ dmStore.toastBanner.timeText }}</span>
          </div>
          <div class="dy-toast-text">{{ dmStore.toastBanner.preview }}</div>
        </div>
        <span class="dy-toast-pill">回复</span>
      </div>
    </transition>

    <div class="no-search" v-show="!data.searching" @click="data.showPlusMenu = false">
      <header class="msg-header">
        <div class="header-left">
          <div class="icon-btn" @click="nav('/home')" aria-label="菜单">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3.5 6.5H20.5M3.5 12H17.5M3.5 17.5H13.5"
                stroke="#161823"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="icon-btn" @click="nav('/me')" aria-label="装扮">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M8.5 4.8L5.2 6.4L3.2 10.5L6.2 12L7.3 9.8V19.2H15.2"
                stroke="#161823"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8.5 4.8C9.2 6.1 10.5 6.8 12 6.8C13.5 6.8 14.8 6.1 15.5 4.8L18.8 6.4L20.8 10.5L17.8 12L16.7 9.8V13"
                stroke="#161823"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M17.8 15.2L18.6 17L20.4 17.8L18.6 18.6L17.8 20.4L17 18.6L15.2 17.8L17 17L17.8 15.2Z"
                fill="#161823"
              />
            </svg>
          </div>
        </div>

        <div class="header-title">消息</div>

        <div class="header-right">
          <div class="icon-btn" @click.stop="data.searching = true" aria-label="搜索">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6.8" stroke="#161823" stroke-width="2" />
              <path
                d="M16.2 16.2L20.5 20.5"
                stroke="#161823"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="plus-menu-anchor">
            <div class="icon-btn" @click.stop="data.showPlusMenu = !data.showPlusMenu" aria-label="更多操作">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="#161823" stroke-width="1.8" />
                <path
                  d="M12 8.2V15.8M8.2 12H15.8"
                  stroke="#161823"
                  stroke-width="1.8"
                  stroke-linecap="round"
                />
              </svg>
            </div>
            <transition name="dy-pop">
              <div v-if="data.showPlusMenu" class="plus-popover" @click.stop>
                <button type="button" class="pop-item" @click="openCreateGroup">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 12a8 8 0 1 1 3.2 6.4L4 20l1.2-3.4A7.9 7.9 0 0 1 4 12Z"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <span>发起群聊</span>
                </button>
                <button type="button" class="pop-item" @click="triggerMockIncoming">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Z"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linejoin="round"
                    />
                    <path d="M9.5 19a2.5 2.5 0 0 0 5 0" stroke="currentColor" stroke-width="1.8" />
                  </svg>
                  <span>模拟来一条私信</span>
                </button>
                <button type="button" class="pop-item" @click="goScan">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                    />
                  </svg>
                  <span>扫一扫</span>
                </button>
              </div>
            </transition>
          </div>
        </div>
      </header>

      <div class="msg-scroll">
        <div class="stories">
          <div
            class="story-item"
            v-for="(story, idx) in dmStore.stories"
            :key="story.id"
            @click="onStoryClick(story, idx)"
          >
            <div class="story-avatar">
              <img :src="story.avatar" alt="" />
              <span v-if="story.hasPlus" class="story-plus-badge" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 3.6V12.4M3.6 8H12.4"
                    stroke="white"
                    stroke-width="2.2"
                    stroke-linecap="round"
                  />
                </svg>
              </span>
            </div>
            <span class="story-name">{{ story.name }}</span>
          </div>
        </div>

        <div class="messages">
          <div
            class="message-row"
            :class="{ 'is-pinned': item.isPinned && item.type !== 'interact' }"
            v-for="item in dmStore.messageItems"
            :key="item.id"
            @click="openConversation(item)"
          >
            <div class="avatar-wrap" :class="{ 'has-ring': item.hasRing }">
              <div v-if="item.type === 'interact'" class="avatar-circle interact-icon">
                <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
                  <circle cx="50" cy="50" r="50" fill="#FE3D85" />
                  <path
                    d="M 26.13 60.40 A 2.20 2.20 0 0 1 23.29 57.15 L 36.70 39.72 A 3.98 3.98 0 0 1 41.83 38.69 L 59.54 48.82 A 1.91 1.91 0 0 0 61.55 48.75 L 73.23 40.95 A 2.19 2.19 0 0 1 76.15 44.14 L 62.58 61.17 A 3.17 3.17 0 0 1 58.69 62.03 L 41.72 53.59 A 4.10 4.10 0 0 0 37.86 53.70 Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
              <div v-else-if="item.type === 'default-user'" class="avatar-circle default-user-icon">
                <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <circle cx="18" cy="13.5" r="5.5" fill="#F8F9FA" />
                  <path
                    d="M8.5 29.5C9.6 24.3 13.4 21.2 18 21.2C22.6 21.2 26.4 24.3 27.5 29.5"
                    fill="#F8F9FA"
                  />
                </svg>
              </div>
              <img v-else :src="item.avatar" alt="" class="avatar-img" />
              <span v-if="item.type !== 'interact' && !item.hasRing && item.online" class="online-dot"></span>
            </div>

            <div class="row-main">
              <div class="row-title">
                <svg
                  v-if="item.hasStar"
                  class="title-star"
                  viewBox="0 0 20 20"
                  fill="#F7B500"
                  aria-hidden="true"
                >
                  <path
                    d="M10 2.3L12.3 7L17.5 7.7L13.7 11.3L14.6 16.5L10 14L5.4 16.5L6.3 11.3L2.5 7.7L7.7 7L10 2.3Z"
                  />
                </svg>
                <span class="title-text">{{ item.title }}</span>
              </div>
              <div class="row-subtitle" :class="{ 'is-unread': item.unread > 0 }">
                <span v-if="item.tag" class="red-tag">{{ item.tag }}</span>
                <span v-else-if="item.cardSent" class="red-tag">[资料卡]</span>
                <span class="sub-text">{{ item.preview }}</span>
              </div>
            </div>

            <div class="row-meta">
              <span class="meta-time">{{ item.time }}</span>
              <span
                v-if="item.unread > 0"
                class="unread-pill"
                :class="{ wide: formatUnread(item.unread).length > 2, muted: item.isMuted }"
              >
                {{ formatUnread(item.unread) }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <from-bottom-dialog page-id="Message" v-model="data.createChatDialog" mode="white">
        <div class="create-chat-wrapper" v-show="!data.showJoinedChat">
          <div class="sheet-head">
            <span class="sheet-title">发起群聊</span>
            <button type="button" class="sheet-close" @click="data.createChatDialog = false">取消</button>
          </div>
          <Search
            @click="data.isShowRightText = true"
            @notice="data.isShowRightText = false"
            @clear="data.isShowRightText = false"
            class="ml2r mr2r"
            mode="light"
            placeholder="搜索用户"
            v-model="data.createChatSearchKey"
          ></Search>
          <template v-if="data.createChatSearchKey">
            <div class="search-result" v-if="data.searchFriends.length">
              <div
                class="search-result-item"
                :key="i"
                v-for="(item, i) in data.searchFriends"
                @click="handleClick(item)"
              >
                <img class="left" :src="_checkImgUrl(item.avatar)" alt="" />
                <div class="right">
                  <div class="info">
                    <span class="name">{{ item.name }}</span>
                    <span class="account">{{ item.account ? '抖音号:' + item.account : '' }}</span>
                  </div>
                  <Check mode="red" style="height: 20rem; width: 20rem" v-model="item.select" />
                </div>
              </div>
            </div>
            <div class="no-result" v-else>
              <div class="notice-h1">搜索结果为空</div>
              <div class="notice-h2">没有搜索到相关的联系人</div>
            </div>
          </template>
          <template v-else>
            <div class="joined-chat" @click="data.showJoinedChat = true">
              <img class="left" src="../../assets/img/icon/people-gray.png" alt="" />
              <div class="right">
                <span>已加入的群聊</span>
                <dy-back direction="right" mode="gray"></dy-back>
              </div>
            </div>
            <div class="friend-list">
              <div class="index">全部联系人</div>
              <div
                class="friend-item"
                :key="i"
                v-for="(item, i) in store.friends.all"
                @click="item.select = !item.select"
              >
                <img class="left" :src="_checkImgUrl(item.avatar)" alt="" />
                <div class="right">
                  <span>{{ item.name }}</span>
                  <Check mode="red" style="height: 20rem; width: 20rem" v-model="item.select" />
                </div>
              </div>
            </div>
          </template>
          <div class="btn-wrapper">
            <button type="button" class="btn primary" @click="confirmCreateGroup">
              发起群聊{{ selectFriends ? `(${selectFriends})` : '' }}
            </button>
          </div>
        </div>
        <div class="joined-chat-wrapper" v-show="data.showJoinedChat">
          <div class="nav">
            <dy-back @click="data.showJoinedChat = false" mode="gray" scale="1.2"></dy-back>
            <span>已加入的群聊</span>
            <span>&nbsp;</span>
          </div>
          <div class="chat-list">
            <div
              class="chat-item"
              v-for="item in dmStore.joinedGroupItems"
              :key="item.id"
              @click="openJoinedGroup(item)"
            >
              <img class="left" :src="item.avatar" alt="" />
              <div class="right">
                <div class="title">
                  <div class="name">{{ item.title }}</div>
                </div>
                <dy-back direction="right" mode="gray"></dy-back>
              </div>
            </div>
          </div>
          <NoMore></NoMore>
        </div>
      </from-bottom-dialog>

      <BaseFooter :init-tab="4" :is-white="true" friend-badge="1" :msg-badge="dmStore.totalUnreadBadge" />
    </div>

    <div class="searching" v-show="data.searching">
      <Search
        v-model="data.searchKey"
        mode="light"
        right-text="取消"
        right-text-color="#161823"
        @notice="data.searching = false"
        :isShowRightText="true"
      />
      <div class="more-chat">
        <template v-if="data.searchKey">
          <template v-if="searchDmItems.length">
            <div class="sub-title">
              <span>私信会话</span>
            </div>
            <div
              class="search-dm-row"
              v-for="chat in searchDmItems"
              :key="chat.id"
              @click="openFromSearch(chat)"
            >
              <img
                v-if="chat.avatar"
                :src="chat.avatar"
                alt=""
                class="search-dm-avatar"
              />
              <div v-else class="search-dm-avatar fallback">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="9" r="3.6" fill="#FFFFFF" />
                  <path d="M5.5 19c.8-3 3.2-4.6 6.5-4.6s5.7 1.6 6.5 4.6" fill="#FFFFFF" />
                </svg>
              </div>
              <div class="search-dm-meta">
                <div class="search-dm-name">{{ chat.title }}</div>
                <div class="search-dm-preview">{{ chat.preview }}</div>
              </div>
              <span class="search-dm-time">{{ chat.time }}</span>
            </div>
          </template>

          <div class="sub-title" v-if="searchFriendsAll.length">
            <span>联系人</span>
            <div
              class="right"
              v-if="searchFriendsAll.length > 3"
              @click="nav('/message/more-search', { key: data.searchKey })"
            >
              <span>更多联系人</span>
              <dy-back mode="gray" img="back" scale=".6" direction="right" />
            </div>
          </div>
          <People
            v-for="item in searchFriendsAll.slice(0, 3)"
            :key="item.id"
            mode="search"
            :searchKey="data.searchKey"
            :people="item"
          />
          <div class="goto-search-page" @click="nav('/home/search', { key: data.searchKey })">
            <img class="icon" src="../../assets/img/icon/search-light.png" alt="" />
            <div class="right">
              <div class="left">
                <span>搜索 <span style="color: #fe2c55">{{ data.searchKey }}</span></span>
                <span class="second-text-color f12">视频、用户、音乐、话题、地点等</span>
              </div>
              <dy-back mode="gray" img="back" direction="right" scale=".7" />
            </div>
          </div>
        </template>
        <template v-else>
          <div class="sub-title">最近联系</div>
          <div
            class="search-dm-row"
            v-for="chat in recentDmItems"
            :key="chat.id"
            @click="openFromSearch(chat)"
          >
            <img
              v-if="chat.avatar"
              :src="chat.avatar"
              alt=""
              class="search-dm-avatar"
            />
            <div v-else class="search-dm-avatar fallback">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="9" r="3.6" fill="#FFFFFF" />
                <path d="M5.5 19c.8-3 3.2-4.6 6.5-4.6s5.7 1.6 6.5 4.6" fill="#FFFFFF" />
              </svg>
            </div>
            <div class="search-dm-meta">
              <div class="search-dm-name">{{ chat.title }}</div>
              <div class="search-dm-preview">{{ chat.preview }}</div>
            </div>
            <span class="search-dm-time">{{ chat.time }}</span>
          </div>
          <div class="sub-title">更多聊天</div>
          <People v-for="item in data.moreChat" :key="item.id" :people="item" />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Search from '../../components/Search.vue'
import FromBottomDialog from '../../components/dialog/FromBottomDialog.vue'
import Check from '../../components/Check.vue'
import People from '../people/components/Peoples.vue'
import { useBaseStore } from '@/store/pinia'
import { type DmChatItem, useDmStore } from '@/store/dmStore'
import { computed, onMounted, reactive, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useNav } from '@/utils/hooks/useNav.js'
import { _checkImgUrl, cloneDeep } from '@/utils'

defineOptions({
  name: 'Message'
})

const store = useBaseStore()
const dmStore = useDmStore()
const nav = useNav()
const route = useRoute()

const data = reactive({
  searching: false,
  searchKey: '',
  createChatSearchKey: '',
  showJoinedChat: false,
  showPlusMenu: false,
  createChatDialog: false,
  isShowRightText: false,
  searchFriends: [] as any[],
  moreChat: [] as any[]
})

function formatUnread(n: number): string {
  return n > 99 ? '99+' : String(n)
}

function openConversation(item: DmChatItem) {
  data.showPlusMenu = false
  if (item.type === 'interact') {
    dmStore.openChat(item.id)
    nav('/message/all')
    return
  }
  dmStore.openChat(item.id)
  nav('/message/chat', { id: item.id })
}

function onStoryClick(story: { id: string }, idx: number) {
  if (idx === 0) {
    nav('/publish')
    return
  }
  const chatId = dmStore.resolveStoryChatId(story.id)
  dmStore.openChat(chatId)
  nav('/message/chat', { id: chatId })
}

function openChatFromToast() {
  const id = dmStore.toastBanner.chatId
  dmStore.hideToast()
  if (id) {
    dmStore.openChat(id)
    nav('/message/chat', { id })
  }
}

function openCreateGroup() {
  data.showPlusMenu = false
  data.showJoinedChat = false
  data.createChatDialog = true
}

function triggerMockIncoming() {
  data.showPlusMenu = false
  dmStore.simulateIncomingMessage()
}

function goScan() {
  data.showPlusMenu = false
  nav('/scan')
}

function openFromSearch(chat: DmChatItem) {
  data.searching = false
  data.searchKey = ''
  dmStore.openChat(chat.id)
  nav('/message/chat', { id: chat.id })
}

function openJoinedGroup(chat: DmChatItem) {
  data.showJoinedChat = false
  data.createChatDialog = false
  dmStore.openChat(chat.id)
  nav('/message/chat', { id: chat.id })
}

function confirmCreateGroup() {
  const selected = store.friends.all.filter((v) => v.select)
  const names = selected.map((v) => v.name)
  selected.forEach((v) => {
    v.select = false
  })
  data.createChatSearchKey = ''
  data.createChatDialog = false
  const group = dmStore.createGroupChat(names)
  dmStore.openChat(group.id)
  nav('/message/chat', { id: group.id })
}

onMounted(() => {
  data.moreChat = cloneDeep(store.friends.all.slice(0, 3))
  const openParam = typeof route.query.open === 'string' ? route.query.open : ''
  if (openParam && dmStore.getChatById(openParam)) {
    dmStore.openChat(openParam)
    nav('/message/chat', { id: openParam })
  }
})

watch(
  () => route.query.open,
  (val) => {
    if (typeof val === 'string' && val && dmStore.getChatById(val)) {
      dmStore.openChat(val)
      nav('/message/chat', { id: val })
    }
  }
)

const selectFriends = computed(() => {
  return store.friends.all.filter((v) => v.select).length
})

const recentDmItems = computed(() =>
  dmStore.messageItems.filter((item) => item.type !== 'interact').slice(0, 4)
)

const searchDmItems = computed(() => {
  const kw = data.searchKey.trim().toLowerCase()
  if (!kw) return []
  return dmStore.messageItems.filter(
    (item) =>
      item.type !== 'interact' &&
      (item.title.toLowerCase().includes(kw) || item.preview.toLowerCase().includes(kw))
  )
})

const searchFriendsAll = computed(() => {
  const kw = data.searchKey.trim()
  if (!kw) return []
  return store.friends.all.filter((v) => {
    return v.name.includes(kw) || v.account.includes(kw)
  })
})

watch(
  () => data.createChatSearchKey,
  (newVal) => {
    if (newVal) {
      data.searchFriends = store.friends.all.filter((v) => {
        if (v.name.includes(newVal)) return true
        return v.account.includes(newVal)
      })
    } else {
      data.searchFriends = []
    }
  }
)

function handleClick(item: any) {
  item.select = !item.select
  data.createChatSearchKey = ''
}
</script>

<style scoped lang="less">
@import '../../assets/less/index';

#Message {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  font-size: 14rem;
  background: #ffffff;
  color: #161823;
  overflow: hidden;

  .dy-toast-banner {
    position: absolute;
    top: 10rem;
    left: 10rem;
    right: 10rem;
    z-index: 40;
    display: flex;
    align-items: center;
    gap: 10rem;
    padding: 9rem 11rem;
    border-radius: 14rem;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(12px);
    box-shadow: 0 8rem 26rem rgba(22, 24, 35, 0.16), 0 0 0 1px rgba(22, 24, 35, 0.06);
    cursor: pointer;

    .dy-toast-avatar-wrap {
      position: relative;
      width: 38rem;
      height: 38rem;
      flex-shrink: 0;

      .dy-toast-avatar {
        width: 38rem;
        height: 38rem;
        border-radius: 50%;
        object-fit: cover;
        display: block;
      }

      .dy-toast-app-badge {
        position: absolute;
        right: -2rem;
        bottom: -2rem;
        width: 16rem;
        height: 16rem;
        border-radius: 50%;
        background: #161823;
        border: 1.5rem solid #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;

        svg {
          width: 10rem;
          height: 10rem;
        }
      }
    }

    .dy-toast-body {
      flex: 1;
      min-width: 0;

      .dy-toast-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6rem;

        .dy-toast-name {
          font-size: 13.5rem;
          font-weight: 600;
          color: #161823;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .dy-toast-time {
          font-size: 11rem;
          color: #8a8b93;
          flex-shrink: 0;
        }
      }

      .dy-toast-text {
        margin-top: 2rem;
        font-size: 12.5rem;
        color: #4e5058;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    }

    .dy-toast-pill {
      flex-shrink: 0;
      padding: 4rem 9rem;
      border-radius: 999px;
      background: #fe2c55;
      color: #ffffff;
      font-size: 11rem;
      font-weight: 600;
    }
  }

  .no-search {
    height: calc(var(--vh, 1vh) * 100);
    display: flex;
    flex-direction: column;
    background: #ffffff;

    .msg-header {
      height: 46rem;
      padding: 0 14rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;
      flex-shrink: 0;
      background: #ffffff;
      z-index: 20;

      .header-left,
      .header-right {
        display: flex;
        align-items: center;
        gap: 18rem;
        z-index: 1;
      }

      .plus-menu-anchor {
        position: relative;

        .plus-popover {
          position: absolute;
          top: 32rem;
          right: -4rem;
          width: 152rem;
          background: #23252f;
          color: #ffffff;
          border-radius: 10rem;
          padding: 5rem 0;
          box-shadow: 0 10rem 28rem rgba(15, 23, 42, 0.28);
          z-index: 30;

          &::before {
            content: '';
            position: absolute;
            top: -5rem;
            right: 11rem;
            width: 10rem;
            height: 10rem;
            background: #23252f;
            transform: rotate(45deg);
          }

          .pop-item {
            width: 100%;
            border: 0;
            background: transparent;
            color: #ffffff;
            display: flex;
            align-items: center;
            gap: 10rem;
            padding: 10rem 14rem;
            font-size: 13.5rem;
            cursor: pointer;
            text-align: left;

            svg {
              width: 17rem;
              height: 17rem;
              flex-shrink: 0;
              opacity: 0.9;
            }

            &:active {
              background: rgba(255, 255, 255, 0.1);
            }
          }
        }
      }

      .icon-btn {
        width: 24rem;
        height: 24rem;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;

        svg {
          width: 22rem;
          height: 22rem;
        }
      }

      .header-title {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        font-size: 17.5rem;
        font-weight: 600;
        color: #161823;
      }
    }

    .msg-scroll {
      flex: 1;
      overflow-y: auto;
      padding-bottom: var(--footer-height);
      -webkit-overflow-scrolling: touch;
    }

    .stories {
      display: flex;
      align-items: flex-start;
      gap: 10rem;
      padding: 8rem 12rem 10rem;
      overflow-x: auto;

      .story-item {
        width: 60rem;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;

        .story-avatar {
          position: relative;
          width: 54rem;
          height: 54rem;
          margin-bottom: 6rem;
          display: flex;
          align-items: center;
          justify-content: center;

          img {
            width: 54rem;
            height: 54rem;
            border-radius: 50%;
            object-fit: cover;
            display: block;
          }

          .story-plus-badge {
            position: absolute;
            right: -2rem;
            bottom: -1rem;
            width: 20rem;
            height: 20rem;
            border-radius: 50%;
            background: #36c647;
            border: 2.2rem solid #ffffff;
            box-sizing: border-box;
            display: flex;
            align-items: center;
            justify-content: center;

            svg {
              width: 11rem;
              height: 11rem;
            }
          }
        }

        .story-name {
          width: 60rem;
          font-size: 12rem;
          color: #161823;
          text-align: center;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }

    .messages {
      padding-top: 2rem;

      .message-row {
        display: flex;
        align-items: center;
        padding: 8rem 14rem;
        gap: 11rem;
        cursor: pointer;

        &.is-pinned {
          background: #fafbfc;
        }

        &:active {
          background: #f2f3f6;
        }

        .avatar-wrap {
          position: relative;
          width: 50rem;
          height: 50rem;
          flex-shrink: 0;

          &.has-ring {
            padding: 2.5rem;
            box-sizing: border-box;
            border-radius: 50%;
            background: linear-gradient(135deg, #25f4ee 0%, #24d665 100%);

            .avatar-img {
              width: 100%;
              height: 100%;
              border: 2rem solid #ffffff;
              box-sizing: border-box;
            }
          }

          .avatar-img {
            width: 50rem;
            height: 50rem;
            border-radius: 50%;
            object-fit: cover;
            display: block;
          }

          .online-dot {
            position: absolute;
            right: 1rem;
            bottom: 1rem;
            width: 11rem;
            height: 11rem;
            border-radius: 50%;
            background: #24d665;
            border: 2rem solid #ffffff;
            box-sizing: border-box;
          }

          .avatar-circle {
            width: 50rem;
            height: 50rem;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;

            svg {
              width: 34rem;
              height: 34rem;
            }
          }

          .interact-icon {
            background: transparent;

            svg {
              width: 100%;
              height: 100%;
              display: block;
            }
          }

          .default-user-icon {
            background: #e1e3e8;

            svg {
              width: 44rem;
              height: 44rem;
            }
          }
        }

        .row-main {
          flex: 1;
          min-width: 0;

          .row-title {
            display: flex;
            align-items: center;
            gap: 2rem;
            font-size: 16rem;
            font-weight: 500;
            color: #161823;
            line-height: 22rem;

            .title-star {
              width: 16rem;
              height: 16rem;
              flex-shrink: 0;
            }

            .title-text {
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
          }

          .row-subtitle {
            margin-top: 3rem;
            font-size: 13rem;
            color: #8a8b93;
            line-height: 18rem;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;

            &.is-unread {
              color: #4e5058;
            }

            .red-tag {
              color: #fe2c55;
              margin-right: 3rem;
              font-weight: 500;
            }
          }
        }

        .row-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: flex-start;
          padding-top: 2rem;
          gap: 5rem;
          flex-shrink: 0;
          min-height: 40rem;

          .meta-time {
            font-size: 12rem;
            color: #a8a9b0;
            font-variant-numeric: tabular-nums;
          }

          .unread-pill {
            min-width: 18rem;
            height: 17rem;
            padding: 0 5.5rem;
            box-sizing: border-box;
            border-radius: 9rem;
            background: #fe2c55;
            color: #ffffff;
            font-size: 11.5rem;
            font-weight: 600;
            line-height: 17rem;
            text-align: center;
            font-variant-numeric: tabular-nums;

            &.wide {
              padding: 0 6rem;
            }

            &.muted {
              background: #c8cbd2;
            }
          }
        }
      }
    }

    .create-chat-wrapper {
      min-height: 68vh;
      padding-bottom: 68rem;
      color: #161823;
      background: #ffffff;

      .sheet-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14rem 16rem 10rem;

        .sheet-title {
          font-size: 16rem;
          font-weight: 600;
          color: #161823;
        }

        .sheet-close {
          border: 0;
          background: transparent;
          color: #6b6e76;
          font-size: 14rem;
          cursor: pointer;
        }
      }

      .joined-chat {
        border-bottom: 1px solid #f2f3f5;
        height: 50rem;
        padding: 0 16rem;
        display: flex;
        align-items: center;
        cursor: pointer;

        .left {
          width: 22rem;
          height: 22rem;
          margin-right: 12rem;
        }

        .right {
          font-size: 14.5rem;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #161823;
        }
      }

      .friend-list {
        padding: 0 16rem;

        .index {
          height: 38rem;
          line-height: 38rem;
          font-size: 12.5rem;
          color: #8a8b93;
        }

        .friend-item {
          display: flex;
          align-items: center;
          padding: 8rem 0;
          cursor: pointer;

          .left {
            width: 42rem;
            height: 42rem;
            border-radius: 50%;
            object-fit: cover;
            margin-right: 12rem;
          }

          .right {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: #161823;
            font-size: 14.5rem;
            border-bottom: 1px solid #f2f3f5;
            padding-bottom: 8rem;
          }
        }
      }

      .btn-wrapper {
        position: sticky;
        bottom: 0;
        padding: 10rem 16rem 14rem;
        background: #ffffff;
        border-top: 1px solid #f0f0f2;

        .btn.primary {
          width: 100%;
          height: 40rem;
          border: 0;
          border-radius: 8rem;
          background: #fe2c55;
          color: #ffffff;
          font-size: 14.5rem;
          font-weight: 600;
          cursor: pointer;
        }
      }

      .search-result {
        padding: 8rem 16rem;

        .search-result-item {
          display: flex;
          align-items: center;
          padding: 8rem 0;
          cursor: pointer;

          .left {
            width: 42rem;
            height: 42rem;
            border-radius: 50%;
            object-fit: cover;
            margin-right: 12rem;
          }

          .right {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;

            .info {
              display: flex;
              flex-direction: column;

              .name {
                font-size: 14.5rem;
                color: #161823;
              }

              .account {
                font-size: 12rem;
                color: #8a8b93;
              }
            }
          }
        }
      }

      .no-result {
        height: 40vh;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;

        .notice-h1 {
          font-size: 15.5rem;
          color: #161823;
        }

        .notice-h2 {
          margin-top: 8rem;
          font-size: 13rem;
          color: #8a8b93;
        }
      }
    }

    .joined-chat-wrapper {
      min-height: 68vh;
      color: #161823;
      background: #ffffff;

      .nav {
        font-size: 16rem;
        font-weight: 600;
        padding: 16rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid #f0f0f2;
      }

      .chat-list {
        padding: 8rem 16rem;

        .chat-item {
          padding: 10rem 0;
          display: flex;
          align-items: center;
          cursor: pointer;

          .left {
            width: 44rem;
            height: 44rem;
            border-radius: 50%;
            margin-right: 12rem;
            object-fit: cover;
          }

          .right {
            font-size: 14.5rem;
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: #161823;
          }
        }
      }
    }
  }

  .searching {
    height: 100%;
    background: #ffffff;
    color: #161823;
    padding: var(--page-padding);
    overflow-y: auto;

    .sub-title {
      margin-top: var(--page-padding);
      margin-bottom: 6rem;
      color: #8a8b93;
      font-size: 12rem;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .right {
        display: flex;
        align-items: center;
      }
    }

    .search-dm-row {
      display: flex;
      align-items: center;
      gap: 10rem;
      padding: 8rem 0;
      border-bottom: 1px solid #f4f5f7;
      cursor: pointer;

      .search-dm-avatar {
        width: 42rem;
        height: 42rem;
        border-radius: 50%;
        object-fit: cover;
        flex-shrink: 0;

        &.fallback {
          background: #d8dbe2;
          display: flex;
          align-items: center;
          justify-content: center;

          svg {
            width: 28rem;
            height: 28rem;
          }
        }
      }

      .search-dm-meta {
        flex: 1;
        min-width: 0;

        .search-dm-name {
          font-size: 14.5rem;
          font-weight: 500;
          color: #161823;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .search-dm-preview {
          margin-top: 2rem;
          font-size: 12.5rem;
          color: #8a8b93;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }

      .search-dm-time {
        font-size: 11.5rem;
        color: #a8a9b0;
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }
    }

    .goto-search-page {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: var(--page-padding);
      margin-top: var(--page-padding);
      border-top: 1px solid #f0f0f2;
      cursor: pointer;

      .icon {
        border-radius: 50%;
        padding: 13rem;
        background: #f4f4f6;
        width: 22rem;
        height: 22rem;
        margin-right: 10rem;
      }

      .right {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;

        .left {
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .second-text-color {
            margin-top: 5rem;
          }
        }
      }
    }
  }
}

.dy-toast-slide-enter-active,
.dy-toast-slide-leave-active {
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}
.dy-toast-slide-enter-from,
.dy-toast-slide-leave-to {
  transform: translateY(-22rem);
  opacity: 0;
}

.dy-pop-enter-active,
.dy-pop-leave-active {
  transition: opacity 0.16s ease, transform 0.16s ease;
  transform-origin: top right;
}
.dy-pop-enter-from,
.dy-pop-leave-to {
  opacity: 0;
  transform: scale(0.92);
}
</style>
