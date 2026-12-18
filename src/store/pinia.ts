import { defineStore } from 'pinia'
import { friends, panel } from '@/api/user'
import enums from '@/utils/enums'
import resource from '@/assets/data/resource'

export const useBaseStore = defineStore('base', {
  state: () => {
    return {
      bodyHeight:
        (window.innerWidth || document.body.clientWidth) >= 420
          ? 800
          : window.innerHeight || document.body.clientHeight,
      bodyWidth:
        (window.innerWidth || document.body.clientWidth) >= 420
          ? 360
          : Math.min(document.body.clientWidth || window.innerWidth, 360),
      maskDialog: false,
      maskDialogMode: 'dark',
      version: '17.1.0',
      excludeNames: [],
      judgeValue: 20,
      homeRefresh: 60,
      loading: false,
      routeData: null,
      users: [],
      userinfo: {
        nickname: '李家旺-企业操盘',
        desc: '',
        user_age: 27,
        signature:
          '链接我：Ty_123_w\nAI+流量。\n让企业增长回归简单高效！\n横跨AI技术研发和流量操盘的头部团队。',
        unique_id: '86629067010',
        short_id: '86629067010',
        province: '广东',
        city: '深圳',
        gender: 2,
        total_favorited: 370,
        mutual_count: 67,
        following_count: 115,
        follower_count: 172,
        private_count: 46,
        draft_count: 3,
        visitor_count: 3,
        duoshan_text: '创建多闪仔仔',
        profile_badge: '99+',
        school: {
          name: '',
          department: null,
          joinTime: null,
          education: null,
          displayType: enums.DISPLAY_TYPE.ALL
        },
        avatar_168x168: {
          url_list: ['/custom/avatar-me.jpg']
        },
        avatar_300x300: {
          url_list: ['/custom/avatar-me.jpg']
        },
        cover_url: [
          {
            url_list: ['/custom/me-banner.jpg']
          }
        ],
        white_cover_url: [
          {
            url_list: ['/custom/me-banner.jpg']
          }
        ]
      },
      friends: resource.users,
      message: ''
    }
  },
  getters: {
    selectFriends() {
      return this.friends.all.filter((v) => v.select)
    }
  },
  actions: {
    async init() {
      const r = await panel()
      if (r.success) {
        this.userinfo = Object.assign(this.userinfo, r.data)
      }
      const r2 = await friends()
      if (r2.success) {
        this.users = r2.data
      }
    },
    setUserinfo(val) {
      this.userinfo = val
    },
    setMaskDialog(val) {
      this.maskDialog = val.state
      if (val.mode) {
        this.maskDialogMode = val.mode
      }
    },
    updateExcludeNames(val) {
      if (val.type === 'add') {
        if (!this.excludeNames.find((v) => v === val.value)) {
          this.excludeNames.push(val.value)
        }
      } else {
        const resIndex = this.excludeNames.findIndex((v) => v === val.value)
        if (resIndex !== -1) {
          this.excludeNames.splice(resIndex, 1)
        }
      }
      // console.log('store.excludeNames', store.excludeNames,val)
    }
  }
})
