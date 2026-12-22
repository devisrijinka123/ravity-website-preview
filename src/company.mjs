import { read, list, esc, img, icon, label, intro, link, awards, quotes, cta } from './common.mjs'

const pages = read('company')

function hero(data, careers) {
  const { hero: copy } = data
  const title = careers ? copy.title : copy.subtitle
  const description = careers ? copy.description : copy.description.split('. ')[0] + '.'
  return `<section class="co-hero invert ${careers ? 'co-careers' : 'co-about'}">
    ${img(careers ? 'journey' : 'glacier', '', 'co-cover', true)}
    <div class="wrap">
      <div class="co-crumb mono">${label('Company')}<span aria-hidden="true">/</span>${esc(data.name)}</div>
      <h1>${esc(title)}</h1>
      <p>${esc(description)}</p>
      <div class="co-actions">
        ${link(copy.href, esc(copy.button), careers ? 'ghost' : 'btn', 'down')}
      </div>
    </div>
  </section>`
}

function portrait(person) {
  // Team members without a photo yet get a neutral placeholder until one is shared.
  if (!person.image)
    return `<span class="co-portrait co-placeholder" role="img" aria-label="${esc(person.name)}, photo coming soon"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="38" r="17"/><path d="M14 100c0-22 16-36 36-36s36 14 36 36z"/></svg></span>`
  return `<img class="co-portrait" width="320" height="320" loading="lazy" decoding="async"
    src="/assets/${esc(person.image)}" alt="">`
}

function director(person) {
  // Keep each fact once when the credentials repeat the official title.
  const details = person.details.filter((item) => !person.role.split(' & ').includes(item))
  return `<article>
    ${portrait(person)}
    <div>
      <h4>${esc(person.name)}</h4>
      <p>${esc(person.role)}</p>
      <p class="co-employer">${esc(person.company)}</p>
    </div>
    <ul>${list(details, (detail) => `<li>${esc(detail)}</li>`)}</ul>
  </article>`
}

function leadership({ title, board, team, button, href }) {
  return `<section class="co-people spaced">
    <div class="wrap">
      ${intro('Leadership', title)}
      <h3 class="co-section-name">${esc(board.title)}</h3>
      <div class="co-board">
        ${list(board.items, director)}
      </div>
      <h3 class="co-section-name">${esc(team.title)}</h3>
      <div class="co-team">
        ${list(
          team.items,
          (p) => `<figure>
          ${portrait(p)}
          <figcaption>${esc(p.name)}<span>${esc(p.role)}</span></figcaption>
        </figure>`,
        )}
        <a class="co-invite" href="${href}">
          ${img('journey')}
          <span>${esc(button.charAt(0) + button.slice(1).toLowerCase())} ${icon('ne', 24)}</span>
        </a>
      </div>
    </div>
  </section>`
}

function about(data) {
  const { hero: copy, mission, journey, values, results } = data
  const description = copy.description.split('. ').slice(1).join('. ')
  return (
    hero(data, false) +
    `
  <section class="wrap co-mission spaced" id="mission">
    ${intro(copy.title, mission.title, description)}
    <div class="co-purpose">
      ${list(mission.items, (item) => `<div><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></div>`)}
    </div>
  </section>
  <section class="co-history spaced invert">
    <div class="wrap">
      ${intro(journey.title, journey.subtitle)}
      <ol class="co-years">
        ${list(
          journey.items,
          ({ year, details }) => `<li>
          <time datetime="${year}">${year}</time>
          <h3>${esc(details[0])}</h3>
          ${list(details.slice(1), (text) => `<p>${esc(text)}</p>`)}
        </li>`,
        )}
      </ol>
    </div>
  </section>
  <section class="wrap co-values spaced">
    ${intro('Values', values.title)}
    <div class="co-principles">
      ${img('pacific', 'A vehicle following the Pacific coastline')}
      <div>${list(
        values.items,
        ({ title, description }) => `<article>
        <h3>${esc(title)}</h3><p>${esc(description)}</p></article>`,
      )}
      </div>
    </div>
  </section>` +
    leadership(data.leadership) +
    // A single testimonial is a static figure and needs no carousel controls.
    quotes([{ quote: results.quote, author: results.author }], results.title) +
    (data.awards ? awards() : '') +
    cta()
  )
}

function opening(job) {
  const paragraphs = job.description.split(/ (?=You’ll need |We’re looking for )/)
  return `<article class="co-role">
    <h3>${esc(job.title)}</h3>
    <div>${list(paragraphs, (text) => `<p>${esc(text)}</p>`)}</div>
    <a class="co-apply" href="${esc(job.href)}" aria-label="${esc(job.button)} for ${esc(job.title)}">${esc(job.button)}${icon('ne')}</a>
  </article>`
}

function careers(data) {
  const { culture } = data
  return (
    hero(data, true) +
    `
  <section class="co-culture spaced" id="culture">
    <div class="wrap">
      ${intro(culture.subtitle, culture.title)}
      <ul class="co-highlights">${list(culture.items, (item) => `<li>${esc(item)}</li>`)}</ul>
      <div class="co-gallery">
        ${list(
          culture.gallery,
          (
            photo,
          ) => `<button type="button" data-view="/assets/${photo.image}" data-title="${esc(photo.alt)}" aria-label="View larger image — ${esc(photo.alt)}">
          <img src="/assets/${photo.image}" alt="${esc(photo.alt)}" loading="lazy" decoding="async" width="${photo.width}" height="${photo.height}">
          <span>${icon('expand', 17)}</span>
        </button>`,
        )}
      </div>
    </div>
  </section>`
  )
}

export function company(slug) {
  return slug === 'about-us' ? about(pages[slug]) : careers(pages[slug])
}
