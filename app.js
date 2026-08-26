App({
  onLaunch() {
    // 云开发初始化（开通云开发后取消注释并填入环境ID）
    // if (wx.cloud) {
    //   wx.cloud.init({
    //     env: '你的云开发环境ID',
    //     traceUser: true
    //   })
    // }
    console.log('课后反馈助手启动')
  },

  globalData: {
    students: [],
    feedbacks: [],
    defaultConfig: {
      subjects: ['语文', '数学', '英语', '物理', '化学', '生物', '历史', '地理', '政治'],
      stages: ['小学', '初中', '高中'],
      grades: {
        '小学': ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'],
        '初中': ['初一', '初二', '初三'],
        '高中': ['高一', '高二', '高三']
      },
      modules: [
        { name: '教材同步', desc: '单元知识点、课中重难点、随堂习题' },
        { name: '专题突破', desc: '模块重难点、易错题、高频考点、专项题型' },
        { name: '题型集训', desc: '选择、填空、解答、实验、阅读等题型训练' }
      ]
    }
  }
})
