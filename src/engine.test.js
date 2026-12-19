import assert from 'node:assert'
import { recommend, parseRequest } from './engine.js'

const workout = recommend({ moods: ['Energetic'], activity: 'Working Out', energy: 90 })
assert.ok(workout.tracks[0].energy >= 70, 'workout should start high-energy')

const explore = recommend({ exploration: 100 }).metrics.novelty
const familiar = recommend({ exploration: 0 }).metrics.novelty
assert.ok(explore > familiar, 'exploration should raise novelty')

assert.ok(!recommend({ avoid: 'bon iver' }, {}, 50).tracks.some(t => t.artist === 'Bon Iver'), 'avoid list respected')
assert.ok(!recommend({}, { skipped: ['Midnight City'] }, 50).tracks.some(t => t.title === 'Midnight City'), 'skips removed')

const p = parseRequest('High energy workout music')
assert.equal(p.activity, 'Working Out'); assert.equal(p.energy, 85)
console.log('engine tests passed')
