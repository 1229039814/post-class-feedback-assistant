/**
 * 帮助页面逻辑
 * 使用教程、常见问题、隐私政策、用户协议、版本信息
 * 意见反馈提交到本地存储
 */

Page({
  data: {
    sections: [
      {
        id: 'usage',
        title: '使用教程',
        icon: '📖',
        expanded: false,
        content: [
          { label: '第一步', text: '在首页选择教学环节和课堂表现标签，系统将自动整合信息。' },
          { label: '第二步', text: '点击「生成反馈」按钮，AI 将根据你的选择和设置生成个性化反馈文本。' },
          { label: '第三步', text: '预览反馈内容，可手动微调后复制或直接发送给家长。' },
          { label: '提示', text: '在设置页面可调整反馈语气、长度等偏好，让生成结果更贴合你的风格。' }
        ]
      },
      {
        id: 'faq',
        title: '常见问题',
        icon: '❓',
        expanded: false,
        items: [
          {
            q: '为什么要选择课程内容？',
            a: '教学环节决定反馈的整体结构，课程内容决定反馈的具体性。两者结合才能生成有针对性的反馈。'
          },
          {
            q: '可以跳过补充信息吗？',
            a: '可以。补充信息是可选的，优先使用你的标签选择来生成反馈。'
          },
          {
            q: '可以直接发送给家长吗？',
            a: '建议先检查生成内容的准确性，确认无误后再发送给家长。'
          },
          {
            q: '学生标签会出现在反馈中吗？',
            a: '不会。学生标签仅用于调整 AI 的表达方式和侧重点，不会直接出现在反馈文本中。' }
        ]
      },
      {
        id: 'privacy',
        title: '隐私政策',
        icon: '🔒',
        expanded: false,
        content: [
          { label: '数据存储', text: '所有数据均存储在您的设备本地，不会上传至任何服务器。' },
          { label: '数据收集', text: '本小程序不收集任何用户个人信息、使用数据或行为日志。' },
          { label: '第三方共享', text: '本小程序不会将任何数据共享给第三方。' },
          { label: '数据删除', text: '您可随时在设置页面清空所有本地数据，清除后无法恢复。' }
        ]
      },
      {
        id: 'terms',
        title: '用户协议',
        icon: '📋',
        expanded: false,
        content: [
          { label: '服务说明', text: '本小程序为教师提供课后反馈辅助工具，生成内容仅供参考。' },
          { label: '使用规范', text: '请确保生成的反馈内容符合教育规范，发送前请仔细检查。' },
          { label: '免责条款', text: '因使用本工具生成的内容而产生的任何后果，由使用者自行承担。' },
          { label: '协议更新', text: '本协议可能不定期更新，更新后将在应用内通知。' }
        ]
      },
      {
        id: 'version',
        title: '当前版本',
        icon: '📱',
        expanded: false,
        version: '1.0.0'
      }
    ],
    feedbackText: '',
    feedbackSubmitted: false
  },

  // 切换手风琴展开/收起
  toggleSection(e) {
    const id = e.currentTarget.dataset.id;
    const sections = this.data.sections.map(s => {
      if (s.id === id) {
        return { ...s, expanded: !s.expanded };
      }
      return s;
    });
    this.setData({ sections });
  },

  // 反馈输入
  onFeedbackInput(e) {
    this.setData({ feedbackText: e.detail.value });
  },

  // 提交反馈到本地存储
  onSubmitFeedback() {
    const text = this.data.feedbackText.trim();
    if (!text) {
      wx.showToast({ title: '请输入反馈内容', icon: 'none' });
      return;
    }

    try {
      const feedbackList = wx.getStorageSync('feedbackList') || [];
      feedbackList.push({
        content: text,
        time: new Date().toLocaleString(),
        id: Date.now()
      });
      wx.setStorageSync('feedbackList', feedbackList);
      this.setData({
        feedbackText: '',
        feedbackSubmitted: true
      });
      wx.showToast({ title: '感谢您的反馈', icon: 'success' });

      // 3秒后重置提交状态
      setTimeout(() => {
        this.setData({ feedbackSubmitted: false });
      }, 3000);
    } catch (err) {
      console.error('保存反馈失败：', err);
      wx.showToast({ title: '提交失败，请重试', icon: 'none' });
    }
  }
});
