;(() => {
  // Same service and keys as the earlier Ravity site.
  const INGESTION_URL = 'https://platform.ravity.io/ingestion/dataIngestion'
  const INGESTION_ID = '22afb526-4d96-42d6-acaf-def92e193e8d'
  const INGESTION_SECRET = 'ulKMkEKvEnhJs85tijF2TEqpbTGbqs4vyrO2H1hdP4HPrCGlDba63UFZJ7EWB8x'
  function init() {
    const form = document.getElementById('dm-form')
    if (!form || form.dataset.ready) return
    form.dataset.ready = 'true'
    const panel = form.closest('.dm-content')
    const fields = form.querySelector('.dm-fields')
    const submit = form.querySelector('[type="submit"]')
    const status = panel.querySelector('.dm-status')
    const success = panel.querySelector('.dm-success')
    const fallback = panel.querySelector('.dm-fallback')
    const draft = panel.querySelector('.dm-draft')
    const mail = panel.querySelector('.dm-mail')
    const copied = panel.querySelector('.dm-copy-status')
    const names = ['fullName', 'email', 'company', 'jobTitle', 'additionalInfo']
    const labels = ['Full name', 'Business email', 'Company', 'Job title', 'Additional information']
    const messages = {
      fullName: 'Enter your full name.',
      email: 'Enter a valid business email address.',
      company: 'Enter your company name.',
      jobTitle: 'Enter your job title.',
    }

    function report(message = '', state = '') {
      status.dataset.state = state
      status.textContent = message
    }

    function validate(input) {
      const { name, value } = input
      const controlChars =
        name === 'additionalInfo' ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/ : /[\x00-\x1f\x7f]/
      let error = ''
      if (input.required && !value.trim()) error = messages[name]
      else if (controlChars.test(value)) error = 'Remove unsupported characters.'
      else if (value.length > input.maxLength) error = 'Enter up to ' + input.maxLength + ' characters.'
      else if (
        name === 'email' &&
        (input.validity.typeMismatch || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(value.trim()))
      ) {
        error = messages.email
      }
      const hint = document.getElementById(input.id + '-error')
      hint.textContent = error
      hint.hidden = !error
      if (error) input.setAttribute('aria-invalid', 'true')
      else input.removeAttribute('aria-invalid')
      return !error
    }

    function hideDraft() {
      fallback.hidden = draft.hidden = true
      draft.value = copied.textContent = ''
      mail.href = 'mailto:sales@ravity.io'
    }

    function emailOption(data, unconfigured) {
      const subject = data.type === 'demo' ? 'Ravity demo request' : 'Ravity platform access request'
      const body = [
        'Hello Ravity,',
        '',
        data.type === 'demo' ? 'I’d like to request a demo.' : 'I’d like to request access to Ravity.',
        '',
        ...names.map((name, i) => (data[name] ? labels[i] + ' — ' + data[name] : '')).filter(Boolean),
      ].join('\n')
      draft.value = body
      mail.href =
        'mailto:sales@ravity.io?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body)
      report(
        unconfigured
          ? 'Online submission is unavailable. Your request has not been sent.'
          : 'We couldn’t confirm delivery. Please try again or send your request by email.',
        'error',
      )
      fallback.hidden = false
      fallback.querySelector('h2').focus({ preventScroll: true })
      status.scrollIntoView({ block: 'center' })
    }

    panel.querySelector('.dm-copy-request').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(draft.value)
        copied.textContent =
          'Request copied. Paste it into your email app and send it to sales@ravity.io.'
      } catch {
        draft.hidden = false
        draft.focus()
        draft.select()
        copied.textContent = 'Copy the selected text and send it to sales@ravity.io.'
      }
    })

    form.addEventListener('input', (event) => {
      if (event.target.hasAttribute('aria-invalid')) validate(event.target)
      hideDraft()
      report()
    })

    success.querySelector('button').addEventListener('click', () => {
      success.hidden = true
      form.hidden = false
      form.querySelector('[name="type"]:checked').focus()
    })

    form.addEventListener('submit', async (event) => {
      event.preventDefault()
      if (fields.disabled || form.hidden) return
      hideDraft()
      const invalid = names
        .map((name) => form.elements.namedItem(name))
        .filter((input) => !validate(input))
      if (invalid.length) {
        report('Please check the highlighted fields.', 'error')
        invalid[0].focus()
        return
      }
      const data = Object.fromEntries(new FormData(form))
      for (const key of names) data[key] = data[key].trim()
            if (location.protocol === 'file:' || INGESTION_ID.startsWith('PASTE_')) {
        emailOption(data, true)
        return
      }
      fields.disabled = true
      form.setAttribute('aria-busy', 'true')
      submit.querySelector('span').textContent = 'Sending…'
      report('Sending your request…')
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 18000)
      try {
        const response = await fetch(INGESTION_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            IngestionId: INGESTION_ID,
            IngestionSecret: INGESTION_SECRET,
          },
          // The field names (including the spelling of bussiness_email) match the earlier Ravity site.
          body: JSON.stringify([
            {
              action: 'add user',
              requesttype: data.type === 'access' ? 'Request Access' : 'Request Demo',
              fullname: data.fullName,
              bussiness_email: data.email,
              company: data.company,
              login_email: data.email,
              jobtitle: data.jobTitle,
              additionalinfo: data.additionalInfo,
            },
          ]),
          signal: controller.signal,
        })
        if (response.ok) {
          form.reset()
          form.hidden = true
          report()
          success.querySelector('p').textContent =
            data.type === 'demo'
              ? 'Thank you. Our team will be in touch to arrange your demo.'
              : 'Thank you. Our team will be in touch about platform access.'
          success.hidden = false
          success.querySelector('h2').focus()
        } else if ([400, 413, 422].includes(response.status)) {
          report('We couldn’t accept these details. Check your entries and try again.', 'error')
        } else {
          emailOption(data, false)
        }
      } catch {
        emailOption(data, false)
      } finally {
        clearTimeout(timer)
        fields.disabled = false
        form.removeAttribute('aria-busy')
        submit.querySelector('span').textContent = 'Submit request'
      }
    })
    submit.disabled = false
  }
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', init, { once: true })
  else init()
})()
