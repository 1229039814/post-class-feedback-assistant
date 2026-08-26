const storage = require('../../utils/storage');

const gradeMap = {
  '小学': ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'],
  '初中': ['初一', '初二', '初三'],
  '高中': ['高一', '高二', '高三']
};

const SUBJECT_TOPICS = {
  '数学': ['一元一次方程', '一元一次不等式', '一次函数', '二次函数', '三角形', '平行四边形', '圆', '概率初步'],
  '语文': ['现代文阅读', '文言文阅读', '古诗词赏析', '作文审题', '说明文阅读', '议论文阅读', '名著阅读'],
  '英语': ['词汇', '语法', '阅读理解', '完形填空', '写作', '听力', '口语表达'],
  '物理': ['力与运动', '压强', '浮力', '电路', '欧姆定律', '功和能', '光学'],
  '化学': ['物质构成', '化学方程式', '酸碱盐', '溶液', '金属', '实验探究'],
  'default': ['基础巩固', '方法归纳', '综合运用', '错题订正', '变式训练']
};

const LESSON_OPTIONS = {
  textbook: {
    versions: ['人教版', '北师大版', '苏教版', '沪教版', '部编版', '校本教材'],
    volumes: ['上册', '下册', '必修', '选择性必修', '第一学期', '第二学期'],
    chapters: ['第一单元', '第二单元', '第三单元', '第四单元', '期中复习', '期末复习'],
    knowledgePoints: ['概念理解', '公式应用', '方法归纳', '例题讲解', '变式训练', '错题订正', '综合运用'],
    classFocus: ['理解核心概念', '掌握解题步骤', '规范书写过程', '提升审题能力', '建立知识联系', '提高运算准确率', '强化表达逻辑'],
    commonMistakes: ['概念混淆', '审题不细', '步骤遗漏', '计算错误', '公式使用不熟', '书写不规范', '思路能说但写不全'],
    homeworkType: ['课本习题', '同步练习', '错题整理', '背诵记忆', '阅读训练', '写作练习', '计算巩固', '预习任务']
  },
  topic: {
    names: ['基础巩固', '易错突破', '压轴提升', '阅读理解', '写作表达', '计算专项', '实验探究', '综合应用'],
    relatedKnowledge: ['概念辨析', '方法迁移', '模型建立', '题意分析', '过程表达', '计算准确', '逻辑推理'],
    trainingGoal: ['补齐基础漏洞', '掌握常见方法', '提高做题速度', '降低重复错误', '提升综合分析', '规范答题过程', '建立解题模板'],
    typicalProblems: ['选择题', '填空题', '解答题', '阅读题', '作文题', '实验题', '综合题', '压轴题'],
    weakPoints: ['基础概念不稳', '方法记忆不牢', '审题容易遗漏', '思路不够完整', '表达不够规范', '计算准确率不足', '迁移能力不足'],
    consolidationAdvice: ['复盘课堂例题', '整理错题原因', '完成同类变式', '背诵核心知识', '限时训练一组', '口头复述思路', '补做基础题']
  },
  questionType: {
    names: ['选择题', '填空题', '解答题', '阅读理解', '完形填空', '作文', '实验探究', '综合应用题', '压轴题'],
    trainingContent: ['审题定位', '信息提取', '方法选择', '步骤书写', '结果检验', '时间控制', '错因分析'],
    solvingMethods: ['圈画关键词', '建立等量关系', '画图辅助', '分类讨论', '代入验证', '逆向思考', '分步拆解', '模板化表达'],
    typicalMistakes: ['看错条件', '漏掉限制', '计算失误', '方法选错', '步骤跳跃', '结论不完整', '表达不规范', '时间分配不合理'],
    abilityFocus: ['审题能力', '计算能力', '表达能力', '迁移能力', '归纳能力', '逻辑推理', '阅读理解', '耐心检查'],
    homeworkType: ['同类题巩固', '错题重做', '限时训练', '方法复述', '步骤规范练习', '变式题训练', '基础题补做']
  }
};

Page({
  data: {
    studentName: '',
    classDate: '',
    classTime: '',
    stageList: ['小学', '初中', '高中'],
    stageIndex: -1,
    gradeList: [],
    gradeIndex: -1,
    subject: '',
    modules: [
      { title: '教材同步', desc: '单元知识点、课中重难点、随堂习题' },
      { title: '专题突破', desc: '模块重难点、易错题、高频考点、专项题型' },
      { title: '题型集训', desc: '选择、填空、解答、实验、阅读等题型训练' }
    ],
    selectedModule: -1,
    lessonContent: {
      supplement: '',
      textbook: {
        version: '', volume: '', chapter: '', lessonTitle: '',
        knowledgePoints: [], classFocus: [], commonMistakes: [], homeworkType: []
      },
      topic: {
        topicName: '', relatedKnowledge: [], trainingGoal: [],
        typicalProblems: [], weakPoints: [], consolidationAdvice: []
      },
      questionType: {
        questionTypeName: '', trainingContent: [], solvingMethods: [],
        typicalMistakes: [], abilityFocus: [], homeworkType: []
      },
      custom: { textbookOther: '', topicOther: '', questionTypeOther: '' }
    },
    lessonError: '',
    lessonOptions: LESSON_OPTIONS,
    subjectTopics: SUBJECT_TOPICS['default'],
    lessonSummary: '',
    showTextbookOther: false,
    showTopicOther: false,
    showQuestionTypeOther: false,
    performanceDimensions: [
      { dimension: '掌握情况', options: ['掌握扎实', '基本掌握', '需要巩固'], selected: '掌握扎实' },
      { dimension: '成绩等级', options: ['优秀', '良好', '一般'], selected: '优秀' },
      { dimension: '课堂状态', options: ['专注积极', '状态稳定', '偶尔分神'], selected: '专注积极' },
      { dimension: '作业情况', options: ['完成较好', '部分错误', '需督促'], selected: '完成较好' },
      { dimension: '课堂参与', options: ['主动回应', '跟随思路', '需要带动'], selected: '主动回应' },
      { dimension: '学习习惯', options: ['步骤规范', '细节需稳', '审题需慢'], selected: '步骤规范' }
    ],
    feedbackResult: '',
    loading: false,
    errorMsg: '',
    formProgress: 0,
    // Template integration
    currentTemplate: null,
    showTemplatePicker: false,
    templates: []
  },

  onShow() {
    this.loadTemplates();
    this.updateProgress();
  },

  // --- Template methods ---

  loadTemplates() {
    const templates = storage.get(storage.KEYS.TEMPLATES, []);
    const settings = storage.get(storage.KEYS.SETTINGS, {});
    let defaultTemplate = null;

    // Find the global default template
    if (settings.defaultTemplateId) {
      defaultTemplate = templates.find(t => t.id === settings.defaultTemplateId) || null;
    }
    // If no global default, pick first one with isDefault flag
    if (!defaultTemplate) {
      defaultTemplate = templates.find(t => t.isDefault) || null;
    }

    this.setData({
      templates: templates,
      currentTemplate: this.data.currentTemplate || defaultTemplate
    });
  },

  onSelectTemplate(e) {
    const id = e.currentTarget.dataset.id;
    const tpl = this.data.templates.find(t => t.id === id) || null;
    this.setData({ currentTemplate: tpl, showTemplatePicker: false });
  },

  onShowTemplatePicker() {
    this.setData({ showTemplatePicker: true });
  },

  onCloseTemplatePicker() {
    this.setData({ showTemplatePicker: false });
  },

  /**
   * Get effective template with priority:
   * user selected > teaching block default > global default > null
   */
  getEffectiveTemplate() {
    // 1. User explicitly selected a template this session
    if (this.data.currentTemplate) return this.data.currentTemplate;

    // 2. Teaching block default (if module-specific template exists)
    const { selectedModule, subject } = this.data;
    if (selectedModule >= 0) {
      const moduleTitle = this.data.modules[selectedModule].title;
      const blockDefault = this.data.templates.find(t =>
        t.isDefault && t.teachingBlock === moduleTitle
      );
      if (blockDefault) return blockDefault;
    }

    // 3. Global default
    const settings = storage.get(storage.KEYS.SETTINGS, {});
    if (settings.defaultTemplateId) {
      const globalDefault = this.data.templates.find(t => t.id === settings.defaultTemplateId);
      if (globalDefault) return globalDefault;
    }
    const anyDefault = this.data.templates.find(t => t.isDefault);
    if (anyDefault) return anyDefault;

    // 4. No template
    return null;
  },

  // --- Existing methods ---

  updateProgress() {
    const { studentName, classDate, classTime, stageIndex, gradeIndex, subject } = this.data;
    let count = 0;
    if (studentName) count++;
    if (classDate) count++;
    if (classTime) count++;
    if (stageIndex >= 0) count++;
    if (gradeIndex >= 0) count++;
    if (subject) count++;
    this.setData({ formProgress: count });
  },

  onInputStudentName(e) {
    this.setData({ studentName: e.detail.value });
    this.updateProgress();
  },

  onInputClassTime(e) {
    this.setData({ classTime: e.detail.value });
    this.updateProgress();
  },

  onInputSubject(e) {
    const subject = e.detail.value;
    const topics = SUBJECT_TOPICS[subject] || SUBJECT_TOPICS['default'];
    this.setData({ subject: subject, subjectTopics: topics });
    this.updateProgress();
  },

  onPickDate(e) {
    this.setData({ classDate: e.detail.value });
    this.updateProgress();
  },

  onPickStage(e) {
    const idx = Number(e.detail.value);
    const stage = this.data.stageList[idx];
    this.setData({ stageIndex: idx, gradeList: gradeMap[stage] || [], gradeIndex: -1 });
    this.updateProgress();
  },

  onPickGrade(e) {
    this.setData({ gradeIndex: Number(e.detail.value) });
    this.updateProgress();
  },

  onPickModule(e) {
    const idx = Number(e.currentTarget.dataset.index);
    this.setData({ selectedModule: this.data.selectedModule === idx ? -1 : idx });
    this.updateLessonSummary();
  },

  // --- lessonContent handlers ---

  getSubjectTopics() {
    const subject = this.data.subject;
    return SUBJECT_TOPICS[subject] || SUBJECT_TOPICS['default'];
  },

  onInputSupplement(e) {
    this.setData({ 'lessonContent.supplement': e.detail.value });
    this.updateLessonSummary();
  },

  onSelectSingle(e) {
    const { section, field, value } = e.currentTarget.dataset;
    const current = this.data.lessonContent[section][field];
    const newValue = current === value ? '' : value;
    this.setData({ [`lessonContent.${section}.${field}`]: newValue });
    this.updateLessonSummary();
  },

  onSelectMulti(e) {
    const { section, field, value } = e.currentTarget.dataset;
    const arr = this.data.lessonContent[section][field];
    const newArr = arr.indexOf(value) >= 0 ? arr.filter(v => v !== value) : arr.concat(value);
    this.setData({ [`lessonContent.${section}.${field}`]: newArr });
    this.updateLessonSummary();
  },

  onSelectTopicName(e) {
    const value = e.currentTarget.dataset.value;
    const current = this.data.lessonContent.topic.topicName;
    this.setData({ 'lessonContent.topic.topicName': current === value ? '' : value });
    this.updateLessonSummary();
  },

  onSelectQuestionTypeName(e) {
    const value = e.currentTarget.dataset.value;
    const current = this.data.lessonContent.questionType.questionTypeName;
    this.setData({ 'lessonContent.questionType.questionTypeName': current === value ? '' : value });
    this.updateLessonSummary();
  },

  onInputCustom(e) {
    const which = e.currentTarget.dataset.which;
    this.setData({ [`lessonContent.custom.${which}`]: e.detail.value });
  },

  toggleOtherInput(e) {
    const which = e.currentTarget.dataset.which;
    if (which === 'textbookOther') {
      this.setData({ showTextbookOther: !this.data.showTextbookOther });
    } else if (which === 'topicOther') {
      this.setData({ showTopicOther: !this.data.showTopicOther });
    } else if (which === 'questionTypeOther') {
      this.setData({ showQuestionTypeOther: !this.data.showQuestionTypeOther });
    }
  },

  clearCurrentModule() {
    const { selectedModule } = this.data;
    if (selectedModule < 0) return;
    const moduleKeys = { 0: 'textbook', 1: 'topic', 2: 'questionType' };
    const key = moduleKeys[selectedModule];
    if (!key) return;

    wx.showModal({
      title: '确认清空',
      content: '确定要清空当前模块已选内容吗？',
      success: (res) => {
        if (res.confirm) {
          const lc = this.data.lessonContent;
          const emptySection = {};
          Object.keys(lc[key]).forEach(k => {
            emptySection[k] = Array.isArray(lc[key][k]) ? [] : '';
          });
          this.setData({
            [`lessonContent.${key}`]: emptySection,
            lessonError: ''
          });
          if (key === 'textbook') this.setData({ showTextbookOther: false });
          if (key === 'topic') this.setData({ showTopicOther: false });
          if (key === 'questionType') this.setData({ showQuestionTypeOther: false });
          this.updateLessonSummary();
        }
      }
    });
  },

  getLessonSummary() {
    const { selectedModule, lessonContent: lc } = this.data;
    if (selectedModule < 0) return '';
    const parts = [];
    if (selectedModule === 0) {
      if (lc.textbook.version) parts.push(lc.textbook.version);
      if (lc.textbook.volume) parts.push(lc.textbook.volume);
      if (lc.textbook.chapter) parts.push(lc.textbook.chapter);
      if (lc.textbook.lessonTitle) parts.push(lc.textbook.lessonTitle);
      if (lc.textbook.knowledgePoints.length) parts.push(lc.textbook.knowledgePoints.join('/'));
      if (lc.textbook.classFocus.length) parts.push(lc.textbook.classFocus.join('/'));
      if (lc.textbook.commonMistakes.length) parts.push(lc.textbook.commonMistakes.join('/'));
      if (lc.textbook.homeworkType.length) parts.push(lc.textbook.homeworkType.join('/'));
      if (lc.custom.textbookOther) parts.push(lc.custom.textbookOther);
    } else if (selectedModule === 1) {
      if (lc.topic.topicName) parts.push(lc.topic.topicName);
      if (lc.topic.relatedKnowledge.length) parts.push(lc.topic.relatedKnowledge.join('/'));
      if (lc.topic.trainingGoal.length) parts.push(lc.topic.trainingGoal.join('/'));
      if (lc.topic.typicalProblems.length) parts.push(lc.topic.typicalProblems.join('/'));
      if (lc.topic.weakPoints.length) parts.push(lc.topic.weakPoints.join('/'));
      if (lc.topic.consolidationAdvice.length) parts.push(lc.topic.consolidationAdvice.join('/'));
      if (lc.custom.topicOther) parts.push(lc.custom.topicOther);
    } else if (selectedModule === 2) {
      if (lc.questionType.questionTypeName) parts.push(lc.questionType.questionTypeName);
      if (lc.questionType.trainingContent.length) parts.push(lc.questionType.trainingContent.join('/'));
      if (lc.questionType.solvingMethods.length) parts.push(lc.questionType.solvingMethods.join('/'));
      if (lc.questionType.typicalMistakes.length) parts.push(lc.questionType.typicalMistakes.join('/'));
      if (lc.questionType.abilityFocus.length) parts.push(lc.questionType.abilityFocus.join('/'));
      if (lc.questionType.homeworkType.length) parts.push(lc.questionType.homeworkType.join('/'));
      if (lc.custom.questionTypeOther) parts.push(lc.custom.questionTypeOther);
    }
    return parts.join('、') || '';
  },

  updateLessonSummary() {
    const summary = this.getLessonSummary();
    this.setData({ lessonSummary: summary });
  },

  validateLessonContent() {
    const { lessonContent: lc, selectedModule } = this.data;

    // supplement alone is enough
    if (lc.supplement && lc.supplement.trim()) {
      return true;
    }

    // any custom field non-empty
    if ((lc.custom.textbookOther && lc.custom.textbookOther.trim()) ||
        (lc.custom.topicOther && lc.custom.topicOther.trim()) ||
        (lc.custom.questionTypeOther && lc.custom.questionTypeOther.trim())) {
      return true;
    }

    // count filled fields for current module
    let count = 0;
    if (selectedModule === 0) {
      const tb = lc.textbook;
      if (tb.version) count++;
      if (tb.volume) count++;
      if (tb.chapter) count++;
      if (tb.lessonTitle) count++;
      count += tb.knowledgePoints.length;
      count += tb.classFocus.length;
      count += tb.commonMistakes.length;
      count += tb.homeworkType.length;
    } else if (selectedModule === 1) {
      const tp = lc.topic;
      if (tp.topicName) count++;
      count += tp.relatedKnowledge.length;
      count += tp.trainingGoal.length;
      count += tp.typicalProblems.length;
      count += tp.weakPoints.length;
      count += tp.consolidationAdvice.length;
    } else if (selectedModule === 2) {
      const qt = lc.questionType;
      if (qt.questionTypeName) count++;
      count += qt.trainingContent.length;
      count += qt.solvingMethods.length;
      count += qt.typicalMistakes.length;
      count += qt.abilityFocus.length;
      count += qt.homeworkType.length;
    }

    return count >= 3;
  },

  resetForm() {
    this.setData({
      studentName: '',
      classDate: '',
      classTime: '',
      stageIndex: -1,
      gradeList: [],
      gradeIndex: -1,
      subject: '',
      selectedModule: -1,
      lessonContent: {
        supplement: '',
        textbook: {
          version: '', volume: '', chapter: '', lessonTitle: '',
          knowledgePoints: [], classFocus: [], commonMistakes: [], homeworkType: []
        },
        topic: {
          topicName: '', relatedKnowledge: [], trainingGoal: [],
          typicalProblems: [], weakPoints: [], consolidationAdvice: []
        },
        questionType: {
          questionTypeName: '', trainingContent: [], solvingMethods: [],
          typicalMistakes: [], abilityFocus: [], homeworkType: []
        },
        custom: { textbookOther: '', topicOther: '', questionTypeOther: '' }
      },
      lessonError: '',
      showTextbookOther: false,
      showTopicOther: false,
      showQuestionTypeOther: false,
      formProgress: 0
    });
  },

  onSelectPerformance(e) {
    const { dimension, value } = e.detail;
    const dimensions = this.data.performanceDimensions.map(d => {
      if (d.dimension === dimension) return { ...d, selected: value };
      return d;
    });
    this.setData({ performanceDimensions: dimensions });
  },

  // 本地生成反馈（降级方案）
  localGenerateFeedback(params) {
    const { studentName, classDate, classTime, module, subject, performance } = params;
    const lc = params.lessonContent || {};
    const template = params.template || null;
    const perf = performance;

    // If template is available, use template.content as structure guide
    if (template && template.content) {
      return this._generateFromTemplate(template, params);
    }

    const masteryMap = {
      '掌握扎实': '基础扎实，掌握到位',
      '基本掌握': '基本掌握，还有提升空间',
      '需要巩固': '需要加强巩固'
    };
    const statusMap = {
      '专注积极': '进入状态快，注意力集中，积极参与互动',
      '状态稳定': '状态稳定，能跟随课堂节奏',
      '偶尔分神': '偶尔需要提醒，整体能跟上'
    };
    const homeworkMap = {
      '完成较好': '作业完成质量较高',
      '部分错误': '作业有部分错误，需要针对性纠正',
      '需督促': '作业需要家长督促完成'
    };

    // Build content description based on module
    let contentDesc = '';

    if (module === '教材同步') {
      const tb = lc.textbook || {};
      const parts = [];
      if (tb.version) parts.push('使用' + tb.version + '教材');
      if (tb.volume) parts.push(tb.volume);
      if (tb.chapter) parts.push('讲授' + tb.chapter);
      if (tb.lessonTitle) parts.push(tb.lessonTitle);
      contentDesc = parts.join('，');
      if (tb.knowledgePoints && tb.knowledgePoints.length) {
        contentDesc += '。知识点包括' + tb.knowledgePoints.join('、');
      }
      if (tb.classFocus && tb.classFocus.length) {
        contentDesc += '。课堂重点是' + tb.classFocus.join('、');
      }
      if (tb.commonMistakes && tb.commonMistakes.length) {
        contentDesc += '。学生易错点：' + tb.commonMistakes.join('、');
      }
      if (tb.homeworkType && tb.homeworkType.length) {
        contentDesc += '。课后作业类型：' + tb.homeworkType.join('、');
      }
      if (lc.custom && lc.custom.textbookOther) {
        contentDesc += '。补充说明：' + lc.custom.textbookOther;
      }
    } else if (module === '专题突破') {
      const tp = lc.topic || {};
      const parts = [];
      if (tp.topicName) parts.push('本次专题为' + tp.topicName);
      if (tp.relatedKnowledge && tp.relatedKnowledge.length) {
        parts.push('关联知识点' + tp.relatedKnowledge.join('、'));
      }
      if (tp.trainingGoal && tp.trainingGoal.length) {
        parts.push('训练目标：' + tp.trainingGoal.join('、'));
      }
      if (tp.typicalProblems && tp.typicalProblems.length) {
        parts.push('典型题型：' + tp.typicalProblems.join('、'));
      }
      if (tp.weakPoints && tp.weakPoints.length) {
        parts.push('学生薄弱点：' + tp.weakPoints.join('、'));
      }
      if (tp.consolidationAdvice && tp.consolidationAdvice.length) {
        parts.push('巩固建议：' + tp.consolidationAdvice.join('、'));
      }
      contentDesc = parts.join('。');
      if (lc.custom && lc.custom.topicOther) {
        contentDesc += '。补充说明：' + lc.custom.topicOther;
      }
    } else if (module === '题型集训') {
      const qt = lc.questionType || {};
      const parts = [];
      if (qt.questionTypeName) parts.push('本次题型训练为' + qt.questionTypeName);
      if (qt.trainingContent && qt.trainingContent.length) {
        parts.push('训练内容' + qt.trainingContent.join('、'));
      }
      if (qt.solvingMethods && qt.solvingMethods.length) {
        parts.push('解题方法：' + qt.solvingMethods.join('、'));
      }
      if (qt.typicalMistakes && qt.typicalMistakes.length) {
        parts.push('典型错因：' + qt.typicalMistakes.join('、'));
      }
      if (qt.abilityFocus && qt.abilityFocus.length) {
        parts.push('需强化能力：' + qt.abilityFocus.join('、'));
      }
      if (qt.homeworkType && qt.homeworkType.length) {
        parts.push('课后任务：' + qt.homeworkType.join('、'));
      }
      contentDesc = parts.join('。');
      if (lc.custom && lc.custom.questionTypeOther) {
        contentDesc += '。补充说明：' + lc.custom.questionTypeOther;
      }
    }

    if (lc.supplement && lc.supplement.trim()) {
      contentDesc = lc.supplement.trim() + (contentDesc ? '。' + contentDesc : '');
    }

    if (!contentDesc) {
      contentDesc = module + '相关内容';
    }

    // Build homework suggestion
    let homeworkSuggestion = '建议孩子整理本节课知识要点，标注易错点；家长可以抽查孩子对重点内容的理解情况，帮助强化记忆。';
    if (module === '教材同步') {
      const tb = lc.textbook || {};
      if (tb.homeworkType && tb.homeworkType.length) {
        homeworkSuggestion = '本次作业：' + tb.homeworkType.join('、') + '。建议孩子认真完成并整理本节课知识要点，标注易错点。';
      }
    } else if (module === '专题突破') {
      const tp = lc.topic || {};
      if (tp.consolidationAdvice && tp.consolidationAdvice.length) {
        homeworkSuggestion = '巩固建议：' + tp.consolidationAdvice.join('、') + '。建议家长关注孩子落实情况。';
      }
    } else if (module === '题型集训') {
      const qt = lc.questionType || {};
      if (qt.homeworkType && qt.homeworkType.length) {
        homeworkSuggestion = '课后任务：' + qt.homeworkType.join('、') + '。建议针对性练习，巩固提升。';
      }
    }

    const feedback = subject + ' 课程课堂反馈\n' + classDate + ' ' + classTime + '\n\n' +
      '①上课内容⭐\n今天' + studentName + '主要学习：' + contentDesc + '。本节课以' + module + '为主，' +
      (masteryMap[perf['掌握情况']] || '整体表现良好') + '。\n\n' +
      '②课程反馈⭐\n孩子今天' + (statusMap[perf['课堂状态']] || '状态稳定') + '。' +
      (homeworkMap[perf['作业情况']] || '作业完成较好') +
      (perf['课堂参与'] === '主动回应' ? '互动时愿意主动表达自己的想法。' : '能跟随课堂思路。') +
      '下一步重点放在巩固提升上，确保知识点掌握扎实。\n\n' +
      '③课后作业⭐\n' + homeworkSuggestion;

    return feedback;
  },

  /**
   * Generate feedback from template content, replacing variables
   */
  _generateFromTemplate(template, params) {
    const { studentName, classDate, classTime, module, subject, grade, stage, performance } = params;
    const lc = params.lessonContent || {};
    const perf = performance;

    const masteryMap = {
      '掌握扎实': '基础扎实，掌握到位',
      '基本掌握': '基本掌握，还有提升空间',
      '需要巩固': '需要加强巩固'
    };
    const statusMap = {
      '专注积极': '进入状态快，注意力集中，积极参与互动',
      '状态稳定': '状态稳定，能跟随课堂节奏',
      '偶尔分神': '偶尔需要提醒，整体能跟上'
    };
    const homeworkMap = {
      '完成较好': '作业完成质量较高',
      '部分错误': '作业有部分错误，需要针对性纠正',
      '需督促': '作业需要家长督促完成'
    };

    // Build content description from lesson content
    const contentDesc = this.getLessonSummary() || (module + '相关内容');

    // Build variables map
    const variables = {
      '{{学生姓名}}': studentName,
      '{{studentName}}': studentName,
      '{{日期}}': classDate,
      '{{classDate}}': classDate,
      '{{时间}}': classTime,
      '{{classTime}}': classTime,
      '{{学科}}': subject,
      '{{subject}}': subject,
      '{{年级}}': grade,
      '{{grade}}': grade,
      '{{学段}}': stage,
      '{{stage}}': stage,
      '{{教学板块}}': module,
      '{{module}}': module,
      '{{课程内容}}': contentDesc,
      '{{lessonContent}}': contentDesc,
      '{{掌握情况}}': masteryMap[perf['掌握情况']] || '整体表现良好',
      '{{mastery}}': masteryMap[perf['掌握情况']] || '整体表现良好',
      '{{课堂状态}}': statusMap[perf['课堂状态']] || '状态稳定',
      '{{classStatus}}': statusMap[perf['课堂状态']] || '状态稳定',
      '{{作业情况}}': homeworkMap[perf['作业情况']] || '作业完成较好',
      '{{homework}}': homeworkMap[perf['作业情况']] || '作业完成较好',
      '{{课堂参与}}': perf['课堂参与'] === '主动回应' ? '互动时愿意主动表达自己的想法' : '能跟随课堂思路',
      '{{学习习惯}}': perf['学习习惯'] || '步骤规范',
      '{{成绩等级}}': perf['成绩等级'] || '优秀',
      '{{补充说明}}': (lc.supplement || '').trim(),
    };

    let result = template.content;
    // Replace all known variables
    Object.keys(variables).forEach(key => {
      result = result.replace(new RegExp(key.replace(/[{}]/g, '\\$&'), 'g'), variables[key] || '');
    });

    return result;
  },

  // Save a feedback record to storage
  _saveRecord(params, feedbackText) {
    const template = params.template;
    const record = {
      id: storage.genId(),
      studentName: params.studentName,
      subject: params.subject,
      grade: params.grade,
      stage: params.stage,
      module: params.module,
      lessonSummary: params.lessonSummary || '',
      feedbackText: feedbackText,
      templateId: template ? template.id : '',
      templateName: template ? template.name : '系统默认',
      createdAt: storage.formatTime()
    };

    const records = storage.get('feedback_records', []);
    records.unshift(record);
    // Keep max 200 records
    if (records.length > 200) records.length = 200;
    storage.set('feedback_records', records);
  },

  // Increment template usage count
  _incrementTemplateUsage(template) {
    if (!template || !template.id) return;
    const templates = storage.get(storage.KEYS.TEMPLATES, []);
    const idx = templates.findIndex(t => t.id === template.id);
    if (idx >= 0) {
      templates[idx].usageCount = (templates[idx].usageCount || 0) + 1;
      storage.set(storage.KEYS.TEMPLATES, templates);
      // Update local data too
      this.setData({ templates: templates });
    }
  },

  generateFeedback() {
    const { studentName, classDate, classTime, stageList, stageIndex, gradeList, gradeIndex, subject, modules, selectedModule, performanceDimensions, lessonContent } = this.data;
    if (!studentName) { wx.showToast({ title: '请输入学生姓名', icon: 'none' }); return; }
    if (selectedModule < 0) { wx.showToast({ title: '请选择教学板块', icon: 'none' }); return; }

    if (!this.validateLessonContent()) {
      this.setData({ lessonError: '请补充本节课内容，至少选择3项具体内容或填写一句话描述' });
      wx.showToast({ title: '请补充本节课内容', icon: 'none' });
      return;
    }
    this.setData({ lessonError: '' });

    const perf = {};
    performanceDimensions.forEach(d => { perf[d.dimension] = d.selected; });

    const effectiveTemplate = this.getEffectiveTemplate();

    const params = {
      studentName,
      classDate: classDate || new Date().toISOString().slice(0, 10).replace(/-/g, '/'),
      classTime: classTime || '18:00-20:00',
      stage: stageList[stageIndex] || '初中',
      grade: gradeList[gradeIndex] || '初三',
      subject: subject || '数学',
      module: modules[selectedModule].title,
      performance: perf,
      lessonContent: lessonContent,
      template: effectiveTemplate,
      lessonSummary: this.data.lessonSummary
    };

    this.setData({ loading: true, errorMsg: '', feedbackResult: '' });

    // Callback to save record and increment usage after successful generation
    const onGenerationSuccess = (feedback) => {
      this._saveRecord(params, feedback);
      if (effectiveTemplate) {
        this._incrementTemplateUsage(effectiveTemplate);
      }
    };

    if (wx.cloud) {
      wx.cloud.callFunction({
        name: 'generateFeedback',
        data: params
      }).then(res => {
        const feedback = res.result.feedback;
        this.setData({ feedbackResult: feedback, loading: false });
        onGenerationSuccess(feedback);
      }).catch(err => {
        console.warn('云函数调用失败，使用本地生成:', err);
        const feedback = this.localGenerateFeedback(params);
        setTimeout(() => {
          this.setData({ feedbackResult: feedback, loading: false });
          onGenerationSuccess(feedback);
        }, 800);
      });
    } else {
      const feedback = this.localGenerateFeedback(params);
      setTimeout(() => {
        this.setData({ feedbackResult: feedback, loading: false });
        onGenerationSuccess(feedback);
      }, 800);
    }
  },

  copyFeedback() {
    if (!this.data.feedbackResult) return;
    wx.setClipboardData({ data: this.data.feedbackResult });
  },

  rephrase() {
    if (!this.data.feedbackResult) return;
    this.setData({ loading: true, errorMsg: '' });
    setTimeout(() => {
      this.generateFeedback();
    }, 300);
  }
});
