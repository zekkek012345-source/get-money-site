import assert from 'node:assert/strict'
import { analyzeMessages, extractNumbers } from './analyzer.js'
import { renderReport } from './formatter.js'

const nums = extractNumbers('Продажі 1 250,50 і повернення -30.5 плюс 12')
assert.equal(nums.length, 3)
assert.equal(nums[0].value, 1250.5)
assert.equal(nums[1].value, -30.5)
assert.equal(nums[2].value, 12)

const analysis = analyzeMessages([
  { text: 'Каса 100', senderName: 'Оля', ts: Date.now() - 1000 },
  { text: 'Каса 50.5', senderName: 'Іван', ts: Date.now() },
  { text: '!підсумок', senderName: 'Оля', ts: Date.now() },
])

assert.equal(analysis.messageCount, 3)
assert.equal(analysis.numberCount, 2)
assert.equal(analysis.numberSum, 150.5)
assert.equal(analysis.senderCount, 2)

const report = renderReport(
  'summary',
  analysis,
  {
    windowHours: 24,
    formats: {
      summary: 'Сума={{NUMBER_SUM}}; N={{NUMBER_COUNT}}',
      bySenderLine: '{{SENDER}}:{{COUNT}}',
      numberLine: '{{VALUE}}',
      keyLine: '{{TEXT}}',
    },
    analysis: { numberLocale: 'uk-UA' },
  }
)

assert.match(report, /Сума=150,5/)
assert.match(report, /N=2/)

console.log('analyzer tests passed')
