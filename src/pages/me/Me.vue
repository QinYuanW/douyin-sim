<template>
  <div class="Me">
    <SlideRowList name="baseSlide" style="width: 100%" v-model:active-index="baseActiveIndex">
      <SlideItem>
        <div class="float" :class="{ fixed: floatFixed }">
          <div
            class="pill-btn left-pill"
            :style="floatFixed ? 'opacity: 0; pointer-events: none;' : ''"
            @click="$nav('/people/find-acquaintance')"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="9.5" cy="8.5" r="3.5" stroke="currentColor" stroke-width="1.8" />
              <path
                d="M3.5 18.8C4.3 15.6 6.6 14 9.5 14C12.4 14 14.7 15.6 15.5 18.8"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              />
              <path
                d="M18.5 8.5V13.5M16 11H21"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
              />
            </svg>
            <span>添加好友</span>
          </div>

          <transition name="fade">
            <div class="center-title" v-if="floatShowName">{{ userinfo.nickname }}</div>
          </transition>

          <div class="right-actions">
            <div
              class="pill-btn"
              :style="floatFixed ? 'opacity: 0; pointer-events: none;' : ''"
              @click="$nav('/message/visitors')"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="9" cy="8.5" r="2.8" stroke="currentColor" stroke-width="1.7" />
                <path
                  d="M4.2 17.5C4.8 15 6.6 13.7 9 13.7C11.4 13.7 13.2 15 13.8 17.5"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                />
                <circle cx="15.8" cy="9.2" r="2.3" stroke="currentColor" stroke-width="1.7" />
                <path
                  d="M15.8 14C17.8 14.1 19.3 15.3 19.8 17.5"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                />
              </svg>
              <span>新访客 {{ userinfo.visitor_count ?? 3 }}</span>
            </div>

            <div class="circle-btn" @click="_no" aria-label="搜索">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="2" />
                <path
                  d="M16 16L20 20"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </svg>
            </div>

            <div class="circle-btn" @click.stop="baseActiveIndex = 1" aria-label="更多菜单">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4.5 7H19.5M4.5 12H19.5M4.5 17H19.5"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div class="me-scroll" ref="scrollEl" @scroll="onScroll">
          <header
            class="me-banner"
            :style="{
              backgroundImage: `url(${_checkImgUrl(userinfo.cover_url[0].url_list[0])})`
            }"
            @click="previewImg = _checkImgUrl(userinfo.cover_url[0].url_list[0])"
          >
            <div class="banner-scrim"></div>
            <div class="identity-row">
              <div
                class="avatar-box"
                @click.stop="previewImg = _checkImgUrl(userinfo.avatar_300x300.url_list[0])"
              >
                <img
                  :src="_checkImgUrl(userinfo.avatar_168x168.url_list[0])"
                  alt=""
                  class="avatar-img"
                />
                <span class="avatar-plus" @click.stop="$nav('/publish')">
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M8 3.5V12.5M3.5 8H12.5"
                      stroke="white"
                      stroke-width="2.2"
                      stroke-linecap="round"
                    />
                  </svg>
                </span>
              </div>

              <div class="identity-info">
                <div class="name-line">
                  <span class="nickname">{{ userinfo.nickname }}</span>
                  <span class="profile-badge" v-if="userinfo.profile_badge">
                    {{ userinfo.profile_badge }}
                  </span>
                </div>
                <div class="douyin-id-line" @click.stop="$nav('/me/my-card')">
                  <span>抖音号：{{ _getUserDouyinId({ author: userinfo }) }}</span>
                  <svg class="qr-svg" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <rect x="2" y="2" width="4.5" height="4.5" rx="0.6" stroke="currentColor" stroke-width="1.3" />
                    <rect x="9.5" y="2" width="4.5" height="4.5" rx="0.6" stroke="currentColor" stroke-width="1.3" />
                    <rect x="2" y="9.5" width="4.5" height="4.5" rx="0.6" stroke="currentColor" stroke-width="1.3" />
                    <path
                      d="M9.5 9.5H11.5V11.5H9.5zM12.5 9.5H14V11.5H12.5zM9.5 12.5H11.5V14H9.5zM12.5 12.5H14V14H12.5z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div class="duoshan-pill" @click.stop="_no">
                  <svg class="duoshan-svg" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M10 3.2C6.1 3.2 3.2 6.2 3.2 10.2C3.2 12.8 4.4 15.1 6.3 16.2C7.2 16.7 8.1 16 8.9 16C9.7 16 10.3 16.7 11.2 16.7C12.1 16.7 12.8 16 13.7 16.2C15.6 15.1 16.8 12.8 16.8 10.2C16.8 6.2 13.9 3.2 10 3.2Z"
                      fill="white"
                    />
                    <circle cx="8" cy="10" r="1.2" fill="#2A2C34" />
                    <circle cx="12" cy="10" r="1.2" fill="#2A2C34" />
                  </svg>
                  <span>{{ userinfo.duoshan_text || '创建多闪仔仔' }}</span>
                </div>
              </div>
            </div>
          </header>

          <div class="detail-card">
            <div class="stats-row">
              <div class="stats-group">
                <div class="stat-item" @click="isShowStarCount = true">
                  <span class="stat-num">{{ userinfo.total_favorited ?? 370 }}</span>
                  <span class="stat-label">获赞</span>
                </div>
                <div class="stat-item" @click="$nav('/people/follow-and-fans', { type: 0 })">
                  <span class="stat-num">{{ userinfo.mutual_count ?? 67 }}</span>
                  <span class="stat-label">互关</span>
                </div>
                <div class="stat-item" @click="$nav('/people/follow-and-fans', { type: 0 })">
                  <span class="stat-num">{{ userinfo.following_count ?? 115 }}</span>
                  <span class="stat-label">关注</span>
                </div>
                <div class="stat-item" @click="$nav('/people/follow-and-fans', { type: 1 })">
                  <span class="stat-num">{{ userinfo.follower_count ?? 172 }}</span>
                  <span class="stat-label">粉丝</span>
                </div>
              </div>

              <div class="edit-btn" @click="$nav('/me/edit-userinfo')">编辑主页</div>
            </div>

            <div class="signature-block" @click="$nav('/me/edit-userinfo-item', { type: 3 })">
              <div
                class="sig-line"
                v-for="(line, lIdx) in signatureLines"
                :key="lIdx"
              >
                <template v-if="line.startsWith('链接我：')">
                  <span>链接我：</span>
                  <svg class="wechat-inline-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M10 3.2C5.8 3.2 2.5 6 2.5 9.5C2.5 11.4 3.5 13.1 5.1 14.3L4.4 16.6L6.9 15.4C7.9 15.7 8.9 15.8 10 15.8C14.2 15.8 17.5 13 17.5 9.5C17.5 6 14.2 3.2 10 3.2Z"
                      stroke="#161823"
                      stroke-width="1.4"
                      stroke-linejoin="round"
                    />
                    <circle cx="7.1" cy="9.5" r="0.9" fill="#161823" />
                    <circle cx="10" cy="9.5" r="0.9" fill="#161823" />
                    <circle cx="12.9" cy="9.5" r="0.9" fill="#161823" />
                  </svg>
                  <span>{{ line.replace('链接我：', '') }}</span>
                </template>
                <template v-else>{{ line }}</template>
              </div>
            </div>

            <div class="tag-pills" @click="$nav('/me/edit-userinfo')">
              <span class="tag-pill" v-if="userinfo.province || userinfo.city">
                {{ userinfo.province }}<template v-if="userinfo.province && userinfo.city">·</template>{{ userinfo.city }}
              </span>
              <span class="tag-pill" v-if="userinfo.user_age !== -1">
                {{ userinfo.gender == 2 ? '女' : '男' }}·{{ userinfo.user_age }}岁
              </span>
            </div>

            <div class="quick-actions">
              <div class="qa-item" @click="$nav('/home/live')">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3.5" y="5" width="17" height="12.5" rx="2.5" stroke="#161823" stroke-width="1.65" />
                  <path d="M10.2 9.2L14.8 11.3L10.2 13.4V9.2Z" stroke="#161823" stroke-width="1.5" stroke-linejoin="round" />
                  <path d="M8.5 20H15.5" stroke="#161823" stroke-width="1.65" stroke-linecap="round" />
                </svg>
                <span>主播中心</span>
              </div>

              <div class="qa-item" @click="$nav('/shop')">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M3.5 5.5H6L8.2 15.2H17.8L19.8 8.2H7"
                    stroke="#161823"
                    stroke-width="1.65"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle cx="9.2" cy="18.6" r="1.3" fill="#161823" />
                  <circle cx="16.8" cy="18.6" r="1.3" fill="#161823" />
                </svg>
                <span>我的订单</span>
              </div>

              <div class="qa-item" @click="$nav('/me/right-menu/look-history')">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="8.2" stroke="#161823" stroke-width="1.65" />
                  <path
                    d="M12 7.8V12.2L15 14"
                    stroke="#161823"
                    stroke-width="1.65"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>观看历史</span>
              </div>

              <div class="qa-item" @click="_no">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="#161823" stroke-width="1.65" />
                  <path
                    d="M14.5 10.2H20.5V13.8H14.5C13.5 13.8 12.8 13 12.8 12C12.8 11 13.5 10.2 14.5 10.2Z"
                    stroke="#161823"
                    stroke-width="1.5"
                  />
                </svg>
                <span>我的钱包</span>
              </div>

              <div class="qa-item" @click.stop="baseActiveIndex = 1">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="4" y="4.5" width="6.5" height="6.5" rx="1.6" stroke="#161823" stroke-width="1.65" />
                  <rect x="4" y="13" width="6.5" height="6.5" rx="1.6" stroke="#161823" stroke-width="1.65" />
                  <rect x="13.5" y="13" width="6.5" height="6.5" rx="1.6" stroke="#161823" stroke-width="1.65" />
                  <rect
                    x="16.75"
                    y="3.3"
                    width="6.2"
                    height="6.2"
                    rx="1.4"
                    transform="rotate(45 16.75 3.3)"
                    stroke="#161823"
                    stroke-width="1.6"
                  />
                </svg>
                <span>全部功能</span>
              </div>
            </div>
          </div>

          <div class="sticky-tabs" ref="tabsBarEl">
            <div
              class="me-tab"
              :class="{ active: contentIndex === idx }"
              v-for="(tab, idx) in profileTabs"
              :key="tab.key"
              :ref="(el) => setTabRef(el, idx)"
              @click="switchTab(idx)"
            >
              <span>{{ tab.label }}</span>
              <svg
                v-if="tab.hasCaret"
                class="caret-svg"
                viewBox="0 0 10 10"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M2 3.5L5 7L8 3.5H2Z" />
              </svg>
              <span v-if="contentIndex === idx" class="tab-underline"></span>
            </div>
          </div>

          <div class="tab-panels">
            <!-- 0: 作品 -->
            <div v-show="contentIndex === 0" class="works-panel">
              <div class="private-bar" @click="switchTab(5)">
                <div class="pb-left">
                  <img src="/custom/work-private-thumb.jpg" alt="" class="private-thumb" />
                  <span>私密作品</span>
                </div>
                <div class="pb-right">
                  <span class="pb-count">{{ userinfo.private_count ?? 46 }}</span>
                  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M6 3.5L10.5 8L6 12.5"
                      stroke="#8A8B93"
                      stroke-width="1.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
              </div>

              <div class="works-grid">
                <div
                  class="work-card"
                  v-for="(work, wIdx) in displayWorks"
                  :key="work.id"
                  @click="onWorkClick(work, wIdx)"
                >
                  <img :src="work.cover" alt="" class="work-cover" />
                  <div v-if="work.topBadge" class="work-top-badge">{{ work.topBadge }}</div>
                  <div v-if="!work.isDraft && work.views !== null" class="work-play-count">
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M5 3.4L12.5 8L5 12.6V3.4Z"
                        stroke="white"
                        stroke-width="1.6"
                        stroke-linejoin="round"
                      />
                    </svg>
                    <span>{{ work.views }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- 1: 日常 -->
            <div v-show="contentIndex === 1" class="empty-panel">
              <div class="empty-title">暂无日常作品</div>
              <div class="empty-sub">记录生活中的美好瞬间</div>
            </div>

            <!-- 2: 评价 -->
            <div v-show="contentIndex === 2" class="empty-panel">
              <div class="empty-title">暂无评价内容</div>
              <div class="empty-sub">购买商品后的评价将展示在这里</div>
            </div>

            <!-- 3: 推荐 -->
            <div v-show="contentIndex === 3" class="recommend-empty">
              <div class="rec-title">推荐迁移提醒</div>
              <div class="rec-sub">你可以在「喜欢」中找到历史推荐<br />的内容</div>
              <div class="rec-btn" @click="switchTab(5)">去看看</div>
            </div>

            <!-- 4: 收藏 -->
            <div v-show="contentIndex === 4" class="collect-panel">
              <div class="light-notice">只有你能看到自己的收藏列表</div>
              <div class="collect-card" v-if="videos.collect.video.total !== -1">
                <div class="collect-head" @click="$nav('/me/collect/video-collect')">
                  <span>收藏视频</span>
                  <span class="all-link">全部 ›</span>
                </div>
                <Posters :list="videos.collect.video.list" />
              </div>
              <Loading v-if="loadings.loading4" :is-full-screen="false" />
            </div>

            <!-- 5: 喜欢 -->
            <div v-show="contentIndex === 5" class="like-panel">
              <div class="light-notice">只有你能看到自己的喜欢列表</div>
              <Posters v-if="videos.like.total !== -1" :list="videos.like.list" />
              <Loading v-if="loadings.loading5" :is-full-screen="false" />
            </div>

            <!-- 6: 足迹 -->
            <div v-show="contentIndex === 6" class="like-panel">
              <div class="light-notice">最近浏览过的内容</div>
              <Posters v-if="videos.like.total !== -1" :list="videos.like.list.slice(0, 6)" />
              <Loading v-if="loadings.loading5" :is-full-screen="false" />
            </div>
          </div>
        </div>

        <BaseFooter :init-tab="5" :is-white="true" friend-badge="3" msg-badge="3" />
        <transition name="fade">
          <div class="mask" v-if="baseActiveIndex === 1" @click="baseActiveIndex = 0"></div>
        </transition>
      </SlideItem>

      <SlideItem style="width: 70%; overflow: auto">
        <transition name="fade1">
          <div class="ul" v-if="!isMoreFunction">
            <div class="li" @click="$nav('/shop')">
              <img src="../../assets/img/icon/newicon/left_menu/shopping.png" alt="" />
              <span>我的订单</span>
            </div>
            <div class="li" @click="_no">
              <img src="../../assets/img/icon/newicon/left_menu/wallet.png" alt="" />
              <span>钱包</span>
            </div>
            <div class="line"></div>

            <div class="li" @click="$nav('/me/my-card')">
              <img src="../../assets/img/icon/newicon/left_menu/qrcode.png" alt="" />
              <span>我的二维码</span>
            </div>
            <div class="li" @click="$nav('/me/right-menu/look-history')">
              <img src="../../assets/img/icon/newicon/left_menu/time.png" alt="" />
              <span>观看历史</span>
            </div>
            <div class="li" @click="_no">
              <img src="../../assets/img/icon/newicon/left_menu/clock.png" alt="" />
              <span>时间管理</span>
            </div>
            <div class="li" @click="_no">
              <img src="../../assets/img/icon/newicon/left_menu/workbench.png" alt="" />
              <span>创作者服务中心</span>
            </div>

            <div class="line"></div>

            <div class="li" @click="_no">
              <img src="../../assets/img/icon/newicon/left_menu/bytedance-mini-app.png" alt="" />
              <span>小程序</span>
            </div>
            <div class="li" @click="_no">
              <img src="../../assets/img/icon/newicon/left_menu/gongyi.png" alt="" />
              <span>抖音公益</span>
            </div>
            <div class="li" @click="$nav('/me/right-menu/minor-protection/index')">
              <img src="../../assets/img/icon/newicon/left_menu/umbrella.png" alt="" />
              <span>未成年保护工具</span>
            </div>
            <div class="li" @click="_no">
              <img src="../../assets/img/icon/newicon/left_menu/headset.png" alt="" />
              <span>我的客服</span>
            </div>
            <div class="li" @click="$nav('/me/right-menu/setting')">
              <img src="../../assets/img/icon/newicon/left_menu/setting-one.png" alt="" />
              <span>设置</span>
            </div>
          </div>
          <div v-else class="more-function">
            <div class="title">生活服务</div>
            <div class="functions">
              <div class="function" @click="_no">
                <img src="../../assets/img/icon/newicon/left_menu/quan.png" alt="" />
                <span>卡券</span>
              </div>
              <div class="function" @click="_no">
                <img src="../../assets/img/icon/newicon/left_menu/sd-card.png" alt="" />
                <span>免流量</span>
              </div>
              <div class="function" @click="_no">
                <img src="../../assets/img/icon/newicon/left_menu/alarmmmmmmmmmmmm.png" alt="" />
                <span>视频彩铃</span>
              </div>
            </div>
            <div class="title">拓展功能</div>
            <div class="functions">
              <div class="function" @click="_no">
                <img src="../../assets/img/icon/newicon/left_menu/sun-one.png" alt="" />
                <span>我的动态</span>
              </div>
              <div class="function" @click="_no">
                <img src="../../assets/img/icon/newicon/left_menu/download.png" alt="" />
                <span>我的缓存</span>
              </div>
              <div class="function" @click="_no">
                <img src="../../assets/img/icon/newicon/left_menu/hot.png" alt="" />
                <span>上热门</span>
              </div>
              <div class="function" @click="_no">
                <img src="../../assets/img/icon/newicon/left_menu/shop.png" alt="" />
                <span>小店随心推</span>
              </div>
              <div class="function" @click="_no">
                <img src="../../assets/img/icon/newicon/left_menu/yuandi.png" alt="" />
                <span>投教园地</span>
              </div>
            </div>
          </div>
        </transition>
        <div class="button-ctn">
          <div class="button" v-if="!isMoreFunction" @click="isMoreFunction = true">
            <img src="../../assets/img/icon/newicon/left_menu/more.png" alt="" />
            <span>更多功能</span>
          </div>
          <div class="button" v-if="isMoreFunction" @click="isMoreFunction = false">
            <span>返回</span>
          </div>
        </div>
      </SlideItem>
    </SlideRowList>

    <transition name="fade">
      <div class="preview-img" v-if="previewImg" @click="previewImg = ''">
        <img class="resource" :src="previewImg" alt="" />
      </div>
    </transition>

    <ConfirmDialog
      v-model:visible="isShowStarCount"
      :subtitle="`&quot;${userinfo.nickname}&quot;共获得${userinfo.total_favorited ?? 370}个赞`"
      okText="确认"
      cancelText="取消"
      @ok="isShowStarCount = false"
      @cancel="isShowStarCount = false"
    >
      <template v-slot:header>
        <img style="width: 100%" src="../../assets/img/icon/star-bg.png" alt="" />
      </template>
    </ConfirmDialog>
  </div>
</template>

<script>
import Posters from '../../components/Posters'
import ConfirmDialog from '../../components/dialog/ConfirmDialog'
import { mapState } from 'pinia'
import { _checkImgUrl, _formatNumber, _getUserDouyinId, _no, cloneDeep } from '@/utils'
import { likeVideo, myVideo } from '@/api/videos'
import { useBaseStore } from '@/store/pinia'
import { userCollect } from '@/api/user'
import SlideRowList from '@/components/slide/SlideRowList.vue'

export default {
  name: 'Me',
  components: { SlideRowList, Posters, ConfirmDialog },
  data() {
    return {
      previewImg: '',
      contentIndex: 0,
      baseActiveIndex: 0,
      isShowStarCount: false,
      floatFixed: false,
      floatShowName: false,
      isMoreFunction: false,
      tabEls: [],
      profileTabs: [
        { key: 'works', label: '作品', hasCaret: true },
        { key: 'daily', label: '日常' },
        { key: 'review', label: '评价' },
        { key: 'recommend', label: '推荐' },
        { key: 'collect', label: '收藏' },
        { key: 'like', label: '喜欢' },
        { key: 'history', label: '足迹' }
      ],
      videos: {
        my: { list: [], total: -1, pageNo: 0 },
        like: { list: [], total: -1, pageNo: 0 },
        collect: { video: { list: [], total: -1 }, music: { list: [], total: -1 } }
      },
      loadings: {
        loading4: false,
        loading5: false
      }
    }
  },
  computed: {
    ...mapState(useBaseStore, ['userinfo']),
    signatureLines() {
      const sig = this.userinfo?.signature || ''
      return sig.split('\n').filter((l) => l.trim().length > 0)
    },
    displayWorks() {
      const base = [
        {
          id: 'draft',
          cover: '/custom/work-draft.jpg',
          isDraft: true,
          views: null,
          topBadge: ''
        },
        {
          id: 'work-1',
          cover: '/custom/work-1.jpg',
          isDraft: false,
          views: '1',
          topBadge: ''
        },
        {
          id: 'work-2',
          cover: '/custom/work-2.jpg',
          isDraft: false,
          views: '9',
          topBadge: ''
        },
        {
          id: 'work-3',
          cover: '/custom/work-1.jpg',
          isDraft: false,
          views: '14',
          topBadge: '1个新点赞'
        },
        {
          id: 'work-4',
          cover: '/custom/work-2.jpg',
          isDraft: false,
          views: '26',
          topBadge: ''
        },
        {
          id: 'work-5',
          cover: '/custom/work-1.jpg',
          isDraft: false,
          views: '18',
          topBadge: ''
        }
      ]
      const extra = (this.videos.my.list || []).slice(0, 6).map((item, idx) => ({
        id: item.aweme_id || `extra-${idx}`,
        cover: _checkImgUrl(item.video?.cover?.url_list?.[0]) || '/custom/work-2.jpg',
        isDraft: false,
        views: String(_formatNumber(item.statistics?.digg_count || 12) || 12),
        topBadge: '',
        rawItem: item
      }))
      return base.concat(extra)
    }
  },
  mounted() {
    this.ensureTabData(0)
  },
  methods: {
    _no,
    _getUserDouyinId,
    _checkImgUrl,
    _formatNumber,
    $nav(path, query) {
      this.$router.push(query ? { path, query } : path)
    },
    setTabRef(el, idx) {
      if (el) this.tabEls[idx] = el
    },
    onScroll(e) {
      const top = e.target.scrollTop
      this.floatFixed = top > 135
      this.floatShowName = top > 155
    },
    switchTab(idx) {
      this.contentIndex = idx
      this.ensureTabData(idx)
      this.$nextTick(() => {
        const el = this.tabEls[idx]
        if (el && el.scrollIntoView) {
          el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
        }
      })
    },
    async ensureTabData(idx) {
      if (idx === 0 && this.videos.my.total === -1) {
        const res = await myVideo({ pageNo: 0, pageSize: 10 })
        if (res.success) this.videos.my = res.data
      } else if (idx === 4 && this.videos.collect.video.total === -1) {
        this.loadings.loading4 = true
        const res = await userCollect()
        this.loadings.loading4 = false
        if (res.success) this.videos.collect = res.data
      } else if ((idx === 5 || idx === 6) && this.videos.like.total === -1) {
        this.loadings.loading5 = true
        const res = await likeVideo({ pageNo: 0, pageSize: 12 })
        this.loadings.loading5 = false
        if (res.success) this.videos.like = res.data
      }
    },
    onWorkClick(work, idx) {
      if (work.isDraft) {
        this.$nav('/publish')
        return
      }
      if (this.videos.my.list.length) {
        const store = useBaseStore()
        store.routeData = cloneDeep({
          list: this.videos.my.list,
          index: Math.max(0, (idx - 1) % this.videos.my.list.length)
        })
        this.$router.push({ path: '/video-detail' })
      }
    }
  }
}
</script>

<style scoped lang="less">
@import 'Me';
</style>
