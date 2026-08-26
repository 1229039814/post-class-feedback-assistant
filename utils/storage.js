/**
 * 本地存储工具模块
 * 统一封装 wx.setStorageSync，带 try/catch 和错误提示
 */

const KEYS = {
  SETTINGS: 'settings',
  TEMPLATES: 'templates',
  CLASSES: 'classes',
  STUDENTS: 'students',
  RECORDS: 'records',
  TAGS: 'tags',
  SUGGESTIONS: 'suggestions'
};

function get(key, defaultVal) {
  try {
    const val = wx.getStorageSync(key);
    return val !== '' && val !== undefined ? val : (defaultVal !== undefined ? defaultVal : null);
  } catch (err) {
    console.error('storage.get error:', key, err);
    wx.showToast({ title: '读取数据失败', icon: 'none' });
    return defaultVal !== undefined ? defaultVal : null;
  }
}

function set(key, val) {
  try {
    wx.setStorageSync(key, val);
    return true;
  } catch (err) {
    console.error('storage.set error:', key, err);
    wx.showToast({ title: '保存数据失败', icon: 'none' });
    return false;
  }
}

function remove(key) {
  try {
    wx.removeStorageSync(key);
    return true;
  } catch (err) {
    console.error('storage.remove error:', key, err);
    wx.showToast({ title: '删除数据失败', icon: 'none' });
    return false;
  }
}

function genId() {
  return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 6);
}

function formatTime(date) {
  if (!date) date = new Date();
  if (typeof date === 'number') date = new Date(date);
  const y = date.getFullYear();
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const d = date.getDate().toString().padStart(2, '0');
  const h = date.getHours().toString().padStart(2, '0');
  const min = date.getMinutes().toString().padStart(2, '0');
  return `${y}-${m}-${d} ${h}:${min}`;
}

module.exports = { KEYS, get, set, remove, genId, formatTime };
