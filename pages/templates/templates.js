const storage = require('../../utils/storage');

// ─── Built-in Templates ─────────────────────────────────────────────────────
const BUILT_IN_TEMPLATES = [
  {
    id: 'builtin-1',
    name: '标准课后反馈',
    type: '课堂表现反馈',
    scene: '通用课后',
    tone: '客观专业',
    length: '标准',
    audience: '家长',
    structure: ['课堂表现', '本节课内容', '掌握情况', '课后建议'],
    content: '{学生姓名} 今天在 {学科} 课堂中整体表现 {课堂表现}。本节课主要围绕 {本节课内容} 展开，{掌握情况}。建议课后重点关注 {改进建议}。',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: true,
    usageCount: 0,
    createdAt: '',
    updatedAt: ''
  },
  {
    id: 'builtin-2',
    name: '温和鼓励反馈',
    type: '进步表扬',
    scene: '进步明显',
    tone: '温和鼓励',
    length: '标准',
    audience: '家长',
    structure: ['积极表现', '具体进步', '继续巩固'],
    content: '{学生姓名} 今天的课堂状态有明显进步，能够更主动地参与 {本节课内容} 的学习。尤其在 {积极表现} 方面值得肯定。接下来建议继续巩固 {改进建议}，把好的学习状态稳定下来。',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: true,
    usageCount: 0,
    createdAt: '',
    updatedAt: ''
  },
  {
    id: 'builtin-3',
    name: '问题提醒反馈',
    type: '问题提醒',
    scene: '需要督促',
    tone: '严谨细致',
    length: '标准',
    audience: '家长',
    structure: ['问题表现', '原因提示', '改进建议'],
    content: '{学生姓名} 今天在 {学科} 学习中有一些需要继续关注的地方，主要体现在 {薄弱点}。建议课后结合 {课后任务} 做针对性巩固，同时注意 {改进建议}。',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: true,
    usageCount: 0,
    createdAt: '',
    updatedAt: ''
  },
  {
    id: 'builtin-4',
    name: '家长沟通反馈',
    type: '家长沟通',
    scene: '阶段沟通',
    tone: '客观专业',
    length: '详细',
    audience: '家长',
    structure: ['课堂状态', '知识掌握', '家庭配合建议'],
    content: '本节课 {学生姓名} 围绕 {本节课内容} 进行了学习。从课堂表现看，{课堂表现}；从掌握情况看，{掌握情况}。建议家里可以配合完成 {课后任务}，重点关注 {改进建议}。',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: true,
    usageCount: 0,
    createdAt: '',
    updatedAt: ''
  },
  {
    id: 'builtin-5',
    name: '学生自评反馈',
    type: '学生反馈',
    scene: '学生自查',
    tone: '亲切口语',
    length: '简短',
    audience: '学生',
    structure: ['肯定表现', '指出重点', '下一步行动'],
    content: '今天你在 {本节课内容} 的学习中，{积极表现}。接下来要重点注意 {薄弱点}，课后可以先完成 {课后任务}，再回看课堂中的易错部分。',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: true,
    usageCount: 0,
    createdAt: '',
    updatedAt: ''
  },
  {
    id: 'builtin-6',
    name: '作业反馈模板',
    type: '作业反馈',
    scene: '作业讲评',
    tone: '客观专业',
    length: '标准',
    audience: '家长',
    structure: ['完成情况', '错误类型', '订正建议'],
    content: '{学生姓名} 本次作业整体完成情况为 {作业情况}。主要问题集中在 {典型错因}，建议订正时不要只改答案，要把 {改进建议} 一起整理出来。',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: true,
    usageCount: 0,
    createdAt: '',
    updatedAt: ''
  },
  {
    id: 'builtin-7',
    name: '专题突破模板',
    type: '专题突破',
    scene: '专题突破',
    tone: '严谨细致',
    length: '详细',
    audience: '家长',
    structure: ['专题目标', '薄弱点', '训练建议'],
    content: '本节课围绕 {专题名称} 进行专项突破，重点训练 {训练目标}。目前 {学生姓名} 在 {薄弱点} 方面还需要继续加强，建议课后通过 {课后任务} 做同类巩固。',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: true,
    usageCount: 0,
    createdAt: '',
    updatedAt: ''
  },
  {
    id: 'builtin-8',
    name: '题型集训模板',
    type: '题型集训',
    scene: '题型集训',
    tone: '客观专业',
    length: '标准',
    audience: '家长',
    structure: ['题型方法', '错因', '能力提升'],
    content: '本节课重点训练 {题型名称}，主要方法是 {解题方法}。从课堂情况看，{学生姓名} 需要继续关注 {典型错因}，后续可以通过 {课后任务} 强化 {能力重点}。',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: true,
    usageCount: 0,
    createdAt: '',
    updatedAt: ''
  }
];

// ─── Mock Data for Preview ──────────────────────────────────────────────────
const MOCK_DATA = {
  '学生姓名': '小林',
  '年级': '八年级',
  '学科': '数学',
  '上课日期': '2026/06/12',
  '授课时段': '18:00-20:00',
  '教学板块': '教材同步',
  '本节课内容': '一次函数图像与性质',
  '课堂表现': '能跟随课堂思路完成主要练习',
  '掌握情况': '对基础概念掌握较好，但综合应用还需加强',
  '薄弱点': '审题时容易遗漏限制条件',
  '积极表现': '主动回答问题的频率有提升',
  '作业情况': '完成较好',
  '课后任务': '完成同类题巩固并整理错题',
  '改进建议': '先圈画关键词，再分步骤书写过程',
  '下节课重点': '二次函数图像平移',
  '专题名称': '函数综合',
  '训练目标': '掌握函数与方程的关系',
  '题型名称': '解答题',
  '解题方法': '画图辅助理解',
  '典型错因': '步骤跳跃导致结论不完整',
  '能力重点': '逻辑推理能力'
};

// ─── Draft generation map ───────────────────────────────────────────────────
const DRAFT_FRAGMENTS = {
  '课堂表现':    '今天在 {学科} 课堂中 {课堂表现}',
  '本节课内容':  '本节课主要学习 {本节课内容}',
  '掌握情况':    '{掌握情况}',
  '薄弱点':      '需要继续关注 {薄弱点}',
  '积极表现':    '在 {积极表现} 方面有明显进步',
  '作业情况':    '作业完成情况为 {作业情况}',
  '学习习惯':    '学习习惯方面，{学习习惯}',
  '课后建议':    '建议课后 {改进建议}',
  '家长配合':    '建议家长配合 {课后任务}',
  '下节课重点':  '下节课将重点 {下节课重点}',
  '鼓励收尾_warm':    '继续保持，会越来越好。',
  '鼓励收尾_neutral': '继续努力。'
};

const STRUCTURE_OPTIONS = [
  '课堂表现', '本节课内容', '掌握情况', '薄弱点', '积极表现',
  '作业情况', '学习习惯', '课后建议', '家长配合', '下节课重点'
];

const AVAILABLE_VARIABLES = Object.keys(MOCK_DATA);

const LENGTH_OPTIONS = ['简短', '标准', '详细'];

// ─── Helper utilities ───────────────────────────────────────────────────────

function genId() {
  return 'tpl_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
}

function now() {
  return new Date().toISOString();
}

function extractVariables(content) {
  var vars = [];
  var re = /\{([^}]+)\}/g;
  var m;
  while ((m = re.exec(content)) !== null) {
    if (vars.indexOf(m[1]) === -1) {
      vars.push(m[1]);
    }
  }
  return vars;
}

function ensureTemplateFields(tpl) {
  var defaults = {
    id: genId(),
    name: '',
    type: '',
    scene: '',
    tone: '',
    length: '标准',
    audience: '家长',
    structure: [],
    content: '',
    variables: [],
    isDefault: false,
    defaultFor: [],
    isBuiltIn: false,
    usageCount: 0,
    createdAt: now(),
    updatedAt: now()
  };
  var result = {};
  for (var k in defaults) {
    if (defaults.hasOwnProperty(k)) {
      result[k] = tpl.hasOwnProperty(k) ? tpl[k] : defaults[k];
    }
  }
  // Backward compat: old templates may only have name/type/content/isDefault
  if (!result.variables || !result.variables.length) {
    result.variables = extractVariables(result.content);
  }
  if (!result.defaultFor) result.defaultFor = [];
  if (!result.structure) result.structure = [];
  if (!result.createdAt) result.createdAt = now();
  if (!result.updatedAt) result.updatedAt = now();
  return result;
}

function deepCopy(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// ─── Page Definition ────────────────────────────────────────────────────────

Page({
  data: {
    templates: [],
    filtered: [],
    searchKey: '',
    filterType: '全部',
    filterScene: '全部',
    filterTone: '全部',
    filterAudience: '全部',
    showMyOnly: false,
    showDefaultOnly: false,
    sortBy: 'updated',

    typeOptions: ['全部', '课堂表现反馈', '作业反馈', '家长沟通', '进步表扬', '问题提醒', '专题突破', '题型集训', '学生反馈'],
    sceneOptions: ['全部', '通用课后', '进步明显', '需要督促', '阶段沟通', '作业讲评', '专题突破', '题型集训', '学生自查'],
    toneOptions: ['全部', '温和鼓励', '客观专业', '严谨细致', '亲切口语'],
    audienceOptions: ['全部', '家长', '学生', '老师自用'],

    structureOptions: STRUCTURE_OPTIONS,
    availableVariables: AVAILABLE_VARIABLES,
    lengthOptions: LENGTH_OPTIONS,

    showEditor: false,
    editingTemplate: null,
    editorStep: 1,
    editorForm: { name: '', type: '', scene: '', tone: '', length: '', audience: '', structure: [], content: '' },

    showPreview: false,
    previewTemplate: null,
    previewContent: '',

    showDefaultPicker: false,
    defaultTarget: null,
    defaultOptions: ['全局默认', '教材同步默认', '专题突破默认', '题型集训默认', '家长默认', '学生默认', '老师自用默认']
  },

  // ─── Lifecycle ──────────────────────────────────────────────────────────
  onLoad: function () {
    this.loadTemplates();
  },

  onShow: function () {
    this.loadTemplates();
  },

  // ─── Storage ────────────────────────────────────────────────────────────
  loadTemplates: function () {
    var that = this;
    try {
      var stored = storage.get(storage.KEYS.TEMPLATES);
      var list = [];
      if (stored && Array.isArray(stored) && stored.length > 0) {
        list = stored.map(function (t) { return ensureTemplateFields(t); });
        // Merge built-in templates that don't exist yet
        var ids = list.map(function (t) { return t.id; });
        BUILT_IN_TEMPLATES.forEach(function (bt) {
          if (ids.indexOf(bt.id) === -1) {
            list.push(deepCopy(bt));
          }
        });
      } else {
        // First time: init with built-ins
        list = deepCopy(BUILT_IN_TEMPLATES);
      }
      that.setData({ templates: list });
      that.saveTemplates(list);
      that.applyFilters();
    } catch (e) {
      console.error('loadTemplates error:', e);
      that.setData({ templates: deepCopy(BUILT_IN_TEMPLATES) });
      that.applyFilters();
    }
  },

  saveTemplates: function (list) {
    var arr = list || this.data.templates;
    try {
      storage.set(storage.KEYS.TEMPLATES, arr);
    } catch (e) {
      console.error('saveTemplates error:', e);
    }
  },

  // ─── Filtering & Sorting ────────────────────────────────────────────────
  applyFilters: function () {
    var d = this.data;
    var list = d.templates.slice();

    // searchKey
    if (d.searchKey) {
      var key = d.searchKey.toLowerCase();
      list = list.filter(function (t) {
        return (t.name && t.name.toLowerCase().indexOf(key) !== -1) ||
               (t.content && t.content.toLowerCase().indexOf(key) !== -1) ||
               (t.type && t.type.toLowerCase().indexOf(key) !== -1);
      });
    }

    // type
    if (d.filterType !== '全部') {
      list = list.filter(function (t) { return t.type === d.filterType; });
    }

    // scene
    if (d.filterScene !== '全部') {
      list = list.filter(function (t) { return t.scene === d.filterScene; });
    }

    // tone
    if (d.filterTone !== '全部') {
      list = list.filter(function (t) { return t.tone === d.filterTone; });
    }

    // audience
    if (d.filterAudience !== '全部') {
      list = list.filter(function (t) { return t.audience === d.filterAudience; });
    }

    // showMyOnly — custom templates only
    if (d.showMyOnly) {
      list = list.filter(function (t) { return !t.isBuiltIn; });
    }

    // showDefaultOnly
    if (d.showDefaultOnly) {
      list = list.filter(function (t) {
        return t.isDefault || (t.defaultFor && t.defaultFor.length > 0);
      });
    }

    // sort
    if (d.sortBy === 'updated') {
      list.sort(function (a, b) { return (b.updatedAt || '').localeCompare(a.updatedAt || ''); });
    } else if (d.sortBy === 'created') {
      list.sort(function (a, b) { return (b.createdAt || '').localeCompare(a.createdAt || ''); });
    } else if (d.sortBy === 'usage') {
      list.sort(function (a, b) { return (b.usageCount || 0) - (a.usageCount || 0); });
    } else if (d.sortBy === 'name') {
      list.sort(function (a, b) { return (a.name || '').localeCompare(b.name || ''); });
    }

    this.setData({ filtered: list });
  },

  // ─── Filter event handlers ──────────────────────────────────────────────
  onSearch: function (e) {
    this.setData({ searchKey: e.detail.value || '' });
    this.applyFilters();
  },

  onFilterType: function (e) {
    var idx = Number(e.detail.value);
    this.setData({ filterType: this.data.typeOptions[idx] });
    this.applyFilters();
  },

  onFilterScene: function (e) {
    var idx = Number(e.detail.value);
    this.setData({ filterScene: this.data.sceneOptions[idx] });
    this.applyFilters();
  },

  onFilterTone: function (e) {
    var idx = Number(e.detail.value);
    this.setData({ filterTone: this.data.toneOptions[idx] });
    this.applyFilters();
  },

  onFilterAudience: function (e) {
    var idx = Number(e.detail.value);
    this.setData({ filterAudience: this.data.audienceOptions[idx] });
    this.applyFilters();
  },

  onToggleMyOnly: function () {
    this.setData({ showMyOnly: !this.data.showMyOnly });
    this.applyFilters();
  },

  onToggleDefaultOnly: function () {
    this.setData({ showDefaultOnly: !this.data.showDefaultOnly });
    this.applyFilters();
  },

  onSortChange: function (e) {
    var idx = Number(e.detail.value);
    var options = ['updated', 'created', 'usage', 'name'];
    this.setData({ sortBy: options[idx] || 'updated' });
    this.applyFilters();
  },

  // ─── Template actions ───────────────────────────────────────────────────
  onUseTemplate: function (e) {
    var id = e.currentTarget.dataset.id;
    var tpl = this.data.templates.find(function (t) { return t.id === id; });
    if (!tpl) return;

    // Increment usage count
    var list = this.data.templates.map(function (t) {
      if (t.id === id) {
        t.usageCount = (t.usageCount || 0) + 1;
        t.updatedAt = now();
      }
      return t;
    });
    this.setData({ templates: list });
    this.saveTemplates(list);
    this.applyFilters();

    // Store current template for generation page
    try {
      storage.set('current_template', tpl);
    } catch (err) {
      console.error(err);
    }

    wx.showToast({ title: '已选择模板', icon: 'success' });
    // Navigate back if there's a pages stack
    var pages = getCurrentPages();
    if (pages.length > 1) {
      setTimeout(function () { wx.navigateBack(); }, 500);
    }
  },

  onPreviewTemplate: function (e) {
    var id = e.currentTarget.dataset.id;
    var tpl = this.data.templates.find(function (t) { return t.id === id; });
    if (!tpl) return;
    var rendered = this.renderPreview(tpl);
    this.setData({
      showPreview: true,
      previewTemplate: tpl,
      previewContent: rendered
    });
  },

  onSetDefault: function (e) {
    var id = e.currentTarget.dataset.id;
    this.setData({
      showDefaultPicker: true,
      defaultTarget: id
    });
  },

  onSelectDefault: function (e) {
    var idx = Number(e.detail.value);
    var label = this.data.defaultOptions[idx];
    var id = this.data.defaultTarget;
    if (!id || !label) {
      this.setData({ showDefaultPicker: false, defaultTarget: null });
      return;
    }

    var list = this.data.templates.map(function (t) {
      if (t.id === id) {
        if (!t.defaultFor) t.defaultFor = [];
        var pos = t.defaultFor.indexOf(label);
        if (pos === -1) {
          t.defaultFor.push(label);
        } else {
          t.defaultFor.splice(pos, 1);
        }
        t.isDefault = t.defaultFor.length > 0;
        t.updatedAt = now();
      }
      return t;
    });

    this.setData({
      templates: list,
      showDefaultPicker: false,
      defaultTarget: null
    });
    this.saveTemplates(list);
    this.applyFilters();

    var tpl = list.find(function (t) { return t.id === id; });
    wx.showToast({
      title: tpl && tpl.isDefault ? '已设为默认' : '已取消默认',
      icon: 'success'
    });
  },

  onCloseDefaultPicker: function () {
    this.setData({ showDefaultPicker: false, defaultTarget: null });
  },

  onCopyTemplate: function (e) {
    var id = e.currentTarget.dataset.id;
    var tpl = this.data.templates.find(function (t) { return t.id === id; });
    if (!tpl) return;

    var copy = deepCopy(tpl);
    copy.id = genId();
    copy.name = tpl.name + ' (副本)';
    copy.isBuiltIn = false;
    copy.isDefault = false;
    copy.defaultFor = [];
    copy.usageCount = 0;
    copy.createdAt = now();
    copy.updatedAt = now();

    var list = this.data.templates.concat([copy]);
    this.setData({ templates: list });
    this.saveTemplates(list);
    this.applyFilters();

    wx.showToast({ title: '已复制模板', icon: 'success' });
  },

  onEditTemplate: function (e) {
    var id = e.currentTarget.dataset.id;
    var tpl = this.data.templates.find(function (t) { return t.id === id; });
    if (!tpl) return;

    // Built-in: copy first then edit
    if (tpl.isBuiltIn) {
      wx.showModal({
        title: '提示',
        content: '内置模板不能直接编辑，是否复制后编辑？',
        success: (res) => {
          if (res.confirm) {
            var copy = deepCopy(tpl);
            copy.id = genId();
            copy.name = tpl.name + ' (副本)';
            copy.isBuiltIn = false;
            copy.isDefault = false;
            copy.defaultFor = [];
            copy.usageCount = 0;
            copy.createdAt = now();
            copy.updatedAt = now();

            var list = this.data.templates.concat([copy]);
            this.setData({ templates: list });
            this.saveTemplates(list);
            this.applyFilters();
            this._openEditor(copy);
          }
        }
      });
      return;
    }

    this._openEditor(tpl);
  },

  _openEditor: function (tpl) {
    this.setData({
      showEditor: true,
      editingTemplate: tpl,
      editorStep: 1,
      editorForm: {
        name: tpl.name || '',
        type: tpl.type || '',
        scene: tpl.scene || '',
        tone: tpl.tone || '',
        length: tpl.length || '标准',
        audience: tpl.audience || '家长',
        structure: (tpl.structure || []).slice(),
        content: tpl.content || ''
      }
    });
  },

  onDeleteTemplate: function (e) {
    var id = e.currentTarget.dataset.id;
    var tpl = this.data.templates.find(function (t) { return t.id === id; });
    if (!tpl) return;
    if (tpl.isBuiltIn) {
      wx.showToast({ title: '内置模板不能删除', icon: 'none' });
      return;
    }

    var that = this;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除模板「' + tpl.name + '」吗？此操作不可撤销。',
      confirmColor: '#e74c3c',
      success: function (res) {
        if (res.confirm) {
          var list = that.data.templates.filter(function (t) { return t.id !== id; });
          that.setData({ templates: list });
          that.saveTemplates(list);
          that.applyFilters();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      }
    });
  },

  onAddTemplate: function () {
    this.setData({
      showEditor: true,
      editingTemplate: null,
      editorStep: 1,
      editorForm: {
        name: '',
        type: '',
        scene: '',
        tone: '',
        length: '标准',
        audience: '家长',
        structure: [],
        content: ''
      }
    });
  },

  // ─── Editor methods ─────────────────────────────────────────────────────
  onEditorInput: function (e) {
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var update = {};
    update['editorForm.' + field] = e.detail.value;
    this.setData(update);
  },

  onEditorSelectType: function (e) {
    var idx = Number(e.detail.value);
    this.setData({ 'editorForm.type': this.data.typeOptions[idx] || '' });
  },

  onEditorSelectScene: function (e) {
    var idx = Number(e.detail.value);
    this.setData({ 'editorForm.scene': this.data.sceneOptions[idx] || '' });
  },

  onEditorSelectTone: function (e) {
    var idx = Number(e.detail.value);
    this.setData({ 'editorForm.tone': this.data.toneOptions[idx] || '' });
  },

  onEditorSelectLength: function (e) {
    var idx = Number(e.detail.value);
    this.setData({ 'editorForm.length': LENGTH_OPTIONS[idx] || '标准' });
  },

  onEditorSelectAudience: function (e) {
    var idx = Number(e.detail.value);
    var opts = ['家长', '学生', '老师自用'];
    this.setData({ 'editorForm.audience': opts[idx] || '家长' });
  },

  onEditorToggleStructure: function (e) {
    var item = e.currentTarget.dataset.item;
    if (!item) return;
    var list = (this.data.editorForm.structure || []).slice();
    var pos = list.indexOf(item);
    if (pos === -1) {
      list.push(item);
    } else {
      list.splice(pos, 1);
    }
    this.setData({ 'editorForm.structure': list });
  },

  onEditorNextStep: function () {
    if (this.data.editorStep < 3) {
      this.setData({ editorStep: this.data.editorStep + 1 });
    }
  },

  onEditorPrevStep: function () {
    if (this.data.editorStep > 1) {
      this.setData({ editorStep: this.data.editorStep - 1 });
    }
  },

  onEditorGenerateDraft: function () {
    var form = this.data.editorForm;
    var draft = this.generateDraft(form.structure, form.tone, form.audience);
    this.setData({ 'editorForm.content': draft });
    wx.showToast({ title: '已生成草稿', icon: 'success' });
  },

  onEditorInsertVariable: function (e) {
    var variable = e.currentTarget.dataset.variable;
    if (!variable) return;
    var current = this.data.editorForm.content || '';
    this.setData({ 'editorForm.content': current + '{' + variable + '}' });
  },

  onSaveTemplate: function () {
    var form = this.data.editorForm;
    var validation = this.validateTemplate(form);
    if (!validation.valid) {
      wx.showModal({ title: '请检查', content: validation.message, showCancel: false });
      return;
    }

    var templates = this.data.templates.slice();
    var editing = this.data.editingTemplate;
    var timestamp = now();

    if (editing) {
      // Update existing
      templates = templates.map(function (t) {
        if (t.id === editing.id) {
          t.name = form.name;
          t.type = form.type;
          t.scene = form.scene;
          t.tone = form.tone;
          t.length = form.length;
          t.audience = form.audience;
          t.structure = form.structure.slice();
          t.content = form.content;
          t.variables = extractVariables(form.content);
          t.updatedAt = timestamp;
        }
        return t;
      });
    } else {
      // Create new
      var newTpl = {
        id: genId(),
        name: form.name,
        type: form.type,
        scene: form.scene,
        tone: form.tone,
        length: form.length,
        audience: form.audience,
        structure: form.structure.slice(),
        content: form.content,
        variables: extractVariables(form.content),
        isDefault: false,
        defaultFor: [],
        isBuiltIn: false,
        usageCount: 0,
        createdAt: timestamp,
        updatedAt: timestamp
      };
      templates.push(newTpl);
    }

    this.setData({
      templates: templates,
      showEditor: false,
      editingTemplate: null,
      editorStep: 1,
      editorForm: { name: '', type: '', scene: '', tone: '', length: '', audience: '', structure: [], content: '' }
    });
    this.saveTemplates(templates);
    this.applyFilters();

    wx.showToast({ title: editing ? '已更新' : '已保存', icon: 'success' });
  },

  onCloseEditor: function () {
    this.setData({
      showEditor: false,
      editingTemplate: null,
      editorStep: 1,
      editorForm: { name: '', type: '', scene: '', tone: '', length: '', audience: '', structure: [], content: '' }
    });
  },

  // ─── Preview ────────────────────────────────────────────────────────────
  onClosePreview: function () {
    this.setData({ showPreview: false, previewTemplate: null, previewContent: '' });
  },

  renderPreview: function (template) {
    if (!template || !template.content) return '';
    var content = template.content;
    var mock = this.getMockData();
    return content.replace(/\{([^}]+)\}/g, function (match, key) {
      return mock.hasOwnProperty(key) ? mock[key] : match;
    });
  },

  getMockData: function () {
    return deepCopy(MOCK_DATA);
  },

  // ─── Draft Generation ───────────────────────────────────────────────────
  generateDraft: function (structure, tone, audience) {
    if (!structure || !structure.length) return '';

    var parts = [];
    var isStudent = audience === '学生';

    structure.forEach(function (item) {
      if (item === '课堂表现') {
        parts.push(DRAFT_FRAGMENTS['课堂表现']);
      } else if (item === '本节课内容') {
        parts.push(DRAFT_FRAGMENTS['本节课内容']);
      } else if (item === '掌握情况') {
        parts.push(DRAFT_FRAGMENTS['掌握情况']);
      } else if (item === '薄弱点') {
        parts.push(DRAFT_FRAGMENTS['薄弱点']);
      } else if (item === '积极表现') {
        parts.push(DRAFT_FRAGMENTS['积极表现']);
      } else if (item === '作业情况') {
        parts.push(DRAFT_FRAGMENTS['作业情况']);
      } else if (item === '学习习惯') {
        parts.push(DRAFT_FRAGMENTS['学习习惯']);
      } else if (item === '课后建议') {
        parts.push(DRAFT_FRAGMENTS['课后建议']);
      } else if (item === '家长配合') {
        parts.push(DRAFT_FRAGMENTS['家长配合']);
      } else if (item === '下节课重点') {
        parts.push(DRAFT_FRAGMENTS['下节课重点']);
      }
    });

    // Add greeting
    var greeting = isStudent ? '{学生姓名}同学，' : '{学生姓名} ';
    parts.unshift(greeting);

    // Add closing
    var isWarm = tone === '温和鼓励' || tone === '亲切口语';
    parts.push(isWarm ? DRAFT_FRAGMENTS['鼓励收尾_warm'] : DRAFT_FRAGMENTS['鼓励收尾_neutral']);

    return parts.join('。').replace(/。。/g, '。');
  },

  // ─── Validation ─────────────────────────────────────────────────────────
  validateTemplate: function (form) {
    if (!form.name || !form.name.trim()) {
      return { valid: false, message: '请输入模板名称' };
    }
    if (!form.content || !form.content.trim()) {
      return { valid: false, message: '请输入模板内容' };
    }

    // Warn on unknown variables
    var vars = extractVariables(form.content);
    var unknown = vars.filter(function (v) {
      return AVAILABLE_VARIABLES.indexOf(v) === -1;
    });

    if (unknown.length > 0) {
      return {
        valid: true,
        warning: true,
        message: '包含未识别的变量: ' + unknown.join(', ') + '，生成时可能无法自动替换。'
      };
    }

    return { valid: true };
  },

  // ─── Public API ─────────────────────────────────────────────────────────
  getCurrentTemplate: function () {
    try {
      return storage.get('current_template') || null;
    } catch (e) {
      return null;
    }
  }
});
