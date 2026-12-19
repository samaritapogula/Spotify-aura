// Aura engine: turns user context into ranked, explained recommendations.
// MVP: rule-based scoring over a local demo catalog. In the full Spotify app this layer becomes the AI model + Spotify catalog.

export const MOODS = ['Chill', 'Energetic', 'Melancholic', 'Focused', 'Euphoric', 'Nostalgic', 'Dreamy', 'Angry', 'Romantic', 'Empowered', 'Anxious', 'Peaceful']
export const ACTIVITIES = ['Studying', 'Working Out', 'Driving', 'Cooking', 'Walking', 'Sleeping', 'Working', 'Meditating', 'Commuting']
export const INTENTS = ['Hidden gems', 'New genres', 'My mood', 'Energize me', 'Focus', 'Emotional', 'Party vibes', 'Wind down', 'Background', 'Artists']
export const PERSONALITIES = ['Adventurous', 'Introspective', 'Social', 'Analytical', 'Creative', 'Calm', 'Intense', 'Playful', 'Minimalist', 'Eclectic']
export const GENRES = ['indie', 'pop', 'rock', 'hip-hop', 'electronic', 'r-n-b', 'jazz', 'classical', 'folk', 'metal', 'ambient', 'lo-fi', 'soul', 'punk', 'latin', 'country', 'dance', 'blues', 'reggae', 'alt-rock']

// energy 0-100, popularity 0-100 (low = hidden gem)
const T = (title, artist, genre, energy, popularity, moods, activities) => ({ title, artist, genre, energy, popularity, moods, activities })
export const CATALOG = [
  T('Never Gonna Give You Up', 'Khruangbin', 'soul', 45, 40, ['Chill', 'Dreamy'], ['Walking', 'Cooking']),
  T('Midnight City', 'M83', 'electronic', 75, 80, ['Euphoric', 'Nostalgic'], ['Driving', 'Commuting']),
  T('Skinny Love', 'Bon Iver', 'folk', 25, 70, ['Melancholic', 'Peaceful'], ['Sleeping', 'Walking']),
  T('Motion Sickness', 'Phoebe Bridgers', 'indie', 50, 60, ['Melancholic', 'Angry'], ['Walking', 'Driving']),
  T('Tadow', 'Masego & FKJ', 'jazz', 40, 55, ['Chill', 'Romantic'], ['Cooking', 'Working']),
  T('Sunflower Hours', 'Haruka Nakamura', 'ambient', 10, 15, ['Peaceful', 'Focused'], ['Meditating', 'Studying', 'Sleeping']),
  T('Snowman', 'WYS', 'lo-fi', 20, 25, ['Focused', 'Chill'], ['Studying', 'Working']),
  T('Power', 'Little Simz', 'hip-hop', 85, 35, ['Empowered', 'Angry'], ['Working Out']),
  T('Blinding Lights', 'The Weeknd', 'pop', 80, 98, ['Euphoric', 'Energetic'], ['Driving', 'Working Out']),
  T('Ocean Eyes', 'Billie Eilish', 'pop', 30, 90, ['Dreamy', 'Romantic'], ['Sleeping', 'Walking']),
  T('Lose Control', 'Hiatus Kaiyote', 'soul', 55, 20, ['Romantic', 'Dreamy'], ['Cooking', 'Commuting']),
  T('Gravel to Tempo', 'Hayley Kiyoko', 'pop', 70, 45, ['Empowered', 'Energetic'], ['Working Out', 'Walking']),
  T('Breathe Deeper', 'Tame Impala', 'alt-rock', 65, 70, ['Euphoric', 'Dreamy'], ['Driving', 'Cooking']),
  T('Kids', 'MGMT', 'indie', 70, 80, ['Nostalgic', 'Euphoric'], ['Driving', 'Commuting']),
  T('Gymnopédie No.1', 'Erik Satie', 'classical', 5, 60, ['Peaceful', 'Melancholic'], ['Studying', 'Meditating', 'Sleeping']),
  T('Avril 14th', 'Aphex Twin', 'electronic', 10, 55, ['Peaceful', 'Nostalgic'], ['Studying', 'Sleeping']),
  T('Sweet Disposition', 'The Temper Trap', 'alt-rock', 75, 70, ['Euphoric', 'Nostalgic'], ['Driving', 'Walking']),
  T('Chamber of Reflection', 'Mac DeMarco', 'indie', 35, 65, ['Melancholic', 'Dreamy'], ['Walking', 'Cooking']),
  T('Ella Baila Sola', 'Eslabon Armado', 'latin', 65, 85, ['Romantic', 'Energetic'], ['Cooking', 'Driving']),
  T('Duality', 'Slipknot', 'metal', 95, 75, ['Angry', 'Empowered'], ['Working Out']),
  T('Teardrop', 'Massive Attack', 'electronic', 40, 70, ['Dreamy', 'Anxious'], ['Driving', 'Working']),
  T('Ruins', 'Nils Frahm', 'classical', 20, 30, ['Focused', 'Peaceful'], ['Studying', 'Working']),
  T('Is This It', 'The Strokes', 'rock', 70, 70, ['Energetic', 'Nostalgic'], ['Commuting', 'Walking']),
  T('Coffee', 'Sylvan Esso', 'electronic', 50, 40, ['Chill', 'Romantic'], ['Cooking', 'Commuting']),
  T('Gold', 'Chet Faker', 'electronic', 45, 50, ['Romantic', 'Chill'], ['Driving', 'Cooking']),
  T('Something About Us', 'Daft Punk', 'dance', 50, 75, ['Romantic', 'Dreamy'], ['Driving', 'Cooking']),
  T('Losing It', 'FISHER', 'dance', 95, 80, ['Euphoric', 'Energetic'], ['Working Out']),
  T('Cold Little Heart', 'Michael Kiwanuka', 'soul', 40, 55, ['Melancholic', 'Empowered'], ['Driving', 'Walking']),
  T('Riptide', 'Vance Joy', 'folk', 55, 85, ['Chill', 'Romantic'], ['Walking', 'Cooking']),
  T('Woman', 'Tatiana Manaois', 'indie', 60, 10, ['Empowered', 'Dreamy'], ['Walking', 'Working Out']),
  T('Nights', 'Frank Ocean', 'r-n-b', 55, 80, ['Nostalgic', 'Melancholic'], ['Driving', 'Commuting']),
  T('Bags', 'Clairo', 'indie', 35, 60, ['Anxious', 'Romantic'], ['Walking', 'Sleeping']),
  T('Ex-Factor', 'Lauryn Hill', 'r-n-b', 45, 75, ['Melancholic', 'Romantic'], ['Cooking', 'Driving']),
  T('Down Under', 'Men at Work', 'rock', 75, 70, ['Energetic', 'Nostalgic'], ['Driving']),
  T('Desert Rose', 'Sting', 'pop', 55, 65, ['Dreamy', 'Romantic'], ['Driving', 'Meditating']),
  T('Kalimba', 'Mr. Scruff', 'jazz', 55, 30, ['Chill', 'Focused'], ['Working', 'Cooking']),
  T('Three Little Birds', 'Bob Marley', 'reggae', 45, 90, ['Peaceful', 'Chill'], ['Cooking', 'Walking']),
  T('Jolene', 'Dolly Parton', 'country', 50, 85, ['Anxious', 'Melancholic'], ['Driving', 'Cooking']),
  T('Basket Case', 'Green Day', 'punk', 90, 85, ['Anxious', 'Angry'], ['Working Out', 'Commuting']),
  T('The Thrill Is Gone', 'B.B. King', 'blues', 40, 60, ['Melancholic', 'Nostalgic'], ['Driving', 'Cooking']),
  T('Weightless', 'Marconi Union', 'ambient', 5, 45, ['Anxious', 'Peaceful'], ['Meditating', 'Sleeping']),
  T('Alright', 'Kendrick Lamar', 'hip-hop', 75, 90, ['Empowered', 'Euphoric'], ['Working Out', 'Walking']),
]

// Parse free text ("high energy workout music") into context signals.
export function parseRequest(text) {
  const t = text.toLowerCase()
  const has = (...w) => w.some(x => t.includes(x))
  const ctx = {}
  ctx.moods = MOODS.filter(m => t.includes(m.toLowerCase()))
  if (has('sad', 'cry', 'heartbreak')) ctx.moods.push('Melancholic')
  if (has('happy', 'hype', 'pumped')) ctx.moods.push('Euphoric')
  if (has('calm', 'relax')) ctx.moods.push('Chill')
  ctx.activity = ACTIVITIES.find(a => t.includes(a.toLowerCase().split(' ')[0])) || (has('gym', 'run', 'workout') ? 'Working Out' : has('study', 'focus') ? 'Studying' : has('sleep', 'night') ? 'Sleeping' : undefined)
  if (has('high energy', 'intense', 'workout', 'gym', 'party')) ctx.energy = 85
  else if (has('low energy', 'calm', 'sleep', 'chill', 'relax')) ctx.energy = 20
  if (has('new', 'hidden', 'underground', 'surprise', 'adventurous')) ctx.exploration = 80
  ctx.genres = GENRES.filter(g => t.includes(g))
  return ctx
}

export function recommend(ctx, feedback = {}, limit = 8) {
  const { moods = [], activity, energy = 50, exploration = 50, genres = [], avoid = '' } = ctx
  const avoided = avoid.toLowerCase().split(',').map(s => s.trim()).filter(Boolean)
  const liked = new Set(feedback.liked || []), skipped = new Set(feedback.skipped || [])
  const scored = CATALOG
    .filter(s => !avoided.some(a => s.artist.toLowerCase().includes(a)) && !skipped.has(s.title))
    .map(s => {
      const why = []
      let score = 0
      const moodHit = s.moods.filter(m => moods.includes(m))
      if (moodHit.length) { score += 30 * moodHit.length; why.push(`fits your ${moodHit.join(' + ').toLowerCase()} mood`) }
      if (activity && s.activities.includes(activity)) { score += 25; why.push(`made for ${activity.toLowerCase()}`) }
      score += 20 - Math.abs(s.energy - energy) / 5
      if (genres.includes(s.genre)) { score += 15; why.push(`${s.genre} you like`) }
      // exploration: high favors low-popularity tracks, low favors familiar ones
      const novelty = 100 - s.popularity
      score += ((exploration - 50) / 50) * (novelty - 50) / 5
      if (novelty >= 60 && exploration >= 50) why.push('hidden gem')
      if (liked.has(s.title)) score += 10
      return { ...s, score, tag: novelty >= 60 ? 'Exploratory' : novelty >= 35 ? 'Adjacent' : 'Familiar', why: why.length ? why.join(', ') : 'balances your energy level' }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
  const avg = k => Math.round(scored.reduce((n, s) => n + s[k], 0) / (scored.length || 1))
  return {
    tracks: scored,
    metrics: {
      novelty: 100 - avg('popularity'),
      diversity: Math.round(new Set(scored.map(s => s.genre)).size / (scored.length || 1) * 100),
      energy: avg('energy'),
    },
    seeds: [...new Set(scored.map(s => s.genre))],
  }
}

export function explain(ctx, result) {
  const mood = ctx.moods?.length ? ctx.moods.join(' & ').toLowerCase() : 'current'
  const act = ctx.activity ? ` while ${ctx.activity.toLowerCase()}` : ''
  const lvl = (ctx.exploration ?? 50) >= 65 ? 'high' : (ctx.exploration ?? 50) <= 35 ? 'low' : 'moderate'
  return `For your ${mood} vibe${act}, I blended ${result.seeds.slice(0, 4).join(', ')}. Your ${lvl} exploration level means ${lvl === 'high' ? 'more lesser-known artists and new genres' : lvl === 'low' ? 'mostly familiar sounds' : 'a mix of familiar tracks and a few fresh finds'}, so the session stays engaging without feeling repetitive.`
}

export function strategy(ctx) {
  const e = ctx.energy >= 65 ? 'high' : ctx.energy <= 35 ? 'low' : 'moderate'
  const x = ctx.exploration >= 65 ? 'exploratory' : ctx.exploration <= 35 ? 'familiar' : 'adjacent'
  const mood = ctx.moods?.length ? ctx.moods.join(' & ') : 'current'
  return `Recommending ${x} tracks matching your ${mood} mood${ctx.activity ? ' for ' + ctx.activity.toLowerCase() : ''}. Energy level: ${e}.`
}
