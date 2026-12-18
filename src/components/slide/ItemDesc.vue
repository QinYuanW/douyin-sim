<script setup lang="ts">
import { computed, inject, reactive, ref } from 'vue'

const props = defineProps({
  isMy: {
    type: Boolean,
    default: () => {
      return false
    }
  },
  isLive: {
    type: Boolean,
    default: () => {
      return false
    }
  }
})

const item = inject<any>('item')

const state = reactive({
  isAttention: false,
  test: [1, 2]
})

const danmakuOff = ref(true)
const descExpanded = ref(false)
const canExpand = computed(() => (item.value?.desc || '').length > 34)
const shortDesc = computed(() => {
  const text = item.value?.desc || ''
  return text.length > 34 ? text.slice(0, 34) : text
})
</script>
<template>
  <div class="item-desc ml1r mb1r">
    <div class="content" v-if="!props.isMy">
      <div class="location-wrapper" v-if="item.city || item.address">
        <div class="location">
          <img src="../../assets/img/icon/location.webp" alt="" />
          <span>{{ item.city }}</span>
          <template v-if="item.address">
            <div class="gang"></div>
          </template>
          <span>{{ item.address }}</span>
        </div>
      </div>
      <div class="live" v-if="props.isLive">直播中</div>
      <div
        v-if="!props.isLive"
        class="danmaku-btn"
        @click.stop="danmakuOff = !danmakuOff"
        title="弹幕开关"
      >
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <text
            x="14"
            y="18.5"
            text-anchor="middle"
            fill="white"
            font-size="13.5"
            font-weight="600"
            font-family="-apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif"
          >
            弹
          </text>
          <path
            v-if="danmakuOff"
            d="M5.5 22.5L22.5 5.5"
            stroke="white"
            stroke-width="1.8"
            stroke-linecap="round"
          />
        </svg>
      </div>
      <div class="name mb1r f18 fb" @click.stop="$emit('goUserInfo')">
        @{{ item?.author?.nickname }}
      </div>
      <div class="description">
        <template v-if="canExpand && !descExpanded">
          <span>{{ shortDesc }}...</span>
          <span class="expand-btn" @click.stop="descExpanded = true">
            展开<svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2.5 4.5L6 8L9.5 4.5"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </template>
        <template v-else>
          <span>{{ item.desc }}</span>
          <span v-if="canExpand" class="expand-btn" @click.stop="descExpanded = false">
            收起
          </span>
        </template>
      </div>
    </div>
    <div v-else class="comment-status">
      <div class="comment">
        <div class="type-comment">
          <img src="../../assets/img/icon/head-image.jpeg" alt="" class="avatar" />
          <div class="right">
            <p>
              <span class="name">zzzzz</span>
              <span class="time">2020-01-20</span>
            </p>
            <p class="text">北京</p>
          </div>
        </div>
        <transition-group name="comment-status" tag="div" class="loveds">
          <div class="type-loved" :key="i" v-for="i in state.test">
            <img src="../../assets/img/icon/head-image.jpeg" alt="" class="avatar" />
            <img src="../../assets/img/icon/love.svg" alt="" class="loved" />
          </div>
        </transition-group>
      </div>
    </div>
  </div>
</template>

<style scoped lang="less">
.item-desc {
  position: absolute;
  bottom: 10rem;
  left: 2rem;
  width: 72%;

  .content {
    color: #fff;
    text-align: left;

    .danmaku-btn {
      width: 30rem;
      height: 30rem;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.14);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 10rem;
      cursor: pointer;

      svg {
        width: 24rem;
        height: 24rem;
      }
    }

    .name {
      font-size: 17.5rem;
      font-weight: 700;
      margin-bottom: 6rem;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
    }

    .description {
      font-size: 14.5rem;
      line-height: 1.48;
      color: rgba(255, 255, 255, 0.94);
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);

      .expand-btn {
        display: inline-flex;
        align-items: center;
        margin-left: 4rem;
        font-weight: 600;
        color: #ffffff;
        cursor: pointer;

        svg {
          width: 12rem;
          height: 12rem;
          margin-left: 1rem;
        }
      }
    }

    .location-wrapper {
      display: flex;

      .location {
        margin-bottom: 10rem;
        display: flex;
        align-items: center;
        font-size: 12rem;
        padding: 4rem;
        border-radius: 3rem;
        background: var(--second-btn-color-tran);

        .gang {
          height: 8rem;
          width: 1.5px;
          margin: 0 5rem;
          background: gray;
        }

        img {
          margin-right: 7rem;
          width: 18rem;
        }
      }
    }

    .live {
      border-radius: 3rem;
      margin-bottom: 10rem;
      padding: 3rem 6rem;
      font-size: 11rem;
      display: inline-flex;
      background: var(--primary-btn-color);
      color: white;
    }
  }

  .comment-status {
    display: flex;
    align-items: center;

    .comment {
      .type-comment {
        display: flex;
        background: rgb(130, 21, 44);
        border-radius: 50px;
        padding: 3px;
        margin-bottom: 20px;

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
        }

        .right {
          margin: 0 10px;
          color: var(--second-text-color);

          .name {
            margin-right: 10px;
          }

          .text {
            color: white;
          }
        }
      }

      .type-loved {
        width: 40px;
        height: 40px;
        position: relative;
        margin-bottom: 20px;
        animation: test 1s;
        animation-delay: 0.5s;

        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
        }

        .loved {
          position: absolute;
          bottom: 0;
          left: 20px;
          width: 10px;
          height: 10px;
          background: red;
          padding: 3px;
          border-radius: 50%;
          border: 2px solid white;
        }
      }

      @keyframes test {
        from {
          display: block;
          transform: translate3d(0, 0, 0);
        }
        to {
          display: none;
          transform: translate3d(0, -60px, 0);
        }
      }
    }
  }
}
</style>
