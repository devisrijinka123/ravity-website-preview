import { awards, icon, img, list } from './common.mjs'

const fields = [
  ['fullName', 'Full name', 'name'],
  ['email', 'Business email', 'email'],
  ['company', 'Company', 'organization'],
  ['jobTitle', 'Job title', 'organization-title'],
]
const benefits = [
  'Improve the customer experience',
  'Reduce warranty costs',
  'Find new sources of revenue',
  'Use AI to manage vehicle operations',
]

function field([name, label, autocomplete]) {
  const email = name === 'email'
  return `<div class="dm-field dm-${name}">
    <label for="dm-${name}">${label}</label>
    <input type="${email ? 'email' : 'text'}" id="dm-${name}" name="${name}" autocomplete="${autocomplete}" maxlength="${email ? 254 : 200}" aria-describedby="dm-${name}-error" required>
    <p id="dm-${name}-error" class="dm-error" hidden></p>
  </div>`
}

export function requestDemo() {
  return `<section class="dm-page" aria-labelledby="dm-heading">
    <div class="dm-intro">
      ${img('dawn', '', 'dm-photo', true)}
      <div class="dm-copy">
        <h1 id="dm-heading">See Ravity in action.</h1>
        <p>Explore the platform that helps automakers like MG, Maruti and Renault improve the driving experience.</p>
      </div>
      <ul class="dm-benefits">${list(benefits, (text) => `<li>${icon('check', 17)}${text}</li>`)}</ul>
    </div>
    <div class="dm-panel">
      <div class="dm-content">
        <form id="dm-form" aria-label="Request a demo or platform access" action="/api/request/" method="post" novalidate>
          <fieldset class="dm-fields">
            <legend class="dm-sr">Your request</legend>
            <fieldset class="dm-choices">
              <legend class="dm-sr">Choose a request type</legend>
              <label><input type="radio" name="type" value="demo" checked required><span>Request a demo</span></label>
              <label><input type="radio" name="type" value="access" required><span>Request access</span></label>
            </fieldset>
            <div class="dm-grid">
              ${list(fields, field)}
              <div class="dm-field dm-additionalInfo">
                <label for="dm-additionalInfo">Additional information <span>(optional)</span></label>
                <textarea name="additionalInfo" id="dm-additionalInfo" maxlength="4000" rows="3" aria-describedby="dm-additionalInfo-error"></textarea>
                <p id="dm-additionalInfo-error" class="dm-error" hidden></p>
              </div>
            </div>
            <div class="dm-actions">
              <button class="btn dark-btn" type="submit" disabled><span>Submit request</span>${icon('right', 18)}</button>
              <a class="dm-privacy" href="/privacy-policy" target="_blank" rel="noopener">Privacy policy ${icon('ne', 13)}</a>
            </div>
          </fieldset>
          <noscript><p>To request a demo or access, please email <a href="mailto:sales@ravity.io">sales@ravity.io</a>.</p></noscript>
        </form>
        <div class="dm-status" role="status" aria-live="polite" aria-atomic="true"></div>
        <section class="dm-fallback" aria-labelledby="dm-draft-heading" hidden>
          <h2 id="dm-draft-heading" tabindex="-1">Send your request by email</h2>
          <p>Open the draft and send it to <a href="mailto:sales@ravity.io">sales@ravity.io</a>. You can also copy your request into your preferred email app.</p>
          <div class="dm-mail-actions">
            <a class="text-link dm-mail" href="mailto:sales@ravity.io">Open email draft ${icon('ne', 16)}</a>
            <button type="button" class="dm-copy-request">Copy request</button>
          </div>
          <textarea class="dm-draft" aria-label="Request to copy" rows="6" readonly hidden></textarea>
          <div class="dm-copy-status" role="status"></div>
        </section>
        <section class="dm-success" aria-labelledby="dm-done-heading" hidden>
          <h2 id="dm-done-heading" tabindex="-1">Request received</h2>
          <p></p>
          <button class="text-link" type="button">${icon('left', 17)} Make another request</button>
        </section>
      </div>
    </div>
  </section>${awards()}`
}
