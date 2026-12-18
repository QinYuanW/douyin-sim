<template>
  <div class="indicator-home" :class="{ isLight }">
    <div class="notice" :style="noticeStyle"><span>下拉刷新内容</span></div>
    <div class="toolbar" ref="toolbar" :style="toolbarStyle">
      <div class="menu-btn" @click="$emit('showSlidebar')" aria-label="菜单">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3.5 6.5H20.5M3.5 12H17.5M3.5 17.5H13.5"
            stroke="currentColor"
            stroke-width="2.1"
            stroke-linecap="round"
          />
        </svg>
      </div>
      <div class="tab-ctn">
        <div class="tabs" ref="tabs">
          <div class="tab" :class="{ active: index === 0 }" @click.stop="change(0)">
            <span>深圳</span>
          </div>
          <div class="tab" :class="{ active: index === 1 }" @click.stop="change(1)">
            <span>经验</span>
          </div>
          <div class="tab" :class="{ active: index === 2 }" @click.stop="change(2)">
            <span>团购</span>
          </div>
          <div class="tab" :class="{ active: index === 3 }" @click.stop="change(3)">
            <span>关注</span>
            <span class="tab-red-dot"></span>
          </div>
          <div class="tab" :class="{ active: index === 4 }" @click.stop="change(4)">
            <span>商城</span>
          </div>
          <div class="tab" :class="{ active: index === 5 }" @click.stop="change(5)">
            <span>推荐</span>
          </div>
        </div>
        <div class="indicator" ref="indicator"></div>
      </div>
      <div
        v-hide="loading"
        class="search-btn"
        @click="$router.push('/home/search')"
        aria-label="搜索"
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="6.8" stroke="currentColor" stroke-width="2.1" />
          <path
            d="M16.2 16.2L20.5 20.5"
            stroke="currentColor"
            stroke-width="2.1"
            stroke-linecap="round"
          />
        </svg>
      </div>
    </div>
    <Loading :style="loadingStyle" class="loading" style="width: 40rem" :is-full-screen="false" />
  </div>
</template>
<script>
import Loading from '../../../components/Loading.vue'
import bus from '../../../utils/bus'
import { mapState } from 'pinia'
import { useBaseStore } from '@/store/pinia'
import { _css } from '@/utils/dom'

export default {
  name: 'IndicatorHome',
  components: {
    Loading
  },
  props: {
    loading: {
      type: Boolean,
      default() {
        return false
      }
    },
    name: {
      type: String,
      default: () => ''
    },
    index: {
      type: Number,
      default: () => 5
    },
    isLight: {
      type: Boolean,
      default: () => false
    }
  },
  setup() {
    const baseStore = useBaseStore()
    return { baseStore }
  },
  data() {
    return {
      indicatorRef: null,
      lefts: [],
      indicatorSpace: 0,
      type: 1,
      moveY: 0
    }
  },
  computed: {
    ...mapState(useBaseStore, ['judgeValue', 'homeRefresh']),
    transform() {
      return `translate3d(0, ${this.moveY - this.judgeValue > this.homeRefresh ? this.homeRefresh : this.moveY - this.judgeValue}px, 0)`
    },
    toolbarStyle() {
      if (this.loading) {
        return {
          opacity: 1,
          'transition-duration': '300ms',
          transform: `translate3d(0, 0, 0)`
        }
      }
      if (this.moveY) {
        return {
          opacity: 1 - (this.moveY - this.judgeValue) / (this.homeRefresh / 2),
          transform: this.transform
        }
      }
      return {
        opacity: 1,
        'transition-duration': '300ms',
        transform: `translate3d(0, 0, 0)`
      }
    },
    noticeStyle() {
      if (this.loading) {
        return { opacity: 0 }
      }
      if (this.moveY) {
        return {
          opacity: (this.moveY - this.judgeValue) / (this.homeRefresh / 2) - 0.5,
          transform: this.transform
        }
      }
      return { opacity: 0 }
    },
    loadingStyle() {
      if (this.loading) {
        return { opacity: 1, 'transition-duration': '300ms' }
      }
      if (this.moveY) {
        return {
          opacity: (this.moveY - this.judgeValue) / (this.homeRefresh / 2) - 0.5,
          transform: this.transform
        }
      }
      return {}
    }
  },
  watch: {
    index(newVal) {
      this.end(newVal)
    }
  },
  mounted() {
    this.initTabs()
    window.addEventListener('resize', this.initTabs)
    bus.on(this.name + '-moveX', this.move)
    bus.on(this.name + '-moveY', (e) => {
      this.moveY = e
    })
    bus.on(this.name + '-end', this.end)
  },
  unmounted() {
    window.removeEventListener('resize', this.initTabs)
    bus.off(this.name + '-moveX', this.move)
    bus.off(this.name + '-moveY')
    bus.off(this.name + '-end', this.end)
  },
  methods: {
    change(index) {
      this.$emit('update:index', index)
      if (this.indicatorRef && this.lefts[index] !== undefined) {
        _css(this.indicatorRef, 'transition-duration', `300ms`)
        _css(this.indicatorRef, 'left', this.lefts[index] + 'px')
      }
    },
    initTabs() {
      const tabs = this.$refs.tabs
      this.indicatorRef = this.$refs.indicator
      if (!tabs || !this.indicatorRef) return
      const indicatorWidth = _css(this.indicatorRef, 'width')
      this.lefts = []
      for (let i = 0; i < tabs.children.length; i++) {
        const item = tabs.children[i]
        this.lefts.push(item.offsetLeft + item.offsetWidth * 0.5 - indicatorWidth / 2)
      }
      this.indicatorSpace = this.lefts.length > 1 ? this.lefts[1] - this.lefts[0] : 40
      _css(this.indicatorRef, 'transition-duration', `0ms`)
      _css(this.indicatorRef, 'left', (this.lefts[this.index] ?? 0) + 'px')
    },
    move(e) {
      if (!this.indicatorRef || this.lefts[this.index] === undefined) return
      _css(this.indicatorRef, 'transition-duration', `0ms`)
      _css(
        this.indicatorRef,
        'left',
        this.lefts[this.index] - e / (this.baseStore.bodyWidth / this.indicatorSpace) + 'px'
      )
    },
    end(index) {
      this.moveY = 0
      if (!this.indicatorRef || this.lefts[index] === undefined) return
      _css(this.indicatorRef, 'transition-duration', `300ms`)
      _css(this.indicatorRef, 'left', this.lefts[index] + 'px')
      setTimeout(() => {
        if (this.indicatorRef) {
          _css(this.indicatorRef, 'transition-duration', `0ms`)
        }
      }, 300)
    }
  }
}
</script>

<style scoped lang="less">
.indicator-home {
  position: absolute;
  font-size: 16rem;
  top: 0;
  left: 0;
  z-index: 5;
  width: 100%;
  color: white;
  height: var(--home-header-height);
  transition: all 0.3s;
  font-weight: 600;

  &.isLight {
    background: rgba(255, 255, 255, 0.96);

    .toolbar {
      color: #161823;

      .tab-ctn {
        .tabs .tab {
          color: #8a8b93;

          &.active {
            color: #161823;
          }
        }

        .indicator {
          background: #161823;
        }
      }
    }
  }

  .notice {
    opacity: 0;
    top: 0;
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .loading {
    opacity: 0;
    top: 7rem;
    right: 7rem;
    position: absolute;
  }

  .toolbar {
    z-index: 2;
    position: relative;
    color: white;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    padding: 0 12rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8rem;

    .menu-btn,
    .search-btn {
      width: 24rem;
      height: 24rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;

      svg {
        width: 21rem;
        height: 21rem;
      }
    }

    .tab-ctn {
      flex: 1;
      position: relative;

      .tabs {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .tab {
          transition: color 0.25s;
          color: rgba(255, 255, 255, 0.65);
          position: relative;
          font-size: 15.5rem;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          line-height: 22rem;

          .tab-red-dot {
            position: absolute;
            top: -1rem;
            right: -6rem;
            width: 6.5rem;
            height: 6.5rem;
            border-radius: 50%;
            background: #fe2c55;
          }

          &.active {
            color: #ffffff;
            font-weight: 700;
          }
        }
      }

      .indicator {
        position: absolute;
        bottom: -6rem;
        height: 2.5rem;
        width: 22rem;
        background: #ffffff;
        border-radius: 2rem;
      }
    }
  }
}
</style>
