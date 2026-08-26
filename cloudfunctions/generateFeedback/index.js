const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

/**
 * 课后反馈生成云函数
 *
 * 入参：
 *   studentName  - 学生姓名
 *   date         - 上课日期 (YYYY-MM-DD)
 *   timeSlot     - 上课时段
 *   stage        - 学段 (小学/初中/高中)
 *   grade        - 年级
 *   subject      - 科目
 *   module       - 教学模块
 *   performance  - 课堂表现描述
 */
exports.main = async (event, context) => {
  try {
    const {
      studentName = '',
      date = '',
      timeSlot = '',
      stage = '',
      grade = '',
      subject = '',
      module = '',
      performance = ''
    } = event

    // 校验必填字段
    if (!studentName || !date || !subject || !performance) {
      return {
        success: false,
        error: '缺少必填字段：学生姓名、日期、科目、课堂表现'
      }
    }

    // 生成结构化反馈
    const feedback = generateTemplateFeedback({
      studentName,
      date,
      timeSlot,
      stage,
      grade,
      subject,
      module,
      performance
    })

    // 保存到数据库
    const record = {
      studentName,
      date,
      timeSlot,
      stage,
      grade,
      subject,
      module,
      performance,
      feedback,
      createTime: db.serverDate(),
      openid: cloud.getWXContext().OPENID
    }

    await db.collection('feedbacks').add({ data: record })

    return {
      success: true,
      feedback
    }
  } catch (err) {
    console.error('[generateFeedback] 错误：', err)
    return {
      success: false,
      error: err.message || '生成反馈失败'
    }
  }
}

/**
 * 基于模板生成结构化反馈
 */
function generateTemplateFeedback({ studentName, date, timeSlot, stage, grade, subject, module, performance }) {
  const displayDate = formatDate(date)
  const location = [stage, grade].filter(Boolean).join('·')
  const lessonInfo = [location, subject].filter(Boolean).join(' | ')

  // 根据表现描述生成不同评价
  const performanceLower = performance.toLowerCase()
  const isPositive = /积极|认真|主动|优秀|很好|不错|专注|踊跃/.test(performance)
  const isNegative = /消极|走神|不认真|较差|懒散|迟到|缺交/.test(performance)
  const needsImprovement = /一般|还行|有待|需要/.test(performance)

  // ①上课内容⭐
  const contentSection = buildContentSection({
    studentName,
    date: displayDate,
    timeSlot,
    lessonInfo,
    module,
    subject
  })

  // ②课程反馈⭐
  const feedbackSection = buildFeedbackSection({
    studentName,
    performance,
    isPositive,
    isNegative,
    needsImprovement,
    subject
  })

  // ③课后作业⭐
  const homeworkSection = buildHomeworkSection({
    studentName,
    isPositive,
    isNegative,
    needsImprovement,
    subject,
    module
  })

  return [
    '——————————————————',
    `📚 课后反馈 | ${studentName}`,
    `📅 ${displayDate}  ${timeSlot ? '⏰ ' + timeSlot : ''}`,
    lessonInfo ? `🏫 ${lessonInfo}` : '',
    '——————————————————\n',
    contentSection,
    '\n',
    feedbackSection,
    '\n',
    homeworkSection,
    '\n——————————————————',
    '老师寄语：',
    generateEncouragement(isPositive, isNegative, needsImprovement, studentName),
    '——————————————————'
  ].filter(Boolean).join('\n')
}

/**
 * 构建「上课内容」板块
 */
function buildContentSection({ studentName, date, timeSlot, lessonInfo, module, subject }) {
  const lines = [
    '①上课内容⭐',
    '——————————————————',
    `今日${date}${timeSlot ? ' ' + timeSlot : ''}进行了${subject}课程${module ? '【' + module + '】' : ''}的学习。`
  ]

  // 根据科目补充内容描述
  const subjectContent = getSubjectContent(subject, module)
  if (subjectContent) {
    lines.push(`本节课主要内容为${subjectContent}，${studentName}同学参与了本次课程。`)
  }

  return lines.join('\n')
}

/**
 * 构建「课程反馈」板块
 */
function buildFeedbackSection({ studentName, performance, isPositive, isNegative, needsImprovement, subject }) {
  const lines = ['②课程反馈⭐', '——————————————————']

  if (isPositive) {
    lines.push(`✅ ${studentName}在本次${subject}课上表现优秀！${performance}`)
    lines.push('课堂参与度高，学习态度端正，值得肯定和表扬！')
  } else if (isNegative) {
    lines.push(`⚠️ ${studentName}在本次${subject}课上表现有待提升：${performance}`)
    lines.push('希望在之后的课堂中能够更加专注和投入，有任何疑问可以随时和老师沟通。')
  } else if (needsImprovement) {
    lines.push(`📝 ${studentName}在本次${subject}课上的表现：${performance}`)
    lines.push('整体表现中规中矩，建议课堂上更加积极主动地参与讨论和互动。')
  } else {
    lines.push(`📝 ${studentName}在本次${subject}课上的表现：${performance}`)
  }

  return lines.join('\n')
}

/**
 * 构建「课后作业」板块
 */
function buildHomeworkSection({ studentName, isPositive, isNegative, needsImprovement, subject, module }) {
  const lines = ['③课后作业⭐', '————————————————──']

  if (isPositive) {
    lines.push(`1. 完成本节课${module ? '【' + module + '】' : ''}相关的练习题`)
    lines.push(`2. 复习今天所学的${subject}知识点，整理笔记`)
    lines.push('3. 可以尝试拓展练习，进一步巩固所学内容 💪')
  } else if (isNegative) {
    lines.push(`1. 【必做】完成本节课${module ? '【' + module + '】' : ''}配套基础练习`)
    lines.push(`2. 【必做】复习今天所学的${subject}知识点，有不懂的地方及时记录`)
    lines.push('3. 建议家长督促孩子按时完成作业，培养良好的学习习惯 📌')
  } else {
    lines.push(`1. 完成本节课${module ? '【' + module + '】' : ''}相关练习`)
    lines.push(`2. 复习巩固今天所学的${subject}内容`)
    lines.push('3. 认真整理课堂笔记，标注重点和疑难点 📖')
  }

  return lines.join('\n')
}

/**
 * 生成鼓励寄语
 */
function generateEncouragement(isPositive, isNegative, needsImprovement, studentName) {
  const positiveMessages = [
    `${studentName}同学今天表现很棒，继续保持！期待下节课更精彩的表现！🌟`,
    `非常高兴看到${studentName}今天的学习状态，继续加油，你会越来越优秀！⭐`,
    `${studentName}同学今天的表现让老师很欣慰，保持这份学习热情！🔥`
  ]

  const negativeMessages = [
    `${studentName}同学，老师相信你可以做得更好！下次课堂我们一起努力！💪`,
    `每个人都有状态不好的时候，重要的是及时调整。${studentName}，加油！🌈`,
    `${studentName}，老师期待看到一个更加专注认真的你，我们一起加油！✊`
  ]

  const neutralMessages = [
    `${studentName}同学，只要再多一点努力和主动，你一定可以做得更好！🌻`,
    `学习是一个循序渐进的过程，${studentName}加油，每天进步一点点！🌱`,
    `${studentName}同学，课堂上多参与互动，学习效果会更好哦！📚`
  ]

  const messages = isPositive ? positiveMessages
    : isNegative ? negativeMessages
    : neutralMessages

  return messages[Math.floor(Math.random() * messages.length)]
}

/**
 * 获取科目的内容描述模板
 */
function getSubjectContent(subject, module) {
  const contentMap = {
    '语文': '课文阅读理解与写作技巧训练',
    '数学': '数学概念讲解与解题方法训练',
    '英语': '英语听说读写综合训练',
    '物理': '物理概念与实验原理学习',
    '化学': '化学知识与实验操作学习',
    '生物': '生物知识学习与探究',
    '历史': '历史知识学习与分析',
    '地理': '地理知识与地图识读',
    '政治': '政治知识学习与理解'
  }

  return contentMap[subject] || (module ? module + '相关内容学习' : '课程内容学习')
}

/**
 * 格式化日期
 */
function formatDate(dateStr) {
  if (!dateStr) return ''
  const parts = dateStr.split('-')
  if (parts.length === 3) {
    return `${parts[0]}年${parseInt(parts[1])}月${parseInt(parts[2])}日`
  }
  return dateStr
}
