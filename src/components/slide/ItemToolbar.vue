<script setup lang="ts">
import BaseMusic from '../BaseMusic.vue'
import { _checkImgUrl, _formatNumber, cloneDeep } from '@/utils'
import bus, { EVENT_KEY } from '@/utils/bus'
import { useClick } from '@/utils/hooks/useClick'
import { inject } from 'vue'

const props = defineProps({
  isMy: {
    type: Boolean,
    default: () => {
      return false
    }
  },
  item: {
    type: Object,
    default: () => {
      return {}
    }
  }
})

const position = inject<any>('position')

const emit = defineEmits(['update:item', 'goUserInfo', 'showComments', 'showShare', 'goMusic'])

function _updateItem(props, key, val) {
  const old = cloneDeep(props.item)
  old[key] = val
  emit('update:item', old)
  bus.emit(EVENT_KEY.UPDATE_ITEM, { position: position.value, item: old })
}

function loved() {
  setTimeout(() => {
    _updateItem(props, 'isLoved', !props.item.isLoved)
  }, 100)
  if (!props.item.isLoved) {
    // eslint-disable-next-line vue/no-mutating-props
    props.item.statistics.digg_count++
  } else {
    // eslint-disable-next-line vue/no-mutating-props
    props.item.statistics.digg_count--
  }
}

function collected() {
  setTimeout(() => {
    _updateItem(props, 'isCollect', !props.item.isCollect)
  }, 100)
  if (!props.item.isCollect) {
    // eslint-disable-next-line vue/no-mutating-props
    props.item.statistics.collect_count++
  } else {
    // eslint-disable-next-line vue/no-mutating-props
    props.item.statistics.collect_count--
  }
}

function attention(e) {
  e.currentTarget.classList.add('attention')
  setTimeout(() => {
    _updateItem(props, 'isAttention', true)
  }, 1000)
}

function showComments() {
  bus.emit(EVENT_KEY.OPEN_COMMENTS, props.item.aweme_id)
}

const vClick = useClick()
</script>

<template>
  <div class="toolbar">
    <div class="avatar-ctn">
      <img
        class="avatar"
        :src="_checkImgUrl(item.author?.avatar_168x168?.url_list?.[0])"
        alt=""
        v-click="() => bus.emit(EVENT_KEY.GO_USERINFO)"
      />
      <transition name="fade">
        <div v-if="!item.isAttention" v-click="attention" class="options">
          <svg class="no" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 3.2V12.8M3.2 8H12.8"
              stroke="white"
              stroke-width="2.1"
              stroke-linecap="round"
            />
          </svg>
          <svg class="yes" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 8.2L6.6 11.2L12.5 5.2"
              stroke="#FE2C55"
              stroke-width="2.1"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </transition>
    </div>

    <div class="action-btn" v-click="loved">
      <div class="icon-shadow">
        <span class="dy-icon-mask icon-like" :class="{ active: item.isLoved }"></span>
      </div>
      <span>{{ _formatNumber(item.statistics?.digg_count) }}</span>
    </div>

    <div class="action-btn" v-click="showComments">
      <div class="icon-shadow">
        <span class="dy-icon-mask icon-comment"></span>
      </div>
      <span>{{ _formatNumber(item.statistics?.comment_count) }}</span>
    </div>

    <div class="action-btn" v-click="collected">
      <div class="icon-shadow">
        <span class="dy-icon-mask icon-collect" :class="{ active: item.isCollect }"></span>
      </div>
      <span>{{ _formatNumber(item.statistics?.collect_count) }}</span>
    </div>

    <div v-if="!props.isMy" class="action-btn" v-click="() => bus.emit(EVENT_KEY.SHOW_SHARE)">
      <div class="icon-shadow">
        <span class="dy-icon-mask icon-share"></span>
      </div>
      <span>{{ _formatNumber(item.statistics?.share_count) }}</span>
    </div>
    <div v-else class="action-btn" v-click="() => bus.emit(EVENT_KEY.SHOW_SHARE)">
      <img src="../../assets/img/icon/menu-white.png" alt="" class="share-image" />
    </div>

    <BaseMusic />
  </div>
</template>

<style scoped lang="less">
.toolbar {
  position: absolute;
  bottom: 10rem;
  right: 9rem;
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10rem;

  .avatar-ctn {
    position: relative;
    margin-bottom: 6rem;

    @w: 48rem;

    .avatar {
      width: @w;
      height: @w;
      border: 2rem solid #ffffff;
      border-radius: 50%;
      object-fit: cover;
      display: block;
    }

    .options {
      position: absolute;
      border-radius: 50%;
      margin: auto;
      left: 0;
      right: 0;
      bottom: -8rem;
      background: #fe2c55;
      width: 20rem;
      height: 20rem;
      display: flex;
      justify-content: center;
      align-items: center;
      transition: all 0.5s;

      svg {
        position: absolute;
        width: 12rem;
        height: 12rem;
        transition: all 0.5s;
      }

      .yes {
        opacity: 0;
        transform: rotate(-180deg);
      }

      &.attention {
        background: white;

        .no {
          opacity: 0;
          transform: rotate(180deg);
        }

        .yes {
          opacity: 1;
          transform: rotate(0deg);
        }
      }
    }
  }

  .action-btn {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    cursor: pointer;

    .icon-shadow {
      display: flex;
      align-items: center;
      justify-content: center;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.28));
    }

    .dy-icon-mask {
      display: block;
      width: 42rem;
      height: 42rem;
      background-color: #ffffff;
      transition:
        background-color 0.15s ease,
        transform 0.15s ease;
      -webkit-mask-size: contain;
      mask-size: contain;
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;
      -webkit-mask-position: center;
      mask-position: center;

      &.icon-like {
        -webkit-mask-image: url('/custom/icon-like.png');
        mask-image: url('/custom/icon-like.png');

        &.active {
          background-color: #fe2c55;
        }
      }

      &.icon-comment {
        -webkit-mask-image: url('/custom/icon-comment.png');
        mask-image: url('/custom/icon-comment.png');
      }

      &.icon-collect {
        -webkit-mask-image: url('/custom/icon-collect.png');
        mask-image: url('/custom/icon-collect.png');

        &.active {
          background-color: #fcb303;
        }
      }

      &.icon-share {
        -webkit-mask-image: url('/custom/icon-share.png');
        mask-image: url('/custom/icon-share.png');
      }
    }

    .share-image {
      width: 32rem;
      height: 32rem;
    }

    span:not(.dy-icon-mask) {
      margin-top: -3rem;
      font-size: 13rem;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.45);
    }
  }
}
</style>
