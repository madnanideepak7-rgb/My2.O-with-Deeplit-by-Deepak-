/* ME 2.0 · Spiritual Section
   Modular sequential scripture reader.
   Scripture contract: { id, title, language, steps: [{ id, section, number, verses[] }] }
   Future Quran/Bible content can use the same contract without changing the progression engine.
*/
(function () {
  'use strict';

  const STORAGE_KEY = 'me20-spiritual-v1';

  const scriptureCatalog = {
    hanumanChalisa: {
      id: 'hanumanChalisa',
      title: 'श्री हनुमान चालीसा 🙏',
      language: 'hi',
      steps: [
        {id:'opening-1',section:'दोहा',number:'1',verses:['श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि। बरनउँ रघुबर बिमल जसु, जो दायकु फल चारि॥']},
        {id:'opening-2',section:'दोहा',number:'2',verses:['बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार। बल बुद्धि विद्या देहु मोहिं, हरहु कलेस बिकार॥']},

        {id:'chaupai-1-2',section:'॥ चौपाई ॥',number:'1–2',verses:[
          'जय हनुमान ज्ञान गुन सागर। जय कपीस तिहुँ लोक उजागर॥',
          'राम दूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा॥'
        ]},
        {id:'chaupai-3-4',section:'॥ चौपाई ॥',number:'3–4',verses:[
          'महाबीर बिक्रम बजरंगी। कुमति निवार सुमति के संगी॥',
          'कंचन बरन बिराज सुबेसा। कानन कुण्डल कुंचित केसा॥'
        ]},
        {id:'chaupai-5-6',section:'॥ चौपाई ॥',number:'5–6',verses:[
          'हाथ बज्र औ ध्वजा बिराजै। काँधे मूँज जनेऊ साजै॥',
          'शंकर सुवन केसरी नंदन। तेज प्रताप महा जग वंदन॥'
        ]},
        {id:'chaupai-7-8',section:'॥ चौपाई ॥',number:'7–8',verses:[
          'विद्यावान गुनी अति चातुर। राम काज करिबे को आतुर॥',
          'प्रभु चरित्र सुनिबे को रसिया। राम लखन सीता मन बसिया॥'
        ]},
        {id:'chaupai-9-10',section:'॥ चौपाई ॥',number:'9–10',verses:[
          'सूक्ष्म रूप धरि सियहिं दिखावा। बिकट रूप धरि लंक जरावा॥',
          'भीम रूप धरि असुर सँहारे। रामचंद्र के काज सँवारे॥'
        ]},
        {id:'chaupai-11-12',section:'॥ चौपाई ॥',number:'11–12',verses:[
          'लाय सजीवन लखन जियाए। श्रीरघुबीर हरषि उर लाए॥',
          'रघुपति कीन्ही बहुत बड़ाई। तुम मम प्रिय भरतहि सम भाई॥'
        ]},
        {id:'chaupai-13-14',section:'॥ चौपाई ॥',number:'13–14',verses:[
          'सहस बदन तुम्हरो जस गावैं। अस कहि श्रीपति कंठ लगावैं॥',
          'सनकादिक ब्रह्मादि मुनीसा। नारद सारद सहित अहीसा॥'
        ]},
        {id:'chaupai-15-16',section:'॥ चौपाई ॥',number:'15–16',verses:[
          'जम कुबेर दिगपाल जहाँ ते। कबि कोबिद कहि सके कहाँ ते॥',
          'तुम उपकार सुग्रीवहिं कीन्हा। राम मिलाय राज पद दीन्हा॥'
        ]},
        {id:'chaupai-17-18',section:'॥ चौपाई ॥',number:'17–18',verses:[
          'तुम्हरो मंत्र बिभीषण माना। लंकेश्वर भए सब जग जाना॥',
          'जुग सहस्र जोजन पर भानू। लील्यो ताहि मधुर फल जानू॥'
        ]},
        {id:'chaupai-19-20',section:'॥ चौपाई ॥',number:'19–20',verses:[
          'प्रभु मुद्रिका मेलि मुख माहीं। जलधि लाँघि गए अचरज नाहीं॥',
          'दुर्गम काज जगत के जेते। सुगम अनुग्रह तुम्हरे तेते॥'
        ]},
        {id:'chaupai-21-22',section:'॥ चौपाई ॥',number:'21–22',verses:[
          'राम दुआरे तुम रखवारे। होत न आज्ञा बिनु पैसारे॥',
          'सब सुख लहै तुम्हारी सरना। तुम रक्षक काहू को डर ना॥'
        ]},
        {id:'chaupai-23-24',section:'॥ चौपाई ॥',number:'23–24',verses:[
          'आपन तेज सम्हारो आपै। तीनों लोक हाँक तें काँपै॥',
          'भूत पिसाच निकट नहिं आवै। महाबीर जब नाम सुनावै॥'
        ]},
        {id:'chaupai-25-26',section:'॥ चौपाई ॥',number:'25–26',verses:[
          'नासै रोग हरै सब पीरा। जपत निरंतर हनुमत बीरा॥',
          'संकट तें हनुमान छुड़ावै। मन क्रम बचन ध्यान जो लावै॥'
        ]},
        {id:'chaupai-27-28',section:'॥ चौपाई ॥',number:'27–28',verses:[
          'सब पर राम तपस्वी राजा। तिनके काज सकल तुम साजा॥',
          'और मनोरथ जो कोई लावै। सोइ अमित जीवन फल पावै॥'
        ]},
        {id:'chaupai-29-30',section:'॥ चौपाई ॥',number:'29–30',verses:[
          'चारों जुग परताप तुम्हारा। है परसिद्ध जगत उजियारा॥',
          'साधु संत के तुम रखवारे। असुर निकंदन राम दुलारे॥'
        ]},
        {id:'chaupai-31-32',section:'॥ चौपाई ॥',number:'31–32',verses:[
          'अष्ट सिद्धि नौ निधि के दाता। अस बर दीन जानकी माता॥',
          'राम रसायन तुम्हरे पासा। सदा रहो रघुपति के दासा॥'
        ]},
        {id:'chaupai-33-34',section:'॥ चौपाई ॥',number:'33–34',verses:[
          'तुम्हरे भजन राम को पावै। जनम जनम के दुख बिसरावै॥',
          'अंत काल रघुबर पुर जाई। जहाँ जन्म हरि-भक्त कहाई॥'
        ]},
        {id:'chaupai-35-36',section:'॥ चौपाई ॥',number:'35–36',verses:[
          'और देवता चित्त न धरई। हनुमत सेइ सर्व सुख करई॥',
          'संकट कटै मिटै सब पीरा। जो सुमिरै हनुमत बलबीरा॥'
        ]},
        {id:'chaupai-37-38',section:'॥ चौपाई ॥',number:'37–38',verses:[
          'जय जय जय हनुमान गोसाईं। कृपा करहु गुरुदेव की नाईं॥',
          'जो सत बार पाठ कर कोई। छूटहि बंदि महा सुख होई॥'
        ]},
        {id:'chaupai-39-40',section:'॥ चौपाई ॥',number:'39–40',verses:[
          'जो यह पढ़ै हनुमान चालीसा। होय सिद्धि साखी गौरीसा॥'
        ]},
        {id:'closing-doha',section:'॥ दोहा ॥',number:'अंतिम',verses:[
          'पवनतनय संकट हरन, मंगल मूरति रूप। राम लखन सीता सहित, हृदय बसहु सुर भूप॥'
        ]}
      ]
    }
  };

  const freshState = () => ({
    gateUnlocked: false,
    activeStep: 0,
    expandedStep: null,
    completed: {},
    colors: { gate: 'yellow', steps: {} },
    completedAt: {},
    updatedAt: null
  });

  function loadState() {
    let stored = {};
    try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; } catch (_) {}
    const state = Object.assign(freshState(), stored);
    state.completed = state.completed && typeof state.completed === 'object' ? state.completed : {};
    state.colors = state.colors && typeof state.colors === 'object' ? state.colors : {gate:'yellow',steps:{}};
    state.colors.steps = state.colors.steps && typeof state.colors.steps === 'object' ? state.colors.steps : {};
    state.completedAt = state.completedAt && typeof state.completedAt === 'object' ? state.completedAt : {};
    const steps = scriptureCatalog.hanumanChalisa.steps;
    state.activeStep = Math.max(0, Math.min(steps.length, Number(state.activeStep) || 0));
    if (state.gateUnlocked) state.colors.gate = 'orange';
    steps.forEach(step => {
      state.colors.steps[step.id] = state.completed[step.id] ? 'orange' : (state.colors.steps[step.id] || 'yellow');
    });
    return state;
  }

  let progress = loadState();

  function persist() {
    progress.updatedAt = new Date().toISOString();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
    catch (error) { console.warn('Spiritual progress could not be saved.', error); }
  }

  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);

  const isDone = step => !!progress.completed[step.id];

  function renderStep(step, index) {
    const done = isDone(step);
    const current = progress.gateUnlocked && index === progress.activeStep && !done;
    const locked = !done && !current;
    const expanded = progress.expandedStep === index && (done || current);
    const color = done || (current && expanded) ? 'orange' : 'yellow';
    const content = step.verses.map(v => `<p class="sp-verse">${escapeHTML(v)}</p>`).join('');

    let action = '';
    if (done) action = '<span class="sp-status sp-status-orange">✓ पूर्ण · समीक्षा उपलब्ध</span>';
    else if (current && expanded) action = `<button class="sp-complete" type="button" data-sp-complete="${index}">इस भाग को पूरा करें →</button>`;
    else if (current) action = `<button class="sp-open" type="button" data-sp-open="${index}">पढ़ने के लिए खोलें</button>`;
    else action = '<span class="sp-status sp-status-yellow">🔒 आगे का क्रम बंद है</span>';

    return `<article class="sp-step sp-step-${color}${locked ? ' is-locked' : ''}${expanded ? ' is-expanded' : ''}" data-sp-step="${index}">
      <div class="sp-step-head">
        <div class="sp-step-meta"><span class="sp-step-section">${escapeHTML(step.section)}</span><span class="sp-step-number">${escapeHTML(step.number)}</span></div>
        <div class="sp-step-actions">${action}</div>
      </div>
      ${expanded ? `<div class="sp-reading" lang="hi">${content}</div>` : `<div class="sp-collapsed-note">${done ? 'पूरा किया गया भाग · खोलकर दोबारा पढ़ें' : current ? 'यह अगला निर्धारित पाठ है।' : 'यह भाग पिछले चरण के पूरा होने पर खुलेगा।'}</div>`}
      ${done ? `<button class="sp-review" type="button" data-sp-review="${index}" aria-expanded="${expanded}">${expanded ? 'पाठ बंद करें' : 'दोबारा पढ़ें'}</button>` : ''}
    </article>`;
  }

  function renderSpiritualSection() {
    const book = scriptureCatalog.hanumanChalisa;
    const steps = book.steps;
    const doneCount = steps.filter(isDone).length;
    const allDone = doneCount === steps.length;
    const gated = !progress.gateUnlocked;
    let lastSection = '';
    const rows = [];

    steps.forEach((step, index) => {
      if (step.section !== lastSection) {
        rows.push(`<h3 class="sp-section-title">${escapeHTML(step.section)}</h3>`);
        lastSection = step.section;
      }
      rows.push(renderStep(step, index));
    });

    return `<section class="sp-root" aria-labelledby="sp-title">
      <div class="sp-intro">
        <div class="eyebrow">OPTIONAL REFLECTION · SEQUENTIAL READING</div>
        <h1 id="sp-title">Spiritual &amp; Sacred Texts</h1>
        <p class="sub">एक समय में एक भाग पढ़ें। अगला भाग तभी खुलेगा जब वर्तमान भाग पूरा किया जाएगा।</p>
      </div>

      <button type="button" class="sp-ram-gate ${progress.gateUnlocked ? 'is-orange' : 'is-yellow'}" data-sp-gate aria-pressed="${progress.gateUnlocked}">
        <span class="sp-gate-icon">${progress.gateUnlocked ? '🟠' : '🔒'}</span>
        <span><strong>॥ श्री राम ॥</strong><small>${progress.gateUnlocked ? 'द्वार खुल गया · पाठ आरम्भ करें' : 'आरम्भ करने के लिए यहाँ स्पर्श करें'}</small></span>
        <span class="sp-gate-state">${progress.gateUnlocked ? 'UNLOCKED' : 'LOCKED'}</span>
      </button>

      <div class="sp-progress-row"><span>पाठ की प्रगति</span><strong>${doneCount} / ${steps.length}</strong></div>
      <div class="sp-progress-track" role="progressbar" aria-label="Hanuman Chalisa reading progress" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${doneCount}">
        <span style="width:${Math.round(doneCount / steps.length * 100)}%"></span>
      </div>

      <div class="sp-lock-shell ${gated ? 'is-gated' : 'is-open'}" aria-disabled="${gated}" ${gated ? 'inert' : ''}>
        <div class="sp-scripture-content">
          <div class="sp-book-heading"><span class="sp-book-symbol">🙏</span><div><h2>${escapeHTML(book.title)}</h2><p>श्री हनुमान चालीसा · क्रमबद्ध पाठ</p></div></div>
          ${rows.join('')}
          ${allDone ? '<div class="sp-finish" role="status"><strong>🙏 जय श्री राम! जय बजरंगबली! 🙏</strong><p>श्री हनुमान चालीसा का क्रमबद्ध पाठ पूर्ण हुआ।</p></div>' : ''}
        </div>
        ${gated ? '<div class="sp-lock-overlay" aria-hidden="true"><span>🔒</span><strong>श्री राम द्वार बंद है</strong><small>ऊपर के पीले द्वार को सक्रिय करें।</small></div>' : ''}
      </div>

      <div class="sp-footer-actions">
        <button type="button" class="sp-reset" data-sp-reset>प्रगति रीसेट करें</button>
        <span>प्रगति इसी डिवाइस के ब्राउज़र में सुरक्षित रहती है।</span>
      </div>
    </section>`;
  }

  document.addEventListener('click', event => {
    const gate = event.target.closest('[data-sp-gate]');
    if (gate) {
      if (!progress.gateUnlocked) {
        progress.gateUnlocked = true;
        progress.colors.gate = 'orange';
        progress.activeStep = 0;
        progress.expandedStep = null;
        persist();
        if (typeof window.render === 'function') window.render();
      }
      return;
    }

    const open = event.target.closest('[data-sp-open]');
    if (open) {
      const index = Number(open.dataset.spOpen);
      if (!progress.gateUnlocked || index !== progress.activeStep) return;
      progress.expandedStep = index;
      const step = scriptureCatalog.hanumanChalisa.steps[index];
      progress.colors.steps[step.id] = 'orange';
      persist();
      if (typeof window.render === 'function') window.render();
      return;
    }

    const review = event.target.closest('[data-sp-review]');
    if (review) {
      const index = Number(review.dataset.spReview);
      const step = scriptureCatalog.hanumanChalisa.steps[index];
      if (!isDone(step)) return;
      progress.expandedStep = progress.expandedStep === index ? null : index;
      persist();
      if (typeof window.render === 'function') window.render();
      return;
    }

    const complete = event.target.closest('[data-sp-complete]');
    if (complete) {
      const index = Number(complete.dataset.spComplete);
      const step = scriptureCatalog.hanumanChalisa.steps[index];
      if (!progress.gateUnlocked || index !== progress.activeStep || !step || isDone(step)) return;
      progress.completed[step.id] = true;
      progress.colors.steps[step.id] = 'orange';
      progress.completedAt[step.id] = new Date().toISOString();
      progress.activeStep = Math.min(index + 1, scriptureCatalog.hanumanChalisa.steps.length);
      progress.expandedStep = null;
      persist();
      if (typeof window.render === 'function') window.render();
      return;
    }

    const reset = event.target.closest('[data-sp-reset]');
    if (reset && window.confirm('क्या आप Spiritual Section की पूरी प्रगति रीसेट करना चाहते हैं?')) {
      progress = freshState();
      persist();
      if (typeof window.render === 'function') window.render();
    }
  });

  window.renderSpiritualSection = renderSpiritualSection;
  window.getSpiritualScriptureCatalog = () => scriptureCatalog;
  window.getSpiritualProgress = () => JSON.parse(JSON.stringify(progress));
})();
