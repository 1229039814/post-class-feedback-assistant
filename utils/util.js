/**
 * 格式化日期
 * @param {Date|string|number} date - 日期对象、时间戳或日期字符串
 * @param {string} fmt - 格式模板，默认 'YYYY-MM-DD HH:mm:ss'
 * @returns {string} 格式化后的日期字符串
 */
const formatDate = (date, fmt = 'YYYY-MM-DD HH:mm:ss') => {
  if (!date) return ''

  if (typeof date === 'string' || typeof date === 'number') {
    date = new Date(date)
  }

  if (!(date instanceof Date) || isNaN(date.getTime())) {
    return ''
  }

  const padZero = (n) => String(n).padStart(2, '0')

  const map = {
    'YYYY': date.getFullYear(),
    'MM': padZero(date.getMonth() + 1),
    'DD': padZero(date.getDate()),
    'HH': padZero(date.getHours()),
    'mm': padZero(date.getMinutes()),
    'ss': padZero(date.getSeconds())
  }

  let result = fmt
  Object.keys(map).forEach((key) => {
    result = result.replace(key, map[key])
  })

  return result
}

/**
 * 去除HTML标签
 * @param {string} html - 包含HTML标签的字符串
 * @returns {string} 纯文本内容
 */
const stripHtml = (html) => {
  if (!html || typeof html !== 'string') return ''

  return html
    .replace(/<[^>]+>/g, '')          // 移除HTML标签
    .replace(/&nbsp;/g, ' ')          // &nbsp; → 空格
    .replace(/&amp;/g, '&')           // &amp; → &
    .replace(/&lt;/g, '<')            // &lt; → <
    .replace(/&gt;/g, '>')            // &gt; → >
    .replace(/&quot;/g, '"')          // &quot; → "
    .replace(/&#39;/g, "'")           // &#39; → '
    .replace(/\s+/g, ' ')             // 合并多余空白
    .trim()
}

/**
 * 格式化相对时间
 * @param {Date|string|number} date - 日期
 * @returns {string} 相对时间描述
 */
const formatRelativeTime = (date) => {
  if (!date) return ''

  if (typeof date === 'string' || typeof date === 'number') {
    date = new Date(date)
  }

  const now = Date.now()
  const diff = now - date.getTime()

  if (diff < 0) return '刚刚'

  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (seconds < 60) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  if (days < 30) return `${Math.floor(days / 7)}周前`

  return formatDate(date, 'MM-DD HH:mm')
}

/**
 * 节流函数
 * @param {Function} fn - 要节流的函数
 * @param {number} delay - 节流间隔(ms)，默认300
 * @returns {Function}
 */
const throttle = (fn, delay = 300) => {
  let lastTime = 0
  return function (...args) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      lastTime = now
      return fn.apply(this, args)
    }
  }
}

module.exports = {
  formatDate,
  stripHtml,
  formatRelativeTime,
  throttle
}
