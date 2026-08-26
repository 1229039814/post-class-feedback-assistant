Page({
  data: {
    records: [],
    filtered: [],
    searchKey: ''
  },

  onLoad() {
    this.loadRecords();
  },

  onShow() {
    this.loadRecords();
  },

  loadRecords() {
    let records = wx.getStorageSync('records') || [];
    records.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    this.setData({ records, filtered: records });
    if (this.data.searchKey) {
      this.applySearch();
    }
  },

  applySearch() {
    let { records, searchKey } = this.data;
    if (!searchKey) {
      this.setData({ filtered: records });
      return;
    }
    let filtered = records.filter(r =>
      (r.studentName || '').indexOf(searchKey) >= 0
    );
    this.setData({ filtered });
  },

  onSearch(e) {
    this.setData({ searchKey: e.detail.value });
    this.applySearch();
  },

  onCopyFeedback(e) {
    let content = e.currentTarget.dataset.content || '';
    wx.setClipboardData({
      data: content,
      success() {
        wx.showToast({ title: '已复制到剪贴板', icon: 'success' });
      }
    });
  },

  onDeleteSingle(e) {
    let id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          let records = this.data.records.filter(r => r.id !== id);
          wx.setStorageSync('records', records);
          this.loadRecords();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      }
    });
  },

  onClearAll() {
    if (this.data.records.length === 0) {
      wx.showToast({ title: '没有记录可清除', icon: 'none' });
      return;
    }
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有历史记录吗？此操作不可恢复！',
      confirmColor: '#FF6B6B',
      success: (res) => {
        if (res.confirm) {
          wx.setStorageSync('records', []);
          this.loadRecords();
          wx.showToast({ title: '已清空', icon: 'success' });
        }
      }
    });
  },

  onExportAll() {
    let { records } = this.data;
    if (records.length === 0) {
      wx.showToast({ title: '没有记录可导出', icon: 'none' });
      return;
    }
    let lines = records.map((r, i) => {
      let date = r.date || '';
      let name = r.studentName || '';
      let content = r.feedback || r.content || '';
      return `[${i + 1}] ${date} | ${name}\n${content}`;
    });
    let text = '=== 课后反馈记录汇总 ===\n\n' + lines.join('\n\n---\n\n');
    wx.setClipboardData({
      data: text,
      success() {
        wx.showToast({ title: '已复制全部记录', icon: 'success' });
      }
    });
  },

  formatTime(ts) {
    if (!ts) return '';
    let d = new Date(ts);
    let pad = n => n < 10 ? '0' + n : '' + n;
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
});