import { formatNumber } from './analyzer.js'

function fill(template, vars) {
  return String(template).replace(/\{\{(\w+)\}\}/g, (_, key) => {
    return vars[key] != null ? String(vars[key]) : ''
  })
}

function formatTime(ts, locale = 'uk-UA') {
  return new Date(ts).toLocaleString(locale, {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function renderReport(kind, analysis, config, meta = {}) {
  const formats = config.formats || {}
  const locale = config.analysis?.numberLocale || 'uk-UA'
  const template =
    kind === 'stats'
      ? formats.stats || formats.summary
      : formats.summary

  const bySender = analysis.bySender
    .map((row) =>
      fill(formats.bySenderLine || '• {{SENDER}}: {{COUNT}} / {{SUM}}', {
        SENDER: row.sender,
        COUNT: row.count,
        SUM: formatNumber(row.sum, locale),
      })
    )
    .join('\n') || '—'

  const numbersList = analysis.numbers
    .slice(-30)
    .map((n) =>
      fill(formats.numberLine || '• {{VALUE}} ({{SENDER}}, {{TIME}})', {
        VALUE: formatNumber(n.value, locale),
        SENDER: n.sender,
        TIME: formatTime(n.time, locale),
        RAW: n.raw,
      })
    )
    .join('\n') || '—'

  const keyLines = analysis.keyLines
    .slice(-15)
    .map((line) =>
      fill(formats.keyLine || '• {{TEXT}} — {{SENDER}}', {
        TEXT: line.text,
        SENDER: line.sender,
        TIME: formatTime(line.time, locale),
      })
    )
    .join('\n') || '—'

  const now = Date.now()
  const from = meta.fromTs || now - (config.windowHours || 24) * 3600 * 1000
  const to = meta.toTs || now

  return fill(template, {
    WINDOW: `${config.windowHours || 24} год`,
    FROM: formatTime(from, locale),
    TO: formatTime(to, locale),
    MESSAGE_COUNT: analysis.messageCount,
    SENDER_COUNT: analysis.senderCount,
    NUMBER_COUNT: analysis.numberCount,
    NUMBER_SUM: formatNumber(analysis.numberSum, locale),
    NUMBER_AVG: formatNumber(analysis.numberAvg, locale),
    BY_SENDER: bySender,
    NUMBERS_LIST: numbersList,
    KEY_LINES: keyLines,
  }).trim()
}
