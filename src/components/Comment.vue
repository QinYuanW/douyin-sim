<template>
  <from-bottom-dialog
    :page-id="pageId"
    :modelValue="modelValue"
    @update:modelValue="(e) => $emit('update:modelValue', e)"
    @cancel="cancel"
    :show-heng-gang="false"
    maskMode="light"
    :height="dialogHeight"
    tag="comment"
    mode="white"
  >
    <template v-slot:header>
      <div class="comment-header">
        <div class="comment-top-bar">
          <div class="search-hint" @click="goSearch">
            <span class="hint-label">大家都在搜：</span>
            <span class="hint-word">{{ hotSearchWord }}</span>
            <svg class="search-hint-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="4.6" stroke="currentColor" stroke-width="1.5" />
              <path
                d="M10.5 10.5L13.5 13.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </div>
          <div class="header-actions">
            <button
              type="button"
              class="circle-action-btn"
              :aria-label="isExpanded ? '还原评论区高度' : '展开评论区'"
              @click.stop="isExpanded = !isExpanded"
            >
              <svg v-if="!isExpanded" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M6 10.8V13.6C6 14.1 6.4 14.5 6.9 14.5H9.7"
                  stroke="currentColor"
                  stroke-width="1.65"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10.3 5.5H13.1C13.6 5.5 14 5.9 14 6.4V9.2"
                  stroke="currentColor"
                  stroke-width="1.65"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle cx="6.2" cy="6.2" r="0.95" fill="currentColor" />
                <circle cx="13.8" cy="13.8" r="0.95" fill="currentColor" />
              </svg>
              <svg v-else viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M5.5 14.5L9.2 10.8M9.2 10.8H6.4M9.2 10.8V13.6"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M14.5 5.5L10.8 9.2M10.8 9.2H13.6M10.8 9.2V6.4"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              class="circle-action-btn"
              aria-label="关闭评论区"
              @click.stop="cancel"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M6.2 6.2L13.8 13.8M13.8 6.2L6.2 13.8"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div class="comment-tabs">
          <div
            class="tab-item"
            :class="{ active: activeTab === 'comments' }"
            @click="activeTab = 'comments'"
          >
            <span>评论 {{ displayCommentCount }}</span>
            <span v-if="activeTab === 'comments'" class="tab-bar"></span>
          </div>
          <div
            class="tab-item"
            :class="{ active: activeTab === 'ai' }"
            @click="activeTab = 'ai'"
          >
            <span>AI 解析</span>
            <span v-if="activeTab === 'ai'" class="tab-bar"></span>
          </div>
        </div>
      </div>
    </template>

    <div class="comment-body">
      <template v-if="activeTab === 'comments'">
        <div class="wrapper" v-if="comments.length">
          <div class="items">
            <div class="item" :key="item.comment_id || i" v-for="(item, i) in comments">
              <div class="main">
                <div class="content">
                  <img :src="_checkImgUrl(item.avatar)" alt="" class="head-image" />
                  <div class="comment-container">
                    <div class="name">
                      <span>{{ item.nickname }}</span>
                      <span v-if="item.isAuthor" class="author-badge">作者</span>
                    </div>
                    <div class="detail" :class="{ folded: item.user_buried }">
                      {{ item.user_buried ? '该评论已折叠' : item.content }}
                    </div>
                    <div class="time-wrapper">
                      <div class="left">
                        <span class="time">
                          {{ formatCommentTime(item)
                          }}{{ item.ip_location ? ` · ${item.ip_location}` : '' }}
                        </span>
                        <span class="reply-text" @click.stop="startReply(item)">回复</span>
                      </div>
                      <div class="right-actions">
                        <div
                          class="act-btn love"
                          :class="{ loved: Boolean(item.user_digged) }"
                          @click.stop="loved(item)"
                        >
                          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                            <path
                              d="M10 16.4C10 16.4 3.4 12.1 3.4 7.3C3.4 5.1 5.1 3.5 7.1 3.5C8.4 3.5 9.4 4.2 10 5.1C10.6 4.2 11.6 3.5 12.9 3.5C14.9 3.5 16.6 5.1 16.6 7.3C16.6 12.1 10 16.4 10 16.4Z"
                              :fill="item.user_digged ? 'currentColor' : 'none'"
                              stroke="currentColor"
                              stroke-width="1.45"
                              stroke-linejoin="round"
                            />
                          </svg>
                          <span v-if="Number(item.digg_count) > 0">
                            {{ _formatNumber(Number(item.digg_count)) }}
                          </span>
                        </div>
                        <div
                          class="act-btn dislike"
                          :class="{ active: Boolean(item.user_buried) }"
                          aria-label="踩或折叠评论"
                          @click.stop="toggleBuried(item)"
                        >
                          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                            <path
                              d="M10 16.3C10 16.3 3.5 12.1 3.5 7.3C3.5 5.2 5.1 3.6 7.1 3.6C8.4 3.6 9.4 4.3 10 5.2C10.6 4.3 11.6 3.6 12.9 3.6C14.9 3.6 16.5 5.2 16.5 7.3C16.5 12.1 10 16.3 10 16.3Z"
                              stroke="currentColor"
                              stroke-width="1.45"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M10.2 5.4L8.8 9L11.2 11.3L9.7 15.1"
                              stroke="currentColor"
                              stroke-width="1.35"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                class="replies"
                v-if="
                  Number(item.sub_comment_count) > 0 || (item.children && item.children.length > 0)
                "
              >
                <div v-if="item.authorReplied" class="author-replied-tag">作者回复过</div>

                <template v-if="item.showChildren && item.children?.length">
                  <div
                    class="reply"
                    :key="child.comment_id || ci"
                    v-for="(child, ci) in item.children"
                  >
                    <div class="content">
                      <img :src="_checkImgUrl(child.avatar)" alt="" class="head-image" />
                      <div class="comment-container">
                        <div class="name">
                          <span>{{ child.nickname }}</span>
                          <span v-if="child.isAuthor" class="author-badge">作者</span>
                          <template v-if="child.replay">
                            <span class="reply-arrow"></span>
                            <span>{{ child.replay }}</span>
                          </template>
                        </div>
                        <div class="detail" :class="{ folded: child.user_buried }">
                          {{ child.user_buried ? '该评论已折叠' : child.content }}
                        </div>
                        <div class="time-wrapper">
                          <div class="left">
                            <span class="time">
                              {{ formatCommentTime(child)
                              }}{{ child.ip_location ? ` · ${child.ip_location}` : '' }}
                            </span>
                            <span class="reply-text" @click.stop="startReply(item, child)">
                              回复
                            </span>
                          </div>
                          <div class="right-actions">
                            <div
                              class="act-btn love"
                              :class="{ loved: Boolean(child.user_digged) }"
                              @click.stop="loved(child)"
                            >
                              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                <path
                                  d="M10 16.4C10 16.4 3.4 12.1 3.4 7.3C3.4 5.1 5.1 3.5 7.1 3.5C8.4 3.5 9.4 4.2 10 5.1C10.6 4.2 11.6 3.5 12.9 3.5C14.9 3.5 16.6 5.1 16.6 7.3C16.6 12.1 10 16.4 10 16.4Z"
                                  :fill="child.user_digged ? 'currentColor' : 'none'"
                                  stroke="currentColor"
                                  stroke-width="1.45"
                                  stroke-linejoin="round"
                                />
                              </svg>
                              <span v-if="Number(child.digg_count) > 0">
                                {{ _formatNumber(Number(child.digg_count)) }}
                              </span>
                            </div>
                            <div
                              class="act-btn dislike"
                              :class="{ active: Boolean(child.user_buried) }"
                              aria-label="踩或折叠回复"
                              @click.stop="toggleBuried(child)"
                            >
                              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                <path
                                  d="M10 16.3C10 16.3 3.5 12.1 3.5 7.3C3.5 5.2 5.1 3.6 7.1 3.6C8.4 3.6 9.4 4.3 10 5.2C10.6 4.3 11.6 3.6 12.9 3.6C14.9 3.6 16.5 5.2 16.5 7.3C16.5 12.1 10 16.3 10 16.3Z"
                                  stroke="currentColor"
                                  stroke-width="1.45"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M10.2 5.4L8.8 9L11.2 11.3L9.7 15.1"
                                  stroke="currentColor"
                                  stroke-width="1.35"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </template>

                <Loading
                  v-if="loadChildren && loadChildrenItemCId === item.comment_id"
                  :type="'small'"
                  :is-full-screen="false"
                />
                <div
                  v-else-if="Number(item.sub_comment_count) > 0"
                  class="more"
                  @click.stop="handShowChildren(item)"
                >
                  <div class="gang"></div>
                  <span>{{ getMoreReplyLabel(item) }}</span>
                  <svg
                    class="more-arrow"
                    :class="{ up: isAllExpanded(item) }"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.5 4.5L6 8L9.5 4.5"
                      stroke="currentColor"
                      stroke-width="1.45"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <no-more />
        </div>
        <div v-else class="loading-box">
          <Loading :is-full-screen="false" />
        </div>
      </template>

      <div v-else class="ai-panel">
        <div class="ai-card">
          <div class="ai-card-title">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 2.5L11.7 7.3L16.5 9L11.7 10.7L10 15.5L8.3 10.7L3.5 9L8.3 7.3L10 2.5Z"
                fill="#2B508E"
              />
              <circle cx="15.5" cy="15.2" r="1.4" fill="#FE2C55" />
            </svg>
            <span>AI 评论总结</span>
          </div>
          <p class="ai-summary">{{ aiSummaryText }}</p>
          <div class="ai-points">
            <div class="ai-point" v-for="(pt, idx) in aiKeyPoints" :key="idx">
              <span class="dot"></span>
              <span>{{ pt }}</span>
            </div>
          </div>
        </div>

        <div class="ai-prompts">
          <div class="ai-prompts-title">大家还想问</div>
          <div class="prompt-pills">
            <button
              v-for="(q, idx) in aiQuestions"
              :key="idx"
              type="button"
              class="prompt-pill"
              @click="applyAiPrompt(q)"
            >
              <span>{{ q }}</span>
              <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M4.5 2.5L8 6L4.5 9.5"
                  stroke="currentColor"
                  stroke-width="1.3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog title="私信给" ok-text="发送" v-model:visible="showPrivateChat">
        <Search mode="light" v-model="test" :isShowSearchIcon="false" />
      </ConfirmDialog>
    </div>

    <template v-slot:footer>
      <div class="input-toolbar-wrap">
        <transition name="fade">
          <div class="call-friend" v-if="isCall">
            <div class="friend" :key="i" v-for="(item, i) in friends.all" @click="toggleCall(item)">
              <img
                :style="item.select ? 'opacity: .5;' : ''"
                class="avatar"
                :src="_checkImgUrl(item.avatar)"
                alt=""
              />
              <span>{{ item.name }}</span>
              <img
                v-if="item.select"
                class="checked"
                src="../assets/img/icon/components/check/check-red-share.png"
              />
            </div>
          </div>
        </transition>

        <div class="input-toolbar">
          <div class="input-pill">
            <input
              ref="commentInputRef"
              v-model="comment"
              type="text"
              class="comment-input"
              :placeholder="inputPlaceholder"
              @keyup.enter="send"
            />
            <div class="pill-icons">
              <button
                type="button"
                class="pill-icon-btn"
                aria-label="添加图片"
                @click.stop="_no"
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect
                    x="3.5"
                    y="4.5"
                    width="17"
                    height="15"
                    rx="2.6"
                    stroke="currentColor"
                    stroke-width="1.7"
                  />
                  <circle cx="8.6" cy="9.4" r="1.3" fill="currentColor" />
                  <path
                    d="M4.2 16.6L9.1 12.1L12.6 15.2L15.8 12L20 16.3"
                    stroke="currentColor"
                    stroke-width="1.65"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                class="pill-icon-btn"
                :class="{ active: isCall }"
                aria-label="艾特好友"
                @click.stop="isCall = !isCall"
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="3.4" stroke="currentColor" stroke-width="1.7" />
                  <path
                    d="M15.4 8.6V12.7C15.4 14.1 16.4 15 17.6 15C19.2 15 20.2 13.5 20.2 11.5C20.2 7.1 16.7 3.9 12 3.9C7.3 3.9 3.8 7.4 3.8 12C3.8 16.6 7.3 20.1 12.2 20.1C14.2 20.1 15.9 19.5 17.3 18.4"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                class="pill-icon-btn"
                aria-label="选择表情"
                @click.stop="appendQuickEmoji"
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="8.4" stroke="currentColor" stroke-width="1.7" />
                  <circle cx="9.2" cy="10.2" r="1.05" fill="currentColor" />
                  <circle cx="14.8" cy="10.2" r="1.05" fill="currentColor" />
                  <path
                    d="M8.8 14.2C9.6 15.4 10.7 16 12 16C13.3 16 14.4 15.4 15.2 14.2"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          <button
            v-if="comment.trim()"
            type="button"
            class="send-btn"
            aria-label="发送评论"
            @click.stop="send"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 15V5M10 5L5.8 9.2M10 5L14.2 9.2"
                stroke="currentColor"
                stroke-width="2.1"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </template>
  </from-bottom-dialog>
</template>

<script lang="ts">
import ConfirmDialog from './dialog/ConfirmDialog.vue'
import { mapState } from 'pinia'
import FromBottomDialog from './dialog/FromBottomDialog.vue'
import Loading from './Loading.vue'
import Search from './Search.vue'
import { _checkImgUrl, _formatNumber, _no, _sleep, _time } from '@/utils'
import { useBaseStore } from '@/store/pinia'
import { videoComments } from '@/api/videos'

const EXTRA_REPLIES_POOL = [
  {
    nickname: 'Siu-7（薄肌版）',
    isAuthor: true,
    avatar: '/custom/avatar-siu7.jpg',
    content: '模板脚本和沙盒配置我都打包放主页简介群里了，直接本地运行就行',
    time_label: '昨天14:12',
    ip_location: '广东',
    digg_count: 186
  },
  {
    nickname: '北巷旧猫',
    avatar: '/custom/netizens/msg-5.jpg',
    content: '亲测跑通了，表单字段校验也是自动补全的',
    time_label: '昨天16:05',
    ip_location: '山东',
    digg_count: 19
  },
  {
    nickname: '今天喝美式',
    avatar: '/custom/netizens/dm-5.jpg',
    content: '对小团队真的友好，省了一半重复联调时间',
    time_label: '3小时前',
    ip_location: '湖北',
    digg_count: 11
  }
]

export default {
  name: 'Comment',
  components: {
    ConfirmDialog,
    FromBottomDialog,
    Loading,
    Search
  },
  props: {
    modelValue: {
      type: Boolean,
      default() {
        return false
      }
    },
    videoId: {
      type: String,
      default: null
    },
    videoItem: {
      type: Object,
      default: () => null
    },
    pageId: {
      type: String,
      default: 'home-index'
    },
    height: {
      type: String,
      default: 'calc(var(--vh, 1vh) * 65)'
    }
  },
  computed: {
    ...mapState(useBaseStore, ['friends']),
    dialogHeight(): string {
      return this.isExpanded ? 'calc(var(--vh, 1vh) * 90)' : this.height
    },
    displayCommentCount(): number | string {
      const baseCount = Number(this.videoItem?.statistics?.comment_count || 0)
      if (baseCount > 0) {
        return _formatNumber(baseCount + this.localCommentDelta)
      }
      return _formatNumber(this.comments.length)
    },
    hotSearchWord(): string {
      if (this.videoId === '7460000000000000001' || !this.videoId) {
        return 'AI自动开发ERP'
      }
      const desc = String(this.videoItem?.desc || '')
      const hashMatch = desc.match(/#([^\s#]+)/)
      if (hashMatch?.[1]) return hashMatch[1]
      return '热门视频同款'
    },
    inputPlaceholder(): string {
      if (this.replyTarget) {
        return `回复 @${this.replyTarget.replyToName}：`
      }
      return '有什么想法，展开说说'
    },
    aiSummaryText(): string {
      if (this.videoId === '7460000000000000001' || !this.videoId) {
        return '评论区主要围绕「AI Agent 自动搭建 ERP」的实际开发效率、本地沙盒环境配置及业务模板复用展开讨论，多数开发者关注脚本获取方式。'
      }
      return '评论区围绕视频内容细节、同款分享以及拍摄过程展开热议，整体互动氛围积极。'
    },
    aiKeyPoints(): string[] {
      if (this.videoId === '7460000000000000001' || !this.videoId) {
        return [
          '效率对比：网友认可自动开发与浏览器联调验收替代了传统手工 CRUD 与反复返工；',
          '上手门槛：作者在回复中说明可直接使用本地 Deno + Vite 环境快速跑通流程；',
          '功能延伸：多人关注订单报表导出、表单校验与按截图还原界面的能力。'
        ]
      }
      return [
        '高赞焦点：评论普遍称赞画面质感与整体创意节奏；',
        '同款询问：部分用户正在询问具体配置方案与实用体验。'
      ]
    },
    aiQuestions(): string[] {
      if (this.videoId === '7460000000000000001' || !this.videoId) {
        return ['这套 ERP 模板怎么部署', '支持哪些前端页面预览', '自动化验收脚本原理']
      }
      return ['视频同款在哪里找', '评论区高赞讨论什么']
    }
  },
  watch: {
    modelValue(newVal: boolean) {
      if (newVal) {
        this.activeTab = 'comments'
        this.isExpanded = false
        this.replyTarget = null
        this.isCall = false
        this.getData()
      } else {
        this.comments = []
        this.localCommentDelta = 0
        this.replyTarget = null
        this.isExpanded = false
      }
    }
  },
  data() {
    return {
      comment: '',
      test: '',
      comments: [] as any[],
      localCommentDelta: 0,
      activeTab: 'comments' as 'comments' | 'ai',
      isExpanded: false,
      replyTarget: null as { parent: any; replyToName: string } | null,
      showPrivateChat: false,
      isCall: false,
      loadChildren: false,
      loadChildrenItemCId: -1 as string | number
    }
  },
  methods: {
    _no,
    _time,
    _formatNumber,
    _checkImgUrl,
    formatCommentTime(item: any): string {
      if (item.time_label) return item.time_label
      return _time(item.create_time)
    },
    getRemainingReplies(item: any): number {
      const total = Number(item.sub_comment_count || 0)
      const shown = item.showChildren ? item.children?.length || 0 : 0
      return Math.max(0, total - shown)
    },
    isAllExpanded(item: any): boolean {
      if (!item.showChildren) return false
      return Boolean(item.extraLoaded)
    },
    getMoreReplyLabel(item: any): string {
      if (this.isAllExpanded(item)) {
        return '收起回复'
      }
      const remain = this.getRemainingReplies(item)
      return remain > 0 ? `展开${remain}条回复` : '展开更多回复'
    },
    goSearch() {
      this.cancel()
      this.$router.push('/home/search')
    },
    resetSelectStatus() {
      this.friends.all.forEach((item: any) => {
        item.select = false
      })
    },
    startReply(parent: any, child?: any) {
      this.replyTarget = {
        parent,
        replyToName: child ? child.nickname : parent.nickname
      }
      this.activeTab = 'comments'
      this.$nextTick(() => {
        ;(this.$refs.commentInputRef as HTMLInputElement | undefined)?.focus()
      })
    },
    async handShowChildren(item: any) {
      if (this.isAllExpanded(item)) {
        item.extraLoaded = false
        if (item.initialChildren) {
          item.children = [...item.initialChildren]
          item.showChildren = item.children.length > 0
        } else {
          item.children = []
          item.showChildren = false
        }
        return
      }

      this.loadChildrenItemCId = item.comment_id
      this.loadChildren = true
      await _sleep(250)
      this.loadChildren = false

      if (!item.initialChildren) {
        item.initialChildren = item.showChildren && item.children?.length ? [...item.children] : []
      }
      const baseChildren = [...item.initialChildren]
      const extra = EXTRA_REPLIES_POOL.map((r, idx) => ({
        ...r,
        comment_id: `${item.comment_id}_extra_${idx}`
      }))
      item.children = baseChildren.concat(extra)
      item.showChildren = true
      item.extraLoaded = true
    },
    appendQuickEmoji() {
      this.comment += '[赞]'
      this.$nextTick(() => {
        ;(this.$refs.commentInputRef as HTMLInputElement | undefined)?.focus()
      })
    },
    applyAiPrompt(q: string) {
      this.activeTab = 'comments'
      this.comment = q
      this.$nextTick(() => {
        ;(this.$refs.commentInputRef as HTMLInputElement | undefined)?.focus()
      })
    },
    send() {
      const content = this.comment.trim()
      if (!content) return
      const baseStore = useBaseStore()
      const newEntry: any = {
        comment_id: String(Date.now()),
        ip_location: baseStore.userinfo.province || '广东',
        aweme_id: this.videoId,
        content,
        time_label: '刚刚',
        create_time: Date.now(),
        uid: String(baseStore.userinfo.uid || baseStore.userinfo.short_id),
        nickname: baseStore.userinfo.nickname,
        avatar: baseStore.userinfo.avatar_168x168?.url_list?.[0] || '/custom/avatar-me.jpg',
        digg_count: 0,
        user_digged: 0,
        user_buried: false,
        sub_comment_count: 0,
        showChildren: false,
        children: []
      }
      if (this.replyTarget) {
        const targetParent = this.replyTarget.parent
        if (this.replyTarget.replyToName !== targetParent.nickname) {
          newEntry.replay = this.replyTarget.replyToName
        }
        if (!Array.isArray(targetParent.children)) targetParent.children = []
        targetParent.children.push(newEntry)
        targetParent.showChildren = true
        targetParent.sub_comment_count = Number(targetParent.sub_comment_count || 0) + 1
        this.replyTarget = null
      } else {
        this.comments.unshift(newEntry)
      }
      this.localCommentDelta++
      this.comment = ''
      this.isCall = false
      this.activeTab = 'comments'
      this.resetSelectStatus()
    },
    async getData() {
      const res: any = await videoComments({ id: this.videoId })
      if (res.success && Array.isArray(res.data)) {
        res.data.forEach((v: any) => {
          v.digg_count = Number(v.digg_count || 0)
          v.user_digged = Number(v.user_digged || 0)
          v.user_buried = Boolean(v.user_buried)
          v.showChildren = Boolean(v.showChildren && v.children?.length)
          if (v.showChildren && v.children?.length) {
            v.initialChildren = [...v.children]
          }
        })
        this.comments = res.data
      }
    },
    cancel() {
      this.$emit('update:modelValue', false)
      this.$emit('close')
    },
    toggleCall(item: any) {
      item.select = !item.select
      const name = item.name
      if (this.comment.includes('@' + name)) {
        this.comment = this.comment.replace(`@${name} `, '')
      } else {
        this.comment += `@${name} `
      }
    },
    loved(row: any) {
      const isLiked = Boolean(row.user_digged)
      if (isLiked) {
        row.digg_count = Math.max(0, Number(row.digg_count || 0) - 1)
        row.user_digged = 0
      } else {
        row.digg_count = Number(row.digg_count || 0) + 1
        row.user_digged = 1
      }
    },
    toggleBuried(row: any) {
      row.user_buried = !row.user_buried
    }
  }
}
</script>

<style lang="less" scoped>
@import '../assets/less/index';

.comment-header {
  background: #ffffff;
  border-radius: 14rem 14rem 0 0;
  flex-shrink: 0;

  .comment-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12rem 14rem 6rem;
    gap: 8rem;

    .search-hint {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      font-size: 13.5rem;
      line-height: 20rem;
      cursor: pointer;

      .hint-label {
        color: #757780;
        white-space: nowrap;
      }

      .hint-word {
        color: #2b508e;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .search-hint-icon {
        width: 11.5rem;
        height: 11.5rem;
        color: #2b508e;
        margin-left: 2rem;
        align-self: flex-start;
        margin-top: 2.5rem;
        flex-shrink: 0;
      }
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 10rem;
      flex-shrink: 0;

      .circle-action-btn {
        width: 26rem;
        height: 26rem;
        border-radius: 50%;
        border: none;
        padding: 0;
        background: #f2f2f4;
        color: #22232b;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;

        svg {
          width: 15.5rem;
          height: 15.5rem;
        }
      }
    }
  }

  .comment-tabs {
    display: flex;
    align-items: center;
    gap: 24rem;
    padding: 4rem 14rem 0;
    border-bottom: 1px solid #f1f1f3;

    .tab-item {
      position: relative;
      padding: 6rem 0 9rem;
      font-size: 14.5rem;
      color: #8a8b93;
      font-weight: 400;
      line-height: 20rem;
      cursor: pointer;
      font-variant-numeric: tabular-nums;

      &.active {
        color: #161823;
        font-weight: 600;
      }

      .tab-bar {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2.2rem;
        border-radius: 2rem;
        background: #161823;
      }
    }
  }
}

.comment-body {
  color: #161823;
  width: 100%;
  background: #ffffff;
  min-height: 100%;

  .loading-box {
    position: relative;
    min-height: 200rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .wrapper {
    width: 100%;
    padding: 10rem 0 14rem;
  }

  .items {
    width: 100%;

    .item {
      width: 100%;
      margin-bottom: 14rem;

      .main {
        width: 100%;
        padding: 4rem 14rem;
        box-sizing: border-box;
        display: flex;

        &:active {
          background: #f7f7f9;
        }

        .head-image {
          width: 34rem;
          height: 34rem;
          border-radius: 50%;
          object-fit: cover;
          margin-right: 10rem;
          flex-shrink: 0;
          display: block;
        }
      }

      .replies {
        padding: 2rem 14rem 0 58rem;
        box-sizing: border-box;

        .author-replied-tag {
          display: inline-flex;
          align-items: center;
          padding: 1.5rem 6rem;
          border-radius: 3rem;
          background: #f3f3f5;
          color: #757780;
          font-size: 11rem;
          line-height: 15rem;
          margin-bottom: 6rem;
        }

        .reply {
          padding: 4rem 0;
          display: flex;

          &:active {
            background: #f7f7f9;
          }

          .head-image {
            width: 20rem;
            height: 20rem;
            border-radius: 50%;
            object-fit: cover;
            margin-right: 8rem;
            flex-shrink: 0;
            display: block;
          }
        }

        .more {
          font-size: 12.5rem;
          margin-top: 5rem;
          display: inline-flex;
          align-items: center;
          color: #757780;
          cursor: pointer;

          .gang {
            background: #dcdde2;
            width: 18rem;
            height: 1px;
            margin-right: 8rem;
          }

          span {
            margin-right: 3rem;
            font-variant-numeric: tabular-nums;
          }

          .more-arrow {
            width: 12rem;
            height: 12rem;
            transition: transform 0.2s ease;

            &.up {
              transform: rotate(180deg);
            }
          }
        }
      }

      .content {
        width: 100%;
        display: flex;
        align-items: flex-start;

        .comment-container {
          flex: 1;
          min-width: 0;

          .name {
            color: #8a8b93;
            font-size: 12.5rem;
            line-height: 17rem;
            margin-bottom: 3rem;
            display: flex;
            align-items: center;
            gap: 5rem;

            .author-badge {
              background: #fe2c55;
              color: #ffffff;
              font-size: 10rem;
              line-height: 14rem;
              padding: 0 4rem;
              border-radius: 3rem;
              font-weight: 500;
            }

            .reply-arrow {
              display: inline-block;
              width: 0;
              height: 0;
              border: 4rem solid transparent;
              border-left: 5rem solid #999ba3;
              margin: 0 1rem;
            }
          }

          .detail {
            font-size: 14.5rem;
            line-height: 1.48;
            color: #161823;
            margin-bottom: 5rem;
            word-break: break-word;

            &.folded {
              color: #999ba3;
            }
          }

          .time-wrapper {
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 12rem;
            line-height: 17rem;

            .left {
              display: flex;
              align-items: center;
              gap: 10rem;
              min-width: 0;

              .time {
                color: #999ba3;
                white-space: nowrap;
              }

              .reply-text {
                color: #6e7078;
                font-weight: 500;
                cursor: pointer;
                white-space: nowrap;
              }
            }

            .right-actions {
              display: flex;
              align-items: center;
              gap: 14rem;
              flex-shrink: 0;

              .act-btn {
                display: inline-flex;
                align-items: center;
                gap: 3rem;
                color: #757780;
                cursor: pointer;
                font-variant-numeric: tabular-nums;

                svg {
                  width: 15.5rem;
                  height: 15.5rem;
                  display: block;
                }

                span {
                  font-size: 12.5rem;
                  line-height: 16rem;
                }

                &.loved {
                  color: #fe2c55;
                }

                &.dislike.active {
                  color: #2b508e;
                }
              }
            }
          }
        }
      }
    }
  }

  .ai-panel {
    padding: 14rem;

    .ai-card {
      background: #f7f8fa;
      border-radius: 10rem;
      padding: 14rem;

      .ai-card-title {
        display: flex;
        align-items: center;
        gap: 6rem;
        font-size: 14.5rem;
        font-weight: 600;
        color: #161823;
        margin-bottom: 8rem;

        svg {
          width: 18rem;
          height: 18rem;
        }
      }

      .ai-summary {
        margin: 0 0 10rem;
        font-size: 13.5rem;
        line-height: 1.55;
        color: #3a3c45;
      }

      .ai-points {
        display: flex;
        flex-direction: column;
        gap: 7rem;

        .ai-point {
          display: flex;
          align-items: flex-start;
          gap: 7rem;
          font-size: 13rem;
          line-height: 1.5;
          color: #555863;

          .dot {
            width: 5rem;
            height: 5rem;
            border-radius: 50%;
            background: #2b508e;
            margin-top: 7rem;
            flex-shrink: 0;
          }
        }
      }
    }

    .ai-prompts {
      margin-top: 14rem;

      .ai-prompts-title {
        font-size: 12.5rem;
        color: #8a8b93;
        margin-bottom: 8rem;
      }

      .prompt-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8rem;

        .prompt-pill {
          display: inline-flex;
          align-items: center;
          gap: 4rem;
          padding: 6rem 10rem;
          border-radius: 16rem;
          border: 1px solid #ececef;
          background: #ffffff;
          color: #2b508e;
          font-size: 12.5rem;
          cursor: pointer;

          svg {
            width: 11rem;
            height: 11rem;
          }
        }
      }
    }
  }
}

.input-toolbar-wrap {
  background: #ffffff;
  border-top: 1px solid #f1f1f3;
  flex-shrink: 0;
  width: 100%;

  @space-width: 14rem;
  @icon-width: 44rem;

  .call-friend {
    padding: 12rem @space-width 4rem 0;
    overflow-x: auto;
    display: flex;
    border-bottom: 1px solid #f4f4f6;

    .friend {
      width: @icon-width;
      position: relative;
      margin-left: @space-width;
      margin-bottom: 8rem;
      font-size: 11rem;
      color: #555863;
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-shrink: 0;
      cursor: pointer;

      .avatar {
        width: @icon-width;
        height: @icon-width;
        border-radius: 50%;
        object-fit: cover;
      }

      span {
        margin-top: 4rem;
        text-align: center;
        width: @icon-width;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .checked {
        position: absolute;
        top: 28rem;
        right: -2rem;
        width: 16rem;
        height: 16rem;
        border-radius: 50%;
      }
    }
  }

  .input-toolbar {
    display: flex;
    align-items: center;
    gap: 8rem;
    padding: 8rem 12rem 10rem;
    box-sizing: border-box;

    .input-pill {
      flex: 1;
      min-width: 0;
      height: 38rem;
      background: #f3f3f5;
      border-radius: 20rem;
      padding: 0 12rem 0 14rem;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 8rem;

      .comment-input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        background: transparent;
        font-size: 14rem;
        color: #161823;
        line-height: 20rem;

        &::placeholder {
          color: #8a8b93;
        }
      }

      .pill-icons {
        display: flex;
        align-items: center;
        gap: 12rem;
        flex-shrink: 0;

        .pill-icon-btn {
          border: none;
          background: transparent;
          padding: 0;
          width: 22rem;
          height: 22rem;
          color: #2f3035;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;

          &.active {
            color: #fe2c55;
          }

          svg {
            width: 20rem;
            height: 20rem;
          }
        }
      }
    }

    .send-btn {
      width: 34rem;
      height: 34rem;
      border-radius: 50%;
      border: none;
      padding: 0;
      background: #fe2c55;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      cursor: pointer;

      svg {
        width: 17rem;
        height: 17rem;
      }
    }
  }
}
</style>
