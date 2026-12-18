<template>
  <div class="music-wrapper">
    <img
      class="music"
      :src="_checkImgUrl(item.music?.cover_thumb?.url_list?.[0])"
      :style="style"
      v-click="
        () =>
          bus.emit(EVENT_KEY.NAV, {
            path: '/home/music',
            query: { id: item.aweme_id }
          })
      "
    />
  </div>
</template>
<script setup lang="ts">
import { inject } from 'vue'
import bus, { EVENT_KEY } from '@/utils/bus'
import { useClick } from '@/utils/hooks/useClick'
import { _checkImgUrl } from '@/utils'

const isPlaying = inject<boolean>('isPlaying')
const item = inject<any>('item')
const vClick = useClick()

const style = $computed(() => {
  return { webkitAnimationPlayState: isPlaying.value ? 'running' : 'paused' }
})
</script>

<style lang="less">
.music-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  @w: 44rem;
  width: @w;
  height: @w;
  position: relative;
  border-radius: 50%;
  background: #1a1a1d;
  padding: 2rem;
  box-sizing: border-box;
  border: 1.5rem solid rgba(255, 255, 255, 0.28);

  .music {
    border-radius: 50%;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    animation: animations 6s linear forwards infinite;
  }

  @keyframes animations {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
}
</style>
