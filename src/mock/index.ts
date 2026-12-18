import resource from '../assets/data/resource.js'
import posts6 from '@/assets/data/posts6.json'
import { _fetch, cloneDeep, random } from '@/utils'
import { BASE_URL, FILE_URL } from '@/config'
import { useBaseStore } from '@/store/pinia'
import { axiosInstance } from '@/utils/request'
import MockAdapter from 'axios-mock-adapter'

const mock = new MockAdapter(axiosInstance)

function getPage2(params: any): { limit: number; offset: number; pageNo: number } {
  const offset = params.pageNo * params.pageSize
  const limit = params.pageNo * params.pageSize + params.pageSize
  return { limit, offset, pageNo: params.pageNo }
}

let allRecommendPosts = []
let userVideos = []
let allRecommendVideos = posts6.map((v: any) => {
  v.type = 'recommend-video'
  return v
})

// console.log('allRecommendVideos', allRecommendVideos)
// eslint-disable-next-line
const t = [
  {
    type: 'imgs',
    src: `https://imgapi.cn/bing.php`,
    author: {
      unique_id: 1,
      avatar_168x168: {
        url_list: []
      },
      avatar_300x300: {
        url_list: []
      },
      cover_url: [
        {
          url_list: []
        }
      ],
      white_cover_url: [
        {
          url_list: []
        }
      ]
    }
  }
  // {
  //   type: 'user',
  //   src: `https://imgapi.cn/bing.php`,
  //   author: {
  //     unique_id: 2,
  //     avatar_168x168: {
  //       url_list: []
  //     },
  //     avatar_300x300: {
  //       url_list: []
  //     },
  //     cover_url: [
  //       {
  //         url_list: []
  //       }
  //     ],
  //     white_cover_url: [
  //       {
  //         url_list: []
  //       }
  //     ]
  //   }
  // },
  // {
  //   type: 'img',
  //   src: `https://imgapi.cn/bing.php`,
  //   author: {
  //     unique_id: 3,
  //     avatar_168x168: {
  //       url_list: []
  //     },
  //     avatar_300x300: {
  //       url_list: []
  //     },
  //     cover_url: [
  //       {
  //         url_list: []
  //       }
  //     ],
  //     white_cover_url: [
  //       {
  //         url_list: []
  //       }
  //     ]
  //   }
  // }
]

// allRecommendVideos.unshift(...t)
// {
//   type: 'user-imgs',
//   src: `http://douyin.ttentau.top/0.mp4?vframe/jpg/offset/0/w/${document.body.clientWidth}`,
//   author: {
//     unique_id: uniqueId('list_')
//   }
// },
// {
//   type: 'user',
//   src: `http://douyin.ttentau.top/0.mp4?vframe/jpg/offset/0/w/${document.body.clientWidth}`,
//   author: {
//     unique_id: uniqueId('list_')
//   }
// },

async function fetchData() {
  const baseStore = useBaseStore()
  _fetch(BASE_URL + '/data/videos.md').then((r) => {
    r.json().then(async (v) => {
      let userList = cloneDeep(baseStore.users)
      if (!userList.length) {
        await baseStore.init()
        userList = cloneDeep(baseStore.users)
      }
      v = v.map((w) => {
        w.type = 'recommend-video'
        const item: any = userList.find((a) => String(a.uid) === String(w.author_user_id))
        if (item) w.author = item
        return w
      })
      allRecommendVideos = allRecommendVideos.concat(v)
    })
  })
}

//TODO 有个bug，一开始只返回了6条数据，但第二次前端传过来的pageNo是2了，就是会从第10条数据开始返回，导致中间漏了4条
export async function startMock() {
  mock.onGet(/video\/recommended/).reply(async (config) => {
    const { start, pageSize } = config.params
    // console.log('allRecommendVideos', cloneDeep(allRecommendVideos.length), config.params)
    return [
      200,
      {
        data: {
          total: 844,
          list: allRecommendVideos.slice(start, start + pageSize) // list: allRecommendVideos.slice(0, 6),
        },
        code: 200,
        msg: ''
      }
    ]
  })
  mock.onGet(/video\/long\/recommended/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          total: 844,
          list: allRecommendVideos.slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/video\/comments/).reply(async (config) => {
    const localCommentAvatars = [
      '/custom/netizens/story-2.jpg',
      '/custom/netizens/msg-3.jpg',
      '/custom/netizens/story-3.jpg',
      '/custom/netizens/story-4.jpg',
      '/custom/netizens/msg-4.jpg',
      '/custom/netizens/story-5.jpg',
      '/custom/netizens/dm-1.jpg',
      '/custom/netizens/dm-2.jpg',
      '/custom/netizens/dm-3.jpg',
      '/custom/netizens/dm-4.jpg',
      '/custom/netizens/dm-5.jpg',
      '/custom/netizens/msg-1.jpg'
    ]
    const reqId = String(config.params?.id || '')
    if (reqId === '7460000000000000001' || !reqId) {
      const homeComments = [
        {
          comment_id: '7460001000001',
          create_time: Math.floor(Date.now() / 1000) - 3600,
          time_label: '1小时前',
          ip_location: '黑龙江',
          aweme_id: '7460000000000000001',
          content: '？这个自动化流怎么跑得这么丝滑',
          is_author_digged: false,
          is_folded: false,
          is_hot: true,
          user_buried: false,
          user_digged: 0,
          digg_count: 413,
          nickname: '梦遇爱莉',
          avatar: '/custom/netizens/story-2.jpg',
          sub_comment_count: 27,
          showChildren: false,
          children: []
        },
        {
          comment_id: '7460001000002',
          create_time: Math.floor(Date.now() / 1000) - 86400,
          time_label: '昨天07:54',
          ip_location: '甘肃',
          aweme_id: '7460000000000000001',
          content: '想要这套 ERP 自动化脚本模板宝',
          is_author_digged: true,
          is_folded: false,
          is_hot: true,
          user_buried: false,
          user_digged: 0,
          digg_count: 1200,
          nickname: '见一',
          avatar: '/custom/netizens/msg-3.jpg',
          authorReplied: true,
          sub_comment_count: 24,
          showChildren: true,
          children: [
            {
              comment_id: '7460001000002_1',
              create_time: Math.floor(Date.now() / 1000) - 36000,
              time_label: '昨天13:43',
              ip_location: '河南',
              content: '直接用内置 Agent 工具链跑联调就行，我用的就是同款',
              user_buried: false,
              user_digged: 0,
              digg_count: 37,
              nickname: '碱水结',
              avatar: '/custom/netizens/dm-1.jpg'
            }
          ]
        },
        {
          comment_id: '7460001000003',
          create_time: Math.floor(Date.now() / 1000) - 18000,
          time_label: '5小时前',
          ip_location: '浙江',
          aweme_id: '7460000000000000001',
          content: '也就是不用手写重复 CRUD 页面了对吧',
          is_author_digged: false,
          is_folded: false,
          is_hot: false,
          user_buried: false,
          user_digged: 0,
          digg_count: 124,
          nickname: 'Eason',
          avatar: '/custom/netizens/story-3.jpg',
          sub_comment_count: 0,
          showChildren: false,
          children: []
        },
        {
          comment_id: '7460001000004',
          create_time: Math.floor(Date.now() / 1000) - 10800,
          time_label: '3小时前',
          ip_location: '上海',
          aweme_id: '7460000000000000001',
          content: '以前改一个小需求前后端对半天，现在直接自动联调完事',
          is_author_digged: false,
          is_folded: false,
          is_hot: false,
          user_buried: false,
          user_digged: 0,
          digg_count: 89,
          nickname: '林晚舟',
          avatar: '/custom/netizens/story-4.jpg',
          sub_comment_count: 4,
          showChildren: false,
          children: []
        },
        {
          comment_id: '7460001000005',
          create_time: Math.floor(Date.now() / 1000) - 14400,
          time_label: '4小时前',
          ip_location: '广东',
          aweme_id: '7460000000000000001',
          content: '这个浏览器自动巡检验收挺实用的，省得人工点一遍',
          is_author_digged: false,
          is_folded: false,
          is_hot: false,
          user_buried: false,
          user_digged: 0,
          digg_count: 56,
          nickname: 'Kai',
          avatar: '/custom/netizens/msg-4.jpg',
          sub_comment_count: 0,
          showChildren: false,
          children: []
        },
        {
          comment_id: '7460001000006',
          create_time: Math.floor(Date.now() / 1000) - 21600,
          time_label: '6小时前',
          ip_location: '北京',
          aweme_id: '7460000000000000001',
          content: '求问订单报表模块能直接按截图还原吗',
          is_author_digged: false,
          is_folded: false,
          is_hot: false,
          user_buried: false,
          user_digged: 0,
          digg_count: 41,
          nickname: '橘子汽水不加冰',
          avatar: '/custom/netizens/story-5.jpg',
          sub_comment_count: 3,
          showChildren: false,
          children: []
        },
        {
          comment_id: '7460001000007',
          create_time: Math.floor(Date.now() / 1000) - 110000,
          time_label: '昨天19:20',
          ip_location: '江苏',
          aweme_id: '7460000000000000001',
          content: '围观 Agent 写代码比刷剧还上头，全程不用手敲',
          is_author_digged: false,
          is_folded: false,
          is_hot: false,
          user_buried: false,
          user_digged: 0,
          digg_count: 28,
          nickname: '青柠微风',
          avatar: '/custom/netizens/dm-2.jpg',
          sub_comment_count: 0,
          showChildren: false,
          children: []
        },
        {
          comment_id: '7460001000008',
          create_time: Math.floor(Date.now() / 1000) - 172800,
          time_label: '2天前',
          ip_location: '四川',
          aweme_id: '7460000000000000001',
          content: '先收藏了，周末照着教程搭一套公司内部工具',
          is_author_digged: false,
          is_folded: false,
          is_hot: false,
          user_buried: false,
          user_digged: 0,
          digg_count: 15,
          nickname: '山海皆可平',
          avatar: '/custom/netizens/dm-4.jpg',
          sub_comment_count: 0,
          showChildren: false,
          children: []
        }
      ]
      return [200, { data: homeComments, code: 200 }]
    }

    const videoIds = [
      '7260749400622894336',
      '7128686458763889956',
      '7293100687989148943',
      '6923214072347512068',
      '7005490661592026405',
      '7161000281575148800',
      '7267478481213181238',
      '6686589698707590411',
      '7321200290739326262',
      '7194815099381484860',
      '6826943630775831812',
      '7110263965858549003',
      '7295697246132227343',
      '7270431418822446370',
      '6882368275695586568',
      '7000587983069957383'
    ]
    let id = reqId
    if (!videoIds.includes(id)) {
      id = videoIds[random(0, videoIds.length - 1)]
    }
    const r2 = await _fetch(`${FILE_URL}/comments/video_id_${id}.md`)
    const v = await r2.json()
    if (Array.isArray(v)) {
      const cleaned = v.map((item: any, idx: number) => ({
        ...item,
        avatar:
          !item.avatar || String(item.avatar).startsWith('http')
            ? localCommentAvatars[idx % localCommentAvatars.length]
            : item.avatar
      }))
      return [200, { data: cleaned, code: 200 }]
    }
    return [200, { code: 500 }]
  })

  mock.onGet(/video\/private/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          total: 10,
          list: allRecommendVideos.slice(100, 110).slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/video\/like/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          total: 150,
          list: allRecommendVideos.slice(200, 350).slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/video\/my/).reply(async (config) => {
    const page = getPage2(config.params)
    if (!userVideos.length) {
      // let r = await fetch(BASE_URL + '/data/user-71158770.json')
      // let r = await fetch(BASE_URL + '/data/user-8357999.json')
      const r = await _fetch(BASE_URL + '/data/user_video_list/user-12345xiaolaohu.md')
      const list = await r.json()
      const baseStore = useBaseStore()
      const userList = cloneDeep(baseStore.users)

      userVideos = list.map((w) => {
        if (userList.length) {
          const item = userList.find((a) => String(a.uid) === String(w.author_user_id))
          if (item) w.author = item
        }
        return w
      })
    }

    return [
      200,
      {
        data: {
          pageNo: page.pageNo,
          total: userVideos.length,
          list: userVideos.slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/video\/history/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          total: 150,
          list: allRecommendVideos.slice(200, 350).slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/user\/collect/).reply(async () => {
    return [
      200,
      {
        data: {
          video: {
            total: 50,
            list: allRecommendVideos.slice(350, 400)
          },
          music: {
            total: resource.music.length,
            list: resource.music
          }
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/user\/video_list/).reply(async (config) => {
    const id = config.params.id
    const r2 = await _fetch(`${FILE_URL}/user_video_list/user-${id}.md`)
    const v = await r2.json()
    if (v) {
      return [200, { data: v, code: 200 }]
    }
    return [200, { code: 500 }]
  })

  mock.onGet(/user\/panel/).reply(async () => {
    return [
      200,
      {
        data: {
          uid: '86629067010',
          short_id: '86629067010',
          unique_id: '86629067010',
          nickname: '李家旺-企业操盘',
          signature:
            '链接我：Ty_123_w\nAI+流量。\n让企业增长回归简单高效！\n横跨AI技术研发和流量操盘的头部团队。',
          province: '广东',
          city: '深圳',
          gender: 2,
          user_age: 27,
          total_favorited: 370,
          mutual_count: 67,
          following_count: 115,
          follower_count: 172,
          aweme_count: 46,
          private_count: 46,
          draft_count: 3,
          visitor_count: 3,
          duoshan_text: '创建多闪仔仔',
          profile_badge: '99+',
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
        code: 200
      }
    ]
  })

  mock.onGet(/user\/friends/).reply(async () => {
    const r2 = await _fetch(BASE_URL + '/data/users.md')
    const v = await r2.json()
    return [200, { data: v, code: 200 }]
  })

  mock.onGet(/historyOther/).reply(async (config) => {
    const page = getPage2(config.params)
    return [
      200,
      {
        data: {
          pageNo: page.pageNo,
          total: 0,
          list: []
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/post\/recommended/).reply(async (config) => {
    const page = getPage2(config.params)

    if (!allRecommendPosts.length) {
      const r = await _fetch(BASE_URL + '/data/posts.md')
      allRecommendPosts = await r.json()
    }
    return [
      200,
      {
        data: {
          pageNo: page.pageNo,
          total: allRecommendPosts.length,
          list: allRecommendPosts.slice(0, 1000).slice(page.offset, page.limit)
        },
        code: 200,
        msg: ''
      }
    ]
  })

  mock.onGet(/shop\/recommended/).reply(async (config) => {
    const page = getPage2(config.params)

    const r2 = await _fetch(BASE_URL + '/data/goods.md')
    const v = await r2.json()
    return [
      200,
      {
        data: {
          total: v.length,
          list: v.slice(page.offset, page.limit)
        },
        code: 200
      }
    ]
  })

  setTimeout(fetchData, 1000)
}
