<template>
  <div id="Message" :class="data.createChatDialog ? 'disable-scroll' : ''">
    <div class="no-search" v-show="!data.searching">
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
          <div class="icon-btn" @click="data.searching = true" aria-label="搜索">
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
          <div class="icon-btn" @click="data.createChatDialog = true" aria-label="发起群聊">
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
        </div>
      </header>

      <div class="msg-scroll">
        <div class="stories">
          <div
            class="story-item"
            v-for="(story, idx) in stories"
            :key="idx"
            @click="idx === 0 ? nav('/publish') : nav('/message/chat')"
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
            v-for="item in messageItems"
            :key="item.id"
            @click="nav(item.route || '/message/chat')"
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
              <div class="row-subtitle">
                <span v-if="item.tag" class="red-tag">{{ item.tag }}</span>
                <span class="sub-text">{{ item.preview }}</span>
              </div>
            </div>

            <div class="row-meta">
              <span class="meta-time">{{ item.time }}</span>
              <span
                v-if="item.unread"
                class="unread-pill"
                :class="{ wide: String(item.unread).length > 2 }"
              >
                {{ item.unread }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <from-bottom-dialog page-id="Message" v-model="data.createChatDialog">
        <div class="create-chat-wrapper" v-show="!data.showJoinedChat">
          <Search
            :isShowRightText="data.isShowRightText"
            @click="data.isShowRightText = true"
            @notice="data.isShowRightText = false"
            @clear="data.isShowRightText = false"
            class="ml2r mr2r"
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
                  <img v-if="item.select" src="../../assets/img/icon/message/checked.png" alt="" />
                  <img
                    v-if="!item.select"
                    src="../../assets/img/icon/message/no-check2.png"
                    alt=""
                  />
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
                <dy-back direction="right" mode="light"></dy-back>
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
            <div class="btn primary">发起群聊{{ selectFriends ? `(${selectFriends})` : '' }}</div>
          </div>
        </div>
        <div class="joined-chat-wrapper" v-show="data.showJoinedChat">
          <div class="nav">
            <dy-back @click="data.showJoinedChat = false" mode="light" scale="1.2"></dy-back>
            <span>已加入的群聊</span>
            <span>&nbsp;</span>
          </div>
          <div class="chat-list">
            <div class="chat-item" :key="i" v-for="(item, i) in joinedGroupItems">
              <img class="left" :src="item.avatar" alt="" />
              <div class="right">
                <div class="title">
                  <div class="name">{{ item.title }}</div>
                </div>
                <dy-back direction="right" mode="light"></dy-back>
              </div>
            </div>
          </div>
          <NoMore></NoMore>
        </div>
      </from-bottom-dialog>

      <BaseFooter :init-tab="4" :is-white="true" friend-badge="1" msg-badge="27" />
    </div>

    <div class="searching" v-show="data.searching">
      <Search
        v-model="data.searchKey"
        right-text="取消"
        right-text-color="#161823"
        @notice="data.searching = false"
        :isShowRightText="true"
      />
      <div class="more-chat">
        <template v-if="data.searchKey">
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
import { computed, onMounted, reactive, watch } from 'vue'
import { useNav } from '@/utils/hooks/useNav.js'
import { _checkImgUrl, cloneDeep } from '@/utils'

defineOptions({
  name: 'Message'
})

const store = useBaseStore()
const nav = useNav()

const stories = [
  { name: '限时日常', avatar: '/custom/netizens/story-1.jpg', hasPlus: true },
  { name: '陈思琪', avatar: '/custom/netizens/story-2.jpg', hasPlus: false },
  { name: '陆子轩', avatar: '/custom/netizens/story-3.jpg', hasPlus: false },
  { name: '林嘉禾', avatar: '/custom/netizens/story-4.jpg', hasPlus: false },
  { name: '沈知意', avatar: '/custom/netizens/story-5.jpg', hasPlus: false }
]

interface IMessageItem {
  id: string
  type: 'interact' | 'img' | 'default-user'
  avatar?: string
  title: string
  tag?: string
  preview: string
  time: string
  unread?: string
  hasStar?: boolean
  hasRing?: boolean
  isGroup?: boolean
  route?: string
}

const messageItems: IMessageItem[] = [
  {
    id: 'interact',
    type: 'interact',
    title: '互动消息',
    preview: '陈思琪 等 38 人近期访问过你的主页',
    time: '12:18',
    unread: '13',
    route: '/message/all'
  },
  {
    id: 'dm-linxia',
    type: 'img',
    avatar: '/custom/netizens/msg-1.jpg',
    title: '林夏',
    preview: '20分钟内在线',
    time: '16:12'
  },
  {
    id: 'dm-zhoumingyuan',
    type: 'img',
    avatar: '/custom/netizens/msg-3.jpg',
    title: '周明远',
    preview: '我们已互相关注，可以开始聊天了',
    time: '15:40',
    unread: '1'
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
    unread: '8'
  },
  {
    id: 'dm-cheng',
    type: 'img',
    avatar: '/custom/netizens/dm-1.jpg',
    title: '橙',
    preview: '刚刷到你那条视频了哈哈',
    time: '13:45'
  },
  {
    id: 'dm-hangzhou-car',
    type: 'img',
    avatar: '/custom/netizens/dm-6.jpg',
    title: '杭城周末拼车（江浙沪）',
    preview: '昨天在线',
    time: '12/16'
  },
  {
    id: 'dm-kai',
    type: 'img',
    avatar: '/custom/netizens/msg-4.jpg',
    title: 'Kai',
    preview: '这个配色挺耐看的',
    time: '12/15'
  },
  {
    id: 'dm-qingning',
    type: 'img',
    hasRing: true,
    avatar: '/custom/netizens/dm-2.jpg',
    title: '青柠微风',
    preview: '直接私信问他就好了',
    time: '12/15'
  },
  {
    id: 'dm-user6842',
    type: 'default-user',
    title: '用户6842910537218',
    preview: '[图片]',
    time: '12/14'
  },
  {
    id: 'dm-xiaohe',
    type: 'img',
    avatar: '/custom/netizens/dm-3.jpg',
    title: '小禾·',
    preview: '已读 · 杭州这边周末人挺多的',
    time: '12/14'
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
    unread: '5'
  },
  {
    id: 'dm-shunsui',
    type: 'img',
    avatar: '/custom/netizens/msg-6.jpg',
    title: '顺遂安康，福气满满',
    preview: '今天在线',
    time: '12/12'
  },
  {
    id: 'dm-qiyue',
    type: 'img',
    hasRing: true,
    avatar: '/custom/netizens/dm-4.jpg',
    title: '七月',
    preview: '可以看我主页简介，留了联系方式',
    time: '12/10'
  },
  {
    id: 'dm-yunan',
    type: 'img',
    avatar: '/custom/netizens/dm-5.jpg',
    title: '屿南',
    preview: '昨天在线',
    time: '12/08'
  }
]

const joinedGroupItems = computed(() => messageItems.filter((v) => v.isGroup))

const data = reactive({
  searching: false,
  searchKey: '',
  createChatSearchKey: '',
  showJoinedChat: false,
  createChatDialog: false,
  isShowRightText: false,
  searchFriends: [],
  moreChat: []
})

onMounted(() => {
  data.moreChat = cloneDeep(store.friends.all.slice(0, 3))
})

const selectFriends = computed(() => {
  return store.friends.all.filter((v) => v.select).length
})

const searchFriendsAll = computed(() => {
  return store.friends.all.filter((v) => {
    return v.name.search(data.searchKey) !== -1 || v.account.search(data.searchKey) !== -1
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

function handleClick(item) {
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

      .header-left,
      .header-right {
        display: flex;
        align-items: center;
        gap: 18rem;
        z-index: 1;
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

        &:active {
          background: #f5f5f7;
        }

        .avatar-wrap {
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

            .red-tag {
              color: #fe2c55;
              margin-right: 2rem;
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
          }
        }
      }
    }

    .create-chat-wrapper {
      min-height: 70vh;
      padding-bottom: 60rem;
      margin-top: 6rem;
      color: white;

      .joined-chat {
        border-bottom: 1px solid var(--line-color);
        height: 50rem;
        padding: 0 20rem;
        display: flex;
        align-items: center;

        .left {
          width: 22rem;
          height: 22rem;
          margin-left: 10rem;
          margin-right: 20rem;
        }

        .right {
          font-size: 14rem;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
      }

      .friend-list {
        padding: 0 20rem;

        .index {
          height: 44rem;
          line-height: 44rem;
          font-size: 14rem;
        }

        .friend-item {
          margin-bottom: 18rem;
          display: flex;
          align-items: center;

          .left {
            width: 44rem;
            height: 44rem;
            border-radius: 50%;
            margin-right: 10rem;
            object-fit: cover;
          }

          .right {
            font-size: 14rem;
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
        }
      }

      .btn-wrapper {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: var(--main-bg);
        display: flex;
        align-items: center;
        justify-content: center;
        padding-bottom: 20rem;

        .btn {
          width: calc(100% - 40rem);
          height: 40rem;
          display: flex;
          align-items: center;
          font-size: 14rem;
          justify-content: center;
          border-radius: 10rem;
          background: var(--primary-btn-color);
        }
      }

      .search-result {
        padding: 0 20rem;

        .search-result-item {
          margin-bottom: 18rem;
          display: flex;
          align-items: center;

          .left {
            width: 44rem;
            height: 44rem;
            border-radius: 50%;
            margin-right: 10rem;
            object-fit: cover;
          }

          .right {
            font-size: 14rem;
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;

            .info {
              display: flex;
              flex-direction: column;

              .name {
                font-size: 14rem;
              }

              .account {
                font-size: 13rem;
                color: var(--second-text-color);
              }
            }
          }
        }
      }

      .no-result {
        height: 50vh;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;

        .notice-h1 {
          font-size: 16rem;
        }

        .notice-h2 {
          margin-top: 10rem;
          font-size: 14rem;
          color: var(--second-text-color);
        }
      }
    }

    .joined-chat-wrapper {
      min-height: 70vh;
      color: white;

      .nav {
        font-size: 17rem;
        padding: 20rem;
        display: flex;
        justify-content: space-between;
      }

      .chat-list {
        padding: 0 20rem;

        .chat-item {
          margin-bottom: 20rem;
          display: flex;
          align-items: center;

          .left {
            width: 48rem;
            height: 48rem;
            border-radius: 50%;
            margin-right: 10rem;
            object-fit: cover;
          }

          .right {
            font-size: 14rem;
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;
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

    .sub-title {
      margin-top: var(--page-padding);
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

    .goto-search-page {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: var(--page-padding);
      margin-top: var(--page-padding);
      border-top: 1px solid #f0f0f2;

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
</style>
