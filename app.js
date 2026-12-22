const projects = [
  {
    name: 'Nomad Ops',
    category: 'GitOps dashboard redesign',
    summary: 'I didn’t like how Nomad Ops looked, so I redesigned it.',
    url: 'https://github.com/ReaperDxni/Nomad-Ops-Redesign',
    views: [
      [
        'nomad',
        'Applications',
        'I gave each app its own card and put the status right next to the name. The filters live in the sidebar.',
      ],
      [
        'resources',
        'Resource tree',
        'I laid out the resource tree from left to right. It starts with the Git repo and branches out into jobs, task groups and individual tasks.',
      ],
    ],
    colors: ['#7351ff', '#9786ff', '#c5caff8c', '#7861d952'],
    logo: '<path fill-rule="evenodd" d="M2 5 12 0l10 5v14l-10 5-10-5zm5 12V6l3 1.4 4 7.1V8l3-1.6V18l-3 1.4-4-7V18z"/>',
  },
  {
    name: 'Mango',
    category: 'Open-source coding workspace',
    summary:
      'Mango is an open-source workspace we built so developers can run coding agents in parallel and review their work in one place.',
    url: 'https://github.com/ReaperMaga/mango',
    views: [
      [
        'mango',
        'Workspace',
        'Mango brings Claude Code, Codex and OpenCode into the same project. Each agent can work on its own branch while the developer reviews diffs, runs tests and commits changes in place.',
      ],
      [
        'mango-approvals',
        'Approvals',
        'With several agents running, a single decision can hold up a whole task. Mango brings the proposed command and its purpose into the conversation, where developers can approve it once or set a rule for future runs.',
      ],
    ],
    colors: ['#ea6a10', '#ffb04e', '#ffd196ad', '#ce702755'],
    logo: '<path transform="scale(.2)" d="M61 30C80 23 99 37 97 59C95 84 77 104 52 106C31 108 15 98 15 83C15 69 29 63 34 49C39 37 48 32 61 30ZM63 24C64 11 77 5 94 9C90 22 78 28 63 24Z"/>',
  },
  {
    name: 'Mango Plugins',
    collection: true,
    category: 'Plugin suite for Mango',
    summary:
      'I created three plugins that bring agent coordination, session replay and a Discord server designer into Mango.',
    url: 'https://github.com/ReaperDxni/mango-plugins',
    views: [
      [
        'mission-control',
        'Mission Control',
        'Mission Control brings agent teams across projects onto one board. Developers can see who owns each task, answer questions and approve commands without switching chats.',
      ],
      [
        'flight-recorder',
        'Flight Recorder',
        'Flight Recorder turns a session into a timeline of prompts, replies, diffs and screenshots. Developers can trace a change back to the original request and share the relevant steps.',
      ],
      [
        'server-designer',
        'Discord Server Designer',
        'Community teams can plan channels and roles in Mango, preview access as a member or moderator and export the complete server layout as JSON.',
      ],
    ],
    colors: ['#3062ee', '#538cff', '#aeeafaac', '#305eee60'],
    logo: '<path d="M2 4h6a3.5 3.5 0 1 1 7 0h5v5a3.5 3.5 0 1 1 0 7v5h-6a3 3 0 1 0-6 0H2v-6a3 3 0 1 0 0-6z"/>',
  },
  {
    name: 'CC Discord Bot',
    category: 'Standalone bot for Crop Chop',
    summary:
      'I built this standalone bot exclusively for the Crop Chop Discord server, with custom features for player onboarding, bug reports and support.',
    url: 'https://github.com/ReaperDxni/CC-Discord-Bot',
    views: [
      [
        'cc-discord-bot',
        'Dashboard',
        'I use the dashboard to check the bot against Crop Chop’s roles and channels. It catches issues like a missing permission that would stop the bot from welcoming new players.',
      ],
      [
        'messages',
        'Simulator',
        'I built the simulator to test changes without touching the live server. I can open a ticket as a player, switch to a moderator and check what each side sees.',
      ],
    ],
    colors: ['#08886b', '#50caad', '#b9efccae', '#26665549'],
    logo: '<path d="M11 5v4a4 4 0 1 0 0 6v4a8 8 0 1 1 0-14zm12 0v4a4 4 0 1 0 0 6v4a8 8 0 1 1 0-14z"/>',
  },
  {
    name: 'JournalBridge',
    category: 'Accounting for Germany and Austria',
    summary:
      'I built JournalBridge to automate bookkeeping for businesses in Germany and Austria, from invoice capture to bank reconciliation.',
    url: 'https://journalbridge.net/',
    link: 'Live site',
    hasDarkPreview: true,
    views: [
      [
        'journalbridge-dashboard',
        'Dashboard',
        'JournalBridge puts the work that needs attention first. Business owners can see which invoices are overdue, which statements need reconciling and how much money is still outstanding.',
      ],
      [
        'journalbridge-documents',
        'Documents',
        'Email, mobile scans and uploads feed one searchable library. JournalBridge extracts invoice details, flags possible duplicates and keeps the original document linked to the accounting entry.',
      ],
      [
        'journalbridge-reconciliation',
        'Bank reconciliation',
        'JournalBridge suggests matches between bank transactions and open invoices. The accounting team can review each suggestion, confirm the payment and trace it back to the original document.',
      ],
    ],
    colors: ['#5548cf', '#9884ec', '#efc6f5ad', '#7766a962'],
    logo: '<path d="M8 3h4v12a6 6 0 0 1-12 0h4a2 2 0 0 0 4 0zM14 3h4c5 0 7 6 3.5 8.5C26 14 24 21 18 21h-4v-4h4c2.8 0 2.8-4 0-4h-1v-3h1c2.2 0 2.2-3.5 0-3.5h-1V21h-3z"/>',
  },
]
const asset = (key) => 'assets/projects/' + key + '.webp'
// JournalBridge publishes six 1120 × 700 demo screens in each vertical image.
function showJournalScreen(img, screen, dark) {
  img.crossOrigin = 'anonymous'
  img.referrerPolicy = 'no-referrer'
  img.style.objectPosition = 'center ' + screen * 20 + '%'
  const src = 'https://journalbridge.net/logto/sign-in-screens' + (dark ? '-dark' : '') + '.webp'
  if (img.src !== src) img.src = src
}
const viewIcons = {
  'journalbridge-dashboard': 'M3 3h7v10H3z M14 3h7v5h-7z M3 17h7v4H3z M14 12h7v9h-7z',
  'journalbridge-documents': 'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h6',
  'journalbridge-reconciliation': 'M3 8h18L12 3 3 8z M6 11v6 M12 11v6 M18 11v6 M3 21h18',
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
  moon: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  nomad: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  resources: 'M4 3v14q0 2 2 2h6 M4 8h8 M13 5h7v6h-7z M13 16h7v6h-7z',
  mango: 'M2 4h20v16H2z M8 4v16 M11 9l2.5 2.5L11 14 M15 14h3',
  'mango-approvals': 'M12 2l8 3v6q0 7-8 11-8-4-8-11V5z M8 12l3 3 5-6',
  'mission-control': 'M9 2h6v6H9z M2 16h6v6H2z M16 16h6v6h-6z M12 8v4 M5 16v-4h14v4',
  'flight-recorder': 'M2 12h3l3-8 5 16 3-12 2 4h4',
  'server-designer': 'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
  'cc-discord-bot': 'M3 3h7v10H3z M14 3h7v5h-7z M3 17h7v4H3z M14 12h7v9h-7z',
  messages: 'M3 4h18v13H9l-6 4z M8 9h8 M8 13h5',
}

function viewIcon(key) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + viewIcons[key] + '"/></svg>'
}

function pluginPreview([key, name]) {
  return (
    '<span class="plugin-strip" data-plugin="' +
    key +
    '">' +
    '<span class="plugin-name">' +
    viewIcon(key) +
    '<span>' +
    name +
    '</span></span>' +
    '<img draggable="false" alt="" src="' +
    asset(key) +
    '"></span>'
  )
}

const $ = (selector) => document.querySelector(selector)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const planes = $('.planes'),
  dock = $('.tabs'),
  detail = $('#detail')
let index = 0,
  gallery = false,
  paused = motion.matches
let elapsed = 0,
  last = performance.now(),
  x = 0,
  y = 0,
  mx = 0,
  my = 0
const duration = 5000
const tabs = [],
  cards = []
const siteTheme = $('.theme')
const isDark = () => document.documentElement.dataset.theme === 'dark'
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  const dark = isDark()
  siteTheme.setAttribute('aria-pressed', dark)
  siteTheme.title = dark ? 'Switch to light mode' : 'Switch to dark mode'
  siteTheme.innerHTML = viewIcon(dark ? 'sun' : 'moon')
  $('meta[name="theme-color"]').content = dark ? '#080911' : '#e9e9ff'
  projects.forEach((project, i) => {
    if (project.hasDarkPreview) {
      showJournalScreen(cards[i].querySelector('img'), 0, dark)
    }
  })
}
siteTheme.onclick = () => {
  const theme = isDark() ? 'light' : 'dark'
  applyTheme(theme)
  try {
    localStorage.setItem('portfolio-theme', theme)
  } catch {}
}
systemTheme.onchange = () => applyTheme(preferredTheme())
$('#total').textContent = String(projects.length).padStart(2, '0')
projects.forEach(({ name, logo, views, collection, hasDarkPreview }, i) => {
  const tab = document.createElement('button')
  tab.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24">' + logo + '</svg><span>' + name + '</span>'
  tab.setAttribute('aria-label', name)
  tab.title = name
  tab.onclick = () => select(i)
  dock.append(tab)
  tabs.push(tab)

  const card = document.createElement('button')
  card.className = 'panel'
  if (collection) {
    card.innerHTML = '<span class="plugin-cover">' + views.map(pluginPreview).join('') + '</span>'
  } else {
    const img = new Image()
    img.draggable = false
    img.alt = ''
    if (!hasDarkPreview) img.src = asset(views[0][0])
    card.append(img)
  }
  card.dataset.project = views[0][0]
  card.onclick = () => {
    if (!swiped) i === index ? openProject() : select(i)
  }
  planes.append(card)
  cards.push(card)
})
function backdrop(colors) {
  const [tone, glow, glow2, shade] = colors
  document.body.style.setProperty('--tone', tone)
  document.body.style.setProperty('--shade', shade)
  const light = document.createElement('div')
  light.className = 'light'
  light.style.setProperty('--glow', glow)
  light.style.setProperty('--glow2', glow2)
  const old = $('.sky').lastElementChild
  $('.sky').append(light)
  if (motion.matches) old.remove()
  else {
    light.animate([{ opacity: 0 }, {}], { duration: 900 })
    old.animate([{}, { opacity: 0 }], { duration: 900 }).finished.then(() => old.remove())
  }
}
function select(target, initial = false) {
  const count = projects.length
  const next = (target + count) % count
  elapsed = 0
  dock.style.setProperty('--progress', 0)
  if (next === index && !initial) return
  const direction = target === index - 1 || next === (index + count - 1) % count ? -1 : 1
  const previous = index
  const cardFocused = document.activeElement === cards[previous]
  index = next
  const project = projects[index]
  backdrop(project.colors)
  $('h1').textContent = project.name
  $('.summary').textContent = project.summary
  $('.category').textContent = project.category
  $('#number').textContent = String(index + 1).padStart(2, '0')
  tabs.forEach((tab, i) => tab.setAttribute('aria-current', i === index))
  cards.forEach((card, i) => {
    const offset = (i - index + count) % count
    const side = offset === 1 ? 1 : offset === count - 1 ? -1 : 0
    card.classList.toggle('active', i === index)
    card.classList.toggle('side', !!side)
    card.style.setProperty('--side', side)
    card.setAttribute('aria-hidden', i !== index)
    card.tabIndex = i === index ? 0 : -1
    const project = projects[i]
    const contents = project.collection ? ' — ' + project.views.map((view) => view[1]).join(', ') : ''
    card.setAttribute('aria-label', project.name + (i === index ? ' details' : ' preview') + contents)
    card
      .getAnimations()
      .filter((a) => a.constructor.name === 'Animation')
      .forEach((a) => a.cancel())
  })
  if (cardFocused) cards[index].focus({ preventScroll: true })
  if (motion.matches || initial) return
  $('.text').animate([{ transform: 'translateY(16px)', opacity: 0, filter: 'blur(8px)' }, {}], {
    duration: 590,
    easing: 'ease-out',
  })
  if (!gallery) {
    const fly = (side, angle) =>
      'translate3d(' +
      side * 36 +
      '%,' +
      -side * 8 +
      '%,-460px) rotateY(' +
      angle +
      'deg) rotateZ(' +
      side * 10 +
      'deg)'
    cards[previous].animate(
      [
        { opacity: 1, transform: getComputedStyle(cards[index]).transform },
        { opacity: 0, transform: fly(-direction, 45 * direction) },
      ],
      { duration: 570, easing: 'cubic-bezier(.4,0,.4,1)' },
    )
    cards[index].animate([{ opacity: 0, transform: fly(direction, -60 * direction) }, {}], {
      duration: 925,
      easing: 'cubic-bezier(.18,.75,.19,1)',
    })
  }
}
const contactCard = $('#contact-card')
const address = $('#email-address')
const copyStatus = $('.copy-status')
let copyTimer
$('.email').onclick = () => contactCard.showModal()
function openContactLink() {
  if (location.hash === '#contact' && !contactCard.open) contactCard.showModal()
}
addEventListener('hashchange', openContactLink)
openContactLink()
$('.close-contact').onclick = () => contactCard.close()
contactCard.onclick = (event) => {
  if (event.target === contactCard) contactCard.close()
}
contactCard.onclose = () => {
  if (location.hash === '#contact') history.replaceState(null, '', location.pathname + location.search)
  clearTimeout(copyTimer)
  copyStatus.textContent = ''
}
$('.copy-email').onclick = async () => {
  try {
    await navigator.clipboard.writeText(address.textContent)
    if (!contactCard.open) return
    copyStatus.textContent = 'Email copied'
  } catch {
    if (!contactCard.open) return
    window.getSelection().selectAllChildren(address)
    copyStatus.textContent = 'Select and copy manually'
  }
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => (copyStatus.textContent = ''), 2400)
}

const contactForm = $('#contact-form')
const sendButton = $('.send-message')
const sendLabel = sendButton.querySelector('span')
const formStatus = $('.form-status')
let useFormPage = false
contactForm.oninput = (event) => {
  event.target.setCustomValidity('')
  formStatus.textContent = ''
  useFormPage = false
  sendLabel.textContent = 'Send message'
}
contactForm.onsubmit = async (event) => {
  if (sendButton.disabled || contactForm.elements._honey.value) {
    event.preventDefault()
    return
  }
  const fields = contactForm.querySelectorAll('[required]')
  for (const field of fields) {
    if (!field.value.trim()) {
      event.preventDefault()
      field.setCustomValidity('Please fill in this field.')
      field.reportValidity()
      return
    }
  }
  contactForm.elements._subject.value = '[Portfolio] ' + contactForm.elements.subject.value.trim()
  // Only retry as a regular form POST when the visitor explicitly asks to.
  if (useFormPage) return
  event.preventDefault()
  const data = new URLSearchParams(new FormData(contactForm))
  const endpoint = new URL(contactForm.action)
  endpoint.pathname = '/ajax' + endpoint.pathname
  formStatus.textContent = ''
  sendButton.disabled = true
  sendLabel.textContent = 'Sending…'
  fields.forEach((field) => (field.readOnly = true))
  const controller = new AbortController()
  const slowTimer = setTimeout(() => {
    sendLabel.textContent = 'Waiting for FormSubmit…'
  }, 8000)
  const timer = setTimeout(() => controller.abort(), 45000)
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
      signal: controller.signal,
    })
    const result = await response.json()
    // FormSubmit can report pending activation in a 200 response.
    if (/\b(?:activation|activate|will be actived|not (?:yet )?activ(?:e|ated))\b/i.test(result.message)) {
      formStatus.textContent =
        'FormSubmit is waiting for Daniel to confirm his email. Your draft is still here. You can copy his address above.'
      return
    }
    if (!response.ok || (result.success !== true && result.success !== 'true')) {
      throw new Error('Submission not confirmed')
    }
    contactForm.reset()
    formStatus.textContent = 'Thanks! Your message has been submitted.'
  } catch {
    useFormPage = true
    const reason = controller.signal.aborted
      ? 'FormSubmit took too long to respond.'
      : 'FormSubmit didn’t confirm delivery.'
    formStatus.textContent = reason + ' Your draft is still here. Retry in a new tab or copy my email address above.'
  } finally {
    clearTimeout(slowTimer)
    clearTimeout(timer)
    fields.forEach((field) => (field.readOnly = false))
    sendButton.disabled = false
    sendLabel.textContent = useFormPage ? 'Retry via FormSubmit' : 'Send message'
    if (contactCard.open) formStatus.scrollIntoView({ block: 'nearest' })
  }
}

const collection = $('.collection')
const back = $('.back')
const viewer = $('.viewer')
const zoom = $('.enlarge')
const views = $('#views')
const preview = zoom.querySelector('img')
const themeButton = $('.preview-theme')
function setPreviewTheme(dark) {
  themeButton.setAttribute('aria-pressed', dark)
  themeButton.innerHTML = viewIcon(dark ? 'sun' : 'moon')
  themeButton.title = dark ? 'Show light mode' : 'Show dark mode'
}
themeButton.onclick = () => {
  setPreviewTheme(themeButton.getAttribute('aria-pressed') !== 'true')
  showView(viewIndex)
}
let viewIndex = 0

function setZoom(enabled, point) {
  const box = preview.getBoundingClientRect()
  const x = point?.detail ? (point.clientX - box.left) / box.width : 0.5
  const y = point?.detail ? (point.clientY - box.top) / box.height : 0.5
  detail.classList.toggle('zoomed', enabled)
  zoom.setAttribute('aria-label', enabled ? 'Zoom out' : 'Zoom in')
  viewer.scrollTo(
    enabled ? viewer.scrollWidth * x - viewer.clientWidth / 2 : 0,
    enabled ? viewer.scrollHeight * y - viewer.clientHeight / 2 : 0,
  )
}
zoom.onclick = (e) => setZoom(!detail.classList.contains('zoomed'), e)
function showCollection(visible) {
  collection.hidden = !visible
  viewer.hidden = visible
  views.hidden = visible || projects[index].views.length < 2
  $('#caption').hidden = visible
  back.hidden = visible || !projects[index].collection
  detail.scrollTop = 0
}

function showView(target) {
  showCollection(false)
  const items = projects[index].views
  viewIndex = (target + items.length) % items.length
  const [key, caption, description] = items[viewIndex]
  const dark = themeButton.getAttribute('aria-pressed') === 'true'
  if (projects[index].hasDarkPreview) {
    showJournalScreen(preview, viewIndex, dark)
  } else {
    preview.style.removeProperty('object-position')
    preview.removeAttribute('crossorigin')
    preview.src = asset(key)
  }
  preview.alt = projects[index].name + ' — ' + caption + (dark ? ' in dark mode' : '')
  $('#caption').textContent = description
  Array.from(views.children).forEach((btn, i) => btn.setAttribute('aria-pressed', i === viewIndex))
  if (!motion.matches) {
    preview.animate(
      [
        { opacity: 0.25, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 280, easing: 'ease-out' },
    )
  }
}
function openProject() {
  const p = projects[index]
  themeButton.hidden = !p.hasDarkPreview
  setPreviewTheme(!!p.hasDarkPreview && isDark())
  $('#detailtitle span').textContent = p.name
  $('#detailtitle svg').innerHTML = p.logo
  $('#project-link span').textContent = p.link || 'GitHub'
  $('#project-link').href = p.url
  detail.style.setProperty('--highlight', p.colors[1])
  views.replaceChildren()
  collection.replaceChildren()
  if (p.collection) {
    p.views.forEach(([key, name, description], i) => {
      const item = document.createElement('button')
      item.dataset.plugin = key
      item.innerHTML =
        '<img alt="" src="' +
        asset(key) +
        '"><span class="plugin-info"><strong>' +
        viewIcon(key) +
        name +
        '</strong><span>' +
        description +
        '</span></span><svg class="up" aria-hidden="true"><use href="#arrow"/></svg>'
      item.onclick = () => {
        showView(i)
        back.focus({ preventScroll: true })
      }
      collection.append(item)
    })
  }
  if (p.views.length > 1)
    p.views.forEach(([key, caption], i) => {
      const btn = document.createElement('button')
      btn.innerHTML = viewIcon(key) + '<span>' + caption + '</span>'
      btn.onclick = () => showView(i)
      views.append(btn)
    })
  if (p.collection) showCollection(true)
  else showView(0)
  detail.showModal()
  detail.scrollTop = 0
}
back.onclick = () => {
  setZoom(false)
  showCollection(true)
  collection.children[viewIndex].focus({ preventScroll: true })
}
$('.open').onclick = openProject
$('.dismiss').onclick = () => detail.close()
detail.onclose = () => setZoom(false)
detail.onclick = (e) => {
  if (e.target === detail) detail.close()
}
detail.oncancel = (e) => {
  if (detail.classList.contains('zoomed')) {
    e.preventDefault()
    setZoom(false)
  }
}
detail.onkeydown = (e) => {
  if (e.key === 'Escape' && detail.classList.contains('zoomed')) {
    e.preventDefault()
    setZoom(false)
    return
  }
  if (views.hidden || detail.classList.contains('zoomed')) return
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    showView(viewIndex + (e.key === 'ArrowRight' ? 1 : -1))
    if (views.contains(document.activeElement)) views.children[viewIndex].focus()
  }
}
let swipeStart
viewer.ontouchstart = (e) => {
  swipeStart = e.touches.length === 1 ? e.touches[0] : null
}
viewer.ontouchend = (e) => {
  if (!swipeStart || views.hidden || detail.classList.contains('zoomed')) return
  const dx = e.changedTouches[0].clientX - swipeStart.clientX
  const dy = e.changedTouches[0].clientY - swipeStart.clientY
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    e.preventDefault()
    showView(viewIndex + (dx < 0 ? 1 : -1))
  }
}
document.querySelectorAll('.modes button').forEach((btn) => {
  btn.onclick = () => {
    gallery = btn.dataset.view === 'gallery'
    document.body.classList.toggle('gallery', gallery)
    document.querySelectorAll('.modes button').forEach((el) => el.setAttribute('aria-pressed', el === btn))
    elapsed = 0
  }
})
function pause(value) {
  paused = value
  $('.autoplay').setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow')
  $('.autoplay use').setAttribute('href', paused ? '#play' : '#pause')
}
$('.autoplay').onclick = () => pause(!paused)
$('.prev').onclick = () => select(index - 1)
$('.next').onclick = () => select(index + 1)
motion.onchange = () => pause(motion.matches)
addEventListener('keydown', (e) => {
  if ($('dialog[open]')) return
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    select(index + (e.key === 'ArrowRight' ? 1 : -1))
    if (dock.contains(e.target)) tabs[index].focus({ preventScroll: true })
  }
  if (e.code === 'Space' && e.target === document.body) {
    e.preventDefault()
    pause(!paused)
  }
})
let start,
  swiped = false
planes.onpointerdown = (e) => {
  start = e.clientX
  swiped = false
  e.target.setPointerCapture(e.pointerId)
}
planes.onpointercancel = () => {
  start = undefined
}
planes.onpointerup = (e) => {
  if (start !== undefined && Math.abs(e.clientX - start) > 40) {
    swiped = true
    select(index + (start > e.clientX ? 1 : -1))
    setTimeout(() => (swiped = false), 350)
  }
  start = undefined
}
addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return
  mx = e.clientX / innerWidth - 0.5
  my = e.clientY / innerHeight - 0.5
})
function tick(now) {
  const dt = Math.max(0, Math.min(now - last, 100))
  last = now
  if (!paused && !document.hidden && !$('dialog[open]') && start === undefined) {
    elapsed += dt
    if (elapsed >= duration) select(index + 1)
    dock.style.setProperty('--progress', elapsed / duration)
  }
  if (!motion.matches && !gallery) {
    x += (mx - x) * 0.065
    y += (my - y) * 0.065
    planes.style.setProperty('--x', 7 - y * 11 + 'deg')
    planes.style.setProperty('--y', -14 + x * 16 + 'deg')
    planes.style.setProperty('--float', Math.sin(now / 1100) * 7 + 'px')
  } else planes.style.removeProperty('--float')
  requestAnimationFrame(tick)
}
applyTheme(document.documentElement.dataset.theme)
select(0, true)
pause(paused)
requestAnimationFrame(tick)
