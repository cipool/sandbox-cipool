import { readdirSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const files = readdirSync('cases').filter(file => file.endsWith('.json'))
assert.ok(files.length)
for (const file of files) {
  const {input,expected} = JSON.parse(readFileSync('cases/'+file))
  assert.equal(input.trim().toLowerCase(),expected,file)
}
console.log('Validated',files.length,'cases')
// night webhook test
