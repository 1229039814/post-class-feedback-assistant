/**
 * 设置页面逻辑
 * 月光手账风格的反馈偏好中心
 * 使用本地存储作为主要持久化方式
 */

const storage = require('../../utils/storage');

// ===== 默认数据 =====
const DEFAULT_DATA = {
  // 教师身份
  teacherName: '',
  stages: ['小学', '初中', '高中'],
  selectedStage: '',
  gradeMap: {
    '小学': ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'],
    '初中': ['初一', '初二', '初三'],
    '高中': ['高一', '高二', '高三']
  },
  grades: [],
  selectedGrade: '',
  subjects: ['语文', '数学', '英语', '物理', '化学', '生物', '历史', '地理', '政治', '体育', '音乐', '美术', '信息技术'],
  selectedSubject: '',
  school: '',

  // 反馈偏好
  tones: [
    { name: '温和鼓励', icon: 'A', desc: '温暖肯定为主' },
    { name: '客观专业', icon: 'B', desc: '平实客观陈述' },
    { name: '严谨细致', icon: 'C', desc: '精确分析为主' },
    { name: '亲切口语', icon: 'D', desc: '轻松自然表达' }
  ],
  selectedTone: '温和鼓励',
  lengths: ['简短', '标准', '详细'],
  selectedLength: '标准',
  autoSuggestion: true,
  autoParent: false,
  autoNext: true,
  salutations: ['学生姓名', '孩子', '同学', '自定义'],
  selectedSalutation: '学生姓名',
  customSalutation: '',

  // 模板摘要（从 feedback_templates 加载）
  templates: [],
  templateCount: 0,

  // 班级与学生入口
  classEntries: [
    { title: '班级管理', desc: '管理班级信息和课程安排', icon: 'class' },
    { title: '学生名单', desc: '查看和管理学生信息', icon: 'list' },
    { title: '学生标签', desc: '为学生打标签辅助个性化反馈', icon: 'tag' },
    { title: '学生备注', desc: '记录学生的特殊注意事项', icon: 'note' }
  ],

  // 数据与隐私
  autoSave: true,
  retentions: ['7天', '30天', '90天', '永久'],
  selectedRetention: '30天',
  allowCopy: true,
  showTime: true,
  hideSensitive: false,

  // 帮助与关于
  aboutItems: [
    { title: '使用教程', hasVersion: false },
    { title: '常见问题', hasVersion: false },
    { title: '意见反馈', hasVersion: false },
    { title: '隐私政策', hasVersion: false },
    { title: '用户协议', hasVersion: false },
    { title: '当前版本', hasVersion: true }
  ],

  // 元信息
  version: '1.0.0',
  saving: false
};

function getDefaultData() {
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

Page({
  data: getDefaultData(),

  // ========================
  // 生命周期
  // ========================

  onLoad() {
    this.loadFromStorage();
    this.loadTemplatesSummary();
  },

  onShow() {
    this.loadTemplatesSummary();
  },

  loadFromStorage() {
    try {
      const saved = wx.getStorageSync('appSettings');
      if (saved && typeof saved === 'object') {
        const defaults = getDefaultData();
        const merged = {};
        Object.keys(defaults).forEach(key => {
          merged[key] = saved[key] !== undefined ? saved[key] : defaults[key];
        });
        // 根据学段重建年级列表
        if (merged.selectedStage) {
          merged.grades = defaults.gradeMap[merged.selectedStage] || [];
        }
        this.setData(merged);
      }
    } catch (err) {
      console.warn('读取本地设置失败：', err);
    }
  },

  // 从 feedback_templates 加载模板摘要
  loadTemplatesSummary() {
    try {
      const all = storage.get(storage.KEYS.TEMPLATES, []);
      const summary = all.slice(0, 5).map(t => ({
        id: t.id,
        name: t.name || '未命名',
        type: t.type || '',
        scene: t.scene || '',
        content: (t.content || '').substring(0, 60),
        isBuiltIn: !!t.isBuiltIn,
        defaultFor: t.defaultFor || []
      }));
      this.setData({ templates: summary, templateCount: all.length });
    } catch (e) {
      console.warn('读取模板摘要失败:', e);
    }
  },

  // ========================
  // 教师身份
  // ========================

  onInputTeacherName(e) {
    this.setData({ teacherName: e.detail.value });
  },

  onPickStage(e) {
    const value = e.currentTarget.dataset.value;
    const grades = this.data.gradeMap[value] || [];
    this.setData({
      selectedStage: value,
      grades: grades,
      selectedGrade: ''
    });
  },

  onPickGrade(e) {
    this.setData({ selectedGrade: e.currentTarget.dataset.value });
  },

  onPickSubject(e) {
    this.setData({ selectedSubject: e.currentTarget.dataset.value });
  },

  onInputSchool(e) {
    this.setData({ school: e.detail.value });
  },

  // ========================
  // 反馈偏好
  // ========================

  onPickTone(e) {
    this.setData({ selectedTone: e.currentTarget.dataset.value });
  },

  onPickLength(e) {
    this.setData({ selectedLength: e.currentTarget.dataset.value });
  },

  onToggleSuggestion() {
    this.setData({ autoSuggestion: !this.data.autoSuggestion });
  },

  onToggleParent() {
    this.setData({ autoParent: !this.data.autoParent });
  },

  onToggleNext() {
    this.setData({ autoNext: !this.data.autoNext });
  },

  onPickCall(e) {
    this.setData({ selectedSalutation: e.currentTarget.dataset.value });
  },

  onInputCustomCall(e) {
    this.setData({ customSalutation: e.detail.value });
  },

  // ========================
  // 模板管理
  // ========================

  onEditTemplate(e) {
    const id = e.currentTarget.dataset.id;
    if (id) {
      wx.navigateTo({ url: '/pages/templates/templates?templateId=' + id });
    } else {
      wx.navigateTo({ url: '/pages/templates/templates' });
    }
  },

  onDeleteTemplate(e) {
    const id = e.currentTarget.dataset.id;
    if (!id) return;
    wx.showModal({
      title: '删除模板',
      content: '确定删除该模板吗？',
      success: (res) => {
        if (res.confirm) {
          let all = storage.get(storage.KEYS.TEMPLATES, []);
          const target = all.find(t => t.id === id);
          if (target && target.isBuiltIn) {
            wx.showToast({ title: '内置模板不能删除', icon: 'none' });
            return;
          }
          all = all.filter(t => t.id !== id);
          storage.set(storage.KEYS.TEMPLATES, all);
          this.loadTemplatesSummary();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      }
    });
  },

  onAddTemplate() {
    wx.navigateTo({ url: '/pages/templates/templates?action=create' });
  },

  onViewAllTemplates() {
    wx.navigateTo({ url: '/pages/templates/templates' });
  },

  // ========================
  // 班级与学生
  // ========================

  onEnterFeature(e) {
    const title = e.currentTarget.dataset.title || '';
    if (title === '学生名单' || title === '学生标签' || title === '学生备注') {
      wx.navigateTo({ url: '/pages/students/students' });
    } else {
      wx.showToast({ title: '功能规划中', icon: 'none' });
    }
  },

  // ========================
  // 数据与隐私
  // ========================

  onToggleAutoSave() {
    this.setData({ autoSave: !this.data.autoSave });
  },

  onPickRetention(e) {
    this.setData({ selectedRetention: e.currentTarget.dataset.value });
  },

  onToggleCopy() {
    this.setData({ allowCopy: !this.data.allowCopy });
  },

  onToggleShowTime() {
    this.setData({ showTime: !this.data.showTime });
  },

  onToggleHideSensitive() {
    this.setData({ hideSensitive: !this.data.hideSensitive });
  },

  onExportData() {
    try {
      const records = wx.getStorageSync('feedbackRecords') || [];
      if (!records.length) {
        wx.showToast({ title: '暂无记录可导出', icon: 'none' });
        return;
      }
      const lines = records.map((r, i) => {
        return `【第${i + 1}条】时间：${r.time || '未知'}\n学生：${r.studentName || '未知'}\n内容：${r.content || ''}\n`;
      });
      const text = '=== 课后反馈记录导出 ===\n\n' + lines.join('\n');
      wx.setClipboardData({
        data: text,
        success() {
          wx.showToast({ title: '已复制到剪贴板', icon: 'success' });
        },
        fail() {
          wx.showToast({ title: '复制失败', icon: 'none' });
        }
      });
    } catch (err) {
      console.error('导出失败：', err);
      wx.showToast({ title: '导出失败', icon: 'none' });
    }
  },

  onClearData() {
    wx.showModal({
      title: '确认清空本地记录？',
      content: '清空后无法恢复',
      confirmColor: '#B85B5B',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('appSettings');
          const defaults = getDefaultData();
          this.setData(defaults);
          wx.showToast({ title: '已清空', icon: 'success' });
        }
      }
    });
  },

  // ========================
  // 帮助与关于
  // ========================

  onEnterHelp(e) {
    wx.navigateTo({ url: '/pages/help/help' });
  },

  // ========================
  // 保存与重置
  // ========================

  saveSettings() {
    const keys = Object.keys(getDefaultData());
    const data = {};
    keys.forEach(key => {
      data[key] = this.data[key];
    });

    wx.setStorageSync('appSettings', data);

    this.setData({ saving: true });
    setTimeout(() => {
      this.setData({ saving: false });
      wx.showToast({ title: '已保存', icon: 'success' });
    }, 500);
  },

  resetSettings() {
    wx.showModal({
      title: '确认恢复默认设置？',
      content: '所有自定义配置将被清除',
      success: (res) => {
        if (res.confirm) {
          const defaults = getDefaultData();
          this.setData(defaults);
          wx.setStorageSync('appSettings', defaults);
          wx.showToast({ title: '已恢复默认', icon: 'success' });
        }
      }
    });
  }
});
