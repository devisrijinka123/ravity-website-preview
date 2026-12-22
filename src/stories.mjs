import { esc, icon, list, num, textLink } from './common.mjs'

// Keep customer language intact. Use the opening of the two long engineering
// quotes and mark omissions, without attaching unverified comparisons.
function excerpt(source) {
  return source
    .trim()
    .replace(/ at an appropriate price.*$/i, '…')
    .replace(/\bfast track\b/g, 'fast-track')
    .replace(/^Using Ravity (P|p)latform we/, 'Using Ravity $1latform, we')
    .replace(/\bTelematics data/, 'telematics data')
    .replace(/\bindustry focused\b/g, 'industry-focused')
    .replace(/\bTheir Platform\b/g, 'Their platform')
    .replace(/\bafter sales\b/g, 'after-sales')
    .replace(/'/g, '’')
}

function byline({ author, title }) {
  const [role, ...affiliation] = author.split(', ')
  const company = [...affiliation, title].filter(Boolean).join(' · ')
  return `<figcaption><span>${esc(role)}</span>${company ? `<span>${esc(company)}</span>` : ''}</figcaption>`
}

function readerControls(count) {
  return `<div class="story-controls">
    <button type="button" data-prev aria-label="Previous customer story">${icon('left', 26)}</button>
    <span class="story-count" aria-hidden="true">
      <span data-count>01</span><i></i><span>${num(count)}</span>
    </span>
    <button type="button" data-next aria-label="Next customer story">${icon('right', 26)}</button>
  </div>`
}

export function quotes(items, heading = 'What our customers say') {
  if (!items.length) return ''
  const multiple = items.length > 1
  const figures = list(
    items,
    (item, i) => `
    <figure data-slide ${i ? 'hidden' : ''}${multiple ? ` aria-label="${i + 1} of ${items.length}"` : ''}>
      <blockquote>“${esc(excerpt(item.quote))}”</blockquote>
      ${byline(item)}
    </figure>`,
  )
  return `<section class="story-reader${multiple ? ' story-series' : ''}" aria-label="${esc(heading)}"${multiple ? ' data-carousel aria-roledescription="carousel"' : ''}>
    <div class="story-layout wrap">
      <h2 class="kicker">${esc(heading)}</h2>
      <div class="story-voices"${multiple ? ' aria-live="polite" aria-atomic="true"' : ''}>${figures}</div>
      ${multiple ? readerControls(items.length) : ''}
      ${textLink('/customers', 'Read case studies')}
    </div>
  </section>`
}
