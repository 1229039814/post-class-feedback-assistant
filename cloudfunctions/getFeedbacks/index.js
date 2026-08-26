const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()
const _ = db.command

/**
 * 查询反馈历史记录云函数
 *
 * 可选参数：
 *   studentName - 按学生姓名筛选
 *   subject     - 按科目筛选
 *   startDate   - 开始日期 (YYYY-MM-DD)
 *   endDate     - 结束日期 (YYYY-MM-DD)
 *   page        - 页码（从1开始），默认1
 *   pageSize    - 每页条数，默认20
 */
exports.main = async (event, context) => {
  try {
    const {
      studentName,
      subject,
      startDate,
      endDate,
      page = 1,
      pageSize = 20
    } = event

    const wxContext = cloud.getWXContext()
    const openid = wxContext.OPENID

    // 构建查询条件：只查当前用户的数据
    const conditions = {
      openid
    }

    if (studentName) {
      conditions.studentName = studentName
    }

    if (subject) {
      conditions.subject = subject
    }

    // 日期范围筛选
    if (startDate || endDate) {
      const dateFilter = {}
      if (startDate) {
        dateFilter[_.gte] = startDate
      }
      if (endDate) {
        dateFilter[_.lte] = endDate + ' 23:59:59'
      }

      if (startDate && endDate) {
        conditions.date = _.and([
          _.gte(startDate),
          _.lte(endDate)
        ])
      } else if (startDate) {
        conditions.date = _.gte(startDate)
      } else {
        conditions.date = _.lte(endDate)
      }
    }

    const collection = db.collection('feedbacks')

    // 查询总数
    const countResult = await collection
      .where(conditions)
      .count()

    const total = countResult.total

    // 分页查询，按创建时间降序
    const skip = (page - 1) * pageSize
    const queryResult = await collection
      .where(conditions)
      .orderBy('createTime', 'desc')
      .skip(skip)
      .limit(pageSize)
      .get()

    return {
      success: true,
      data: queryResult.data,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize)
      }
    }
  } catch (err) {
    console.error('[getFeedbacks] 错误：', err)
    return {
      success: false,
      error: err.message || '查询反馈记录失败',
      data: [],
      pagination: {
        page: 1,
        pageSize: 20,
        total: 0,
        totalPages: 0
      }
    }
  }
}
