<template>
  <div v-if="visible" class="footer" :class="{ isWhite }">
    <div class="l-button" @click="refresh(1)">
      <span v-if="!isRefresh1" class="nav-label" :class="{ active: currentTab === 1 }">
        <span>首页</span>
        <svg
          v-if="currentTab === 1 && !isWhite"
          class="home-switch-icon"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 5.5H12.5M12.5 5.5L10.2 3.3M13 10.5H3.5M3.5 10.5L5.8 12.7"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
      <img v-if="isRefresh1" src="../assets/img/icon/refresh1.png" alt="" class="refresh" />
    </div>

    <div class="l-button" @click="goFriends">
      <span class="nav-label" :class="{ active: currentTab === 2 }">朋友</span>
      <div v-if="hasFriendBadge" class="dy-badge">{{ friendBadge }}</div>
    </div>

    <div class="l-button" @click="tab(3)">
      <div class="add-ctn" :class="{ light: isWhite }">
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 4.5V15.5M4.5 10H15.5"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
          />
        </svg>
      </div>
    </div>

    <div class="l-button" @click="tab(4)">
      <span class="nav-label" :class="{ active: currentTab === 4 }">消息</span>
      <div v-if="hasMsgBadge" class="dy-badge" :class="{ wide: String(msgBadge).length > 1 }">
        {{ msgBadge }}
      </div>
    </div>

    <div class="l-button" @click="tab(5)">
      <span class="nav-label" :class="{ active: currentTab === 5 }">我</span>
    </div>
  </div>
</template>

<script>
import bus, { EVENT_KEY } from '../utils/bus'

export default {
  name: 'BaseFooter',
  props: {
    initTab: {
      type: Number,
      default: 1
    },
    isWhite: {
      type: Boolean,
      default: false
    },
    friendBadge: {
      type: [String, Number],
      default: ''
    },
    msgBadge: {
      type: [String, Number],
      default: '3'
    }
  },
  data() {
    return {
      isRefresh1: false,
      currentTab: this.initTab,
      visible: true
    }
  },
  computed: {
    hasFriendBadge() {
      return this.friendBadge !== '' && this.friendBadge !== null && this.friendBadge !== undefined
    },
    hasMsgBadge() {
      return this.msgBadge !== '' && this.msgBadge !== null && this.msgBadge !== undefined
    }
  },
  watch: {
    initTab(val) {
      this.currentTab = val
    }
  },
  created() {
    bus.on('setFooterVisible', (e) => (this.visible = e))
    bus.on(EVENT_KEY.ENTER_FULLSCREEN, () => (this.visible = false))
    bus.on(EVENT_KEY.EXIT_FULLSCREEN, () => (this.visible = true))
  },
  unmounted() {
    bus.off(EVENT_KEY.ENTER_FULLSCREEN)
    bus.off(EVENT_KEY.EXIT_FULLSCREEN)
  },
  methods: {
    $nav(path) {
      this.$router.push(path)
    },
    goFriends() {
      if (this.$route.path === '/home' || this.$route.path === '/') {
        bus.emit('switchHomeTab', 3)
      } else {
        this.$router.push({ path: '/home', query: { tab: '3' } })
        setTimeout(() => {
          bus.emit('switchHomeTab', 3)
        }, 60)
      }
    },
    tab(index) {
      switch (index) {
        case 1:
          this.$nav('/home')
          break
        case 2:
          this.goFriends()
          break
        case 3:
          this.$nav('/publish')
          break
        case 4:
          this.$nav('/message')
          break
        case 5:
          this.$nav('/me')
          break
      }
    },
    refresh(index) {
      if (this.currentTab === index) {
        if (index === 1) {
          bus.emit('switchHomeTab', 5)
        }
        this.isRefresh1 = true
        setTimeout(() => {
          this.isRefresh1 = false
        }, 1200)
      } else {
        this.tab(index)
      }
    }
  }
}
</script>

<style scoped lang="less">
@import '../assets/less/index';

.footer {
  font-size: 16rem;
  position: fixed;
  width: 100%;
  height: var(--footer-height);
  z-index: 20;
  top: calc(var(--vh, 1vh) * 100 - var(--footer-height));
  background: #000000;
  color: rgba(255, 255, 255, 0.62);
  display: flex;
  align-items: center;
  box-sizing: border-box;

  &.isWhite {
    background: #ffffff !important;
    color: #8a8b93 !important;
    border-top: 1px solid #f0f0f2;

    .l-button {
      .nav-label {
        color: #8a8b93;

        &.active {
          color: #161823;
        }
      }
    }
  }

  .l-button {
    width: 20%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    cursor: pointer;

    .refresh {
      width: 20rem;
      animation: rotate 0.5s linear infinite;
    }

    @keyframes rotate {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(-360deg);
      }
    }

    .nav-label {
      display: inline-flex;
      align-items: center;
      gap: 3rem;
      font-size: 16rem;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.62);
      letter-spacing: 0.2rem;

      &.active {
        color: #ffffff;
        font-weight: 700;
      }

      .home-switch-icon {
        width: 12rem;
        height: 12rem;
        opacity: 0.92;
      }
    }

    .add-ctn {
      height: 28rem;
      width: 38rem;
      border-radius: 8.5rem;
      box-sizing: border-box;
      border: 2.2rem solid #ffffff;
      background: #000000;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;

      svg {
        width: 16rem;
        height: 16rem;
      }

      &.light {
        border-color: #161823;
        background: #ffffff;
        color: #161823;
      }
    }

    .dy-badge {
      position: absolute;
      top: 7rem;
      right: 10rem;
      min-width: 17rem;
      height: 17rem;
      padding: 0 5rem;
      box-sizing: border-box;
      border-radius: 9rem;
      background: #fe2c55;
      color: #ffffff;
      font-size: 11rem;
      font-weight: 600;
      line-height: 17rem;
      text-align: center;
      font-variant-numeric: tabular-nums;
      pointer-events: none;

      &.wide {
        right: 3rem;
      }
    }
  }
}
</style>
