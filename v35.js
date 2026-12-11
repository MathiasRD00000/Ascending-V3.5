/* ASCEND 3.5 — editorial redesign, image-led discovery and motion system. */
'use strict';

const V35_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2200&q=88',
  skincare: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1400&q=86',
  skincareAlt: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1400&q=86',
  hair: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=86',
  wellness: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=86',
  movement: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=86',
  style: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=86',
  styleAlt: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=86',
  grooming: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1400&q=86',
  work: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=86',
  journal: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=86',
  sleep: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=86'
};

const V35_PALETTE_META = [
  {id:'ember',name:'Terracotta',desc:'Warm clay, espresso and parchment.',swatches:['#bd7252','#e5c5a7','#32241f']},
  {id:'lavender',name:'Orchid',desc:'Soft lilac with deep plum and chalk.',swatches:['#a58ac9','#d9c9e8','#392c49']},
  {id:'forest',name:'Olive grove',desc:'Moss, sage and warm stone.',swatches:['#78916f','#c6d0b5','#26382e']},
  {id:'sandstone',name:'Sandstone',desc:'Oat, caramel and dark walnut.',swatches:['#bd9a6a','#e6d8c2','#493a2c']},
  {id:'midnight',name:'Ink',desc:'Deep ink, soft silver and muted teal.',swatches:['#73949a','#c1cdca','#172b30']},
  {id:'rose',name:'Rosewood',desc:'Dusty rose, mauve and warm charcoal.',swatches:['#bd8190','#e3c4c6','#46323d']}
];
V34_PALETTES.splice(0, V34_PALETTES.length, ...V35_PALETTE_META);

function v35Image(category, fallback='hero') {
  const c = String(category || '').toLowerCase();
  if (c.includes('skin') || c.includes('acne') || c.includes('blackhead') || c.includes('pore')) return V35_IMAGES.skincare;
  if (c.includes('hair')) return V35_IMAGES.hair;
  if (c.includes('groom')) return V35_IMAGES.grooming;
  if (c.includes('style') || c.includes('wardrobe')) return V35_IMAGES.style;
  if (c.includes('sleep')) return V35_IMAGES.sleep;
  if (c.includes('movement') || c.includes('fitness') || c.includes('activity')) return V35_IMAGES.movement;
  if (c.includes('well')) return V35_IMAGES.wellness;
  if (c.includes('growth') || c.includes('confidence') || c.includes('develop')) return V35_IMAGES.work;
  return V35_IMAGES[fallback] || V35_IMAGES.hero;
}

function v35ImageBlock(src, alt, className='') {
  return `<div class="v35-image ${className}" style="--image-url:url('${src}')"><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async" onerror="this.closest('.v35-image')?.classList.add('image-failed')"></div>`;
}

function v35CategoryCards(limit=6) {
  const picks = [
    {id:'skincare-basics',title:'Skin & care',desc:'Simple routines, gentle guidance and practical answers.',img:V35_IMAGES.skincare,tag:'CARE EDIT',tone:'plum'},
    {id:'haircare',title:'Hair & grooming',desc:'Make everyday care feel simpler and more personal.',img:V35_IMAGES.hair,tag:'THE DAILY RITUAL',tone:'clay'},
    {id:'sleep',title:'Rest & reset',desc:'Create room for rest, recovery and calmer evenings.',img:V35_IMAGES.wellness,tag:'WELLBEING',tone:'moss'},
    {id:'style',title:'Personal style',desc:'Collect ideas and build around what you already own.',img:V35_IMAGES.style,tag:'THE STYLE JOURNAL',tone:'sand'},
    {id:'movement',title:'Movement',desc:'Explore enjoyable ways to move at your own pace.',img:V35_IMAGES.movement,tag:'MOVE YOUR WAY',tone:'olive'},
    {id:'personal-growth',title:'Personal growth',desc:'Small skills, ideas and habits that matter to you.',img:V35_IMAGES.work,tag:'GROWTH NOTES',tone:'ink'}
  ].slice(0,limit);
  return picks.map((c,i)=>`<button class="v35-category-card v35-reveal tone-${c.tone}" data-v35-category="${c.id}" style="--card-delay:${i*70}ms">
    <span class="v35-category-photo"><img src="${c.img}" alt="${esc(c.title)} inspiration" loading="lazy" onerror="this.closest('.v35-category-photo')?.classList.add('image-failed')"><i>${c.tag}</i></span>
    <span class="v35-category-copy"><b>${c.title}</b><small>${c.desc}</small><em>Explore <span>↗</span></em></span>
  </button>`).join('');
}

function v35ProgressPill(guide) {
  const p = v34Progress(guide);
  return `<span class="v35-progress-pill ${p.pct===100?'is-complete':p.pct?'is-active':''}">${p.pct===100?'Completed':p.pct?`${p.pct}% complete`:'New guide'}</span>`;
}

function v35GuideCard(guide, size='normal', index=0) {
  const p = v34Progress(guide), saved = state.savedGuides.includes(guide.id);
  const img = v35Image(guide.category);
  return `<article class="v35-guide-card v34-guide-card v35-reveal ${size==='feature'?'is-feature':''}" data-v34-category="${esc(guide.category)}" data-v34-status="${p.pct===100?'completed':p.pct>0?'in-progress':'new'}" data-v34-title="${esc((guide.title+' '+guide.summary+' '+guide.category).toLowerCase())}" data-tone="${v34CategoryTone(guide.category)}" style="--card-delay:${index*55}ms">
    <button class="v35-guide-image" data-v3-open-guide="${guide.id}" aria-label="Open ${esc(guide.title)}"><img src="${img}" alt="${esc(guide.category)} editorial photography" loading="lazy" onerror="this.closest('.v35-guide-image')?.classList.add('image-failed')"><span class="v35-image-shade"></span><span class="v35-guide-tag">${esc(guide.category)}</span><span class="v35-image-arrow">↗</span></button>
    <div class="v35-guide-copy"><div class="v35-guide-meta"><span>${esc(guide.level)}</span>${v35ProgressPill(guide)}</div><h3>${esc(guide.title)}</h3><p>${esc(guide.summary)}</p><div class="v35-guide-card-bottom"><span class="v35-mini-progress"><i style="width:${p.pct}%"></i></span><small>${p.done}/${p.total} steps</small><button class="v35-save" data-v3-action="toggle-save" data-guide-id="${guide.id}" aria-label="${saved?'Unsave':'Save'} ${esc(guide.title)}">${saved?'♥':'♡'}</button><button class="v35-open-text" data-v3-open-guide="${guide.id}">${p.pct===100?'Review':'Read guide'} <span>↗</span></button></div></div>
  </article>`;
}

function v35HeroHome() {
  const name = state.profile.name?.trim();
  const focus = V3_CATEGORIES.find(c=>c.id===state.personalization.mainFocus);
  const greeting = name ? `A little space for you, ${esc(name)}.` : 'Make space for what matters.';
  return `<section class="v35-home-hero v35-reveal">
    <img class="v35-home-hero-image" src="${V35_IMAGES.hero}" alt="Open landscape in soft golden light" fetchpriority="high" onerror="this.closest('.v35-home-hero')?.classList.add('image-failed')">
    <div class="v35-hero-grain"></div><div class="v35-home-hero-content"><span class="v35-eyebrow-light"><i></i> YOUR PERSONAL EDIT · ${niceDate().toUpperCase()}</span><h1>${greeting.split(',')[0]}<br><em>${greeting.includes(',')?greeting.split(',').slice(1).join(',').replace(/^\s*/,''): 'at your own pace.'}</em></h1><p>A calmer place to explore routines, learn something useful and keep the things you want to remember.</p><div class="v35-hero-actions"><button class="v35-button light" data-page="guides">Explore the guides <span>↗</span></button><button class="v35-text-light" data-page="personalize">Shape your space <span>→</span></button></div></div>
    <div class="v35-hero-side-note"><span>01 / EVERYDAY, EDITED</span><b>${focus?esc(focus.label):'Your next chapter'}</b><small>${focus?'Your current main focus':'Choose a focus that feels useful today.'}</small><button data-page="personalize">${focus?'Adjust focus':'Personalize'} ↗</button></div>
    <div class="v35-hero-index"><span>SCROLL TO EXPLORE</span><i></i></div>
  </section>`;
}

function v35HomePage() {
  const done = state.tasks.filter(t=>t.done).length, total = state.tasks.length;
  const focus = V3_CATEGORIES.find(c=>c.id===state.personalization.mainFocus);
  const selected = state.personalization.selectedCategories.map(id=>V3_CATEGORIES.find(c=>c.id===id)).filter(Boolean);
  const recs = v3RecommendedGuides();
  const recent = state.recentGuides.map(id=>window.ASCEND_GUIDES.find(g=>g.id===id)).filter(Boolean).slice(0,2);
  const featured = recs[0] || window.ASCEND_GUIDES[0];
  const savedCount = state.savedGuides.length;
  return `<div class="page-view v35-page v35-home-page">
    ${v35HeroHome()}
    <div class="v35-content-wrap">
      <section class="v35-intro-strip v35-reveal"><div><span class="v35-kicker">A PERSONAL SPACE, NOT A RACE</span><h2>Build a rhythm that <em>feels like yours.</em></h2></div><p>Useful ideas, thoughtful guides and small everyday tools. Explore what helps and leave the rest.</p><span class="v35-asterisk">✳</span></section>
      <section class="v35-focus-editorial v35-reveal">
        <div class="v35-focus-image"><img src="${v35Image(focus?.id||'skincare-basics')}" alt="${esc(focus?.label||'Personal focus')} editorial image" loading="lazy" onerror="this.closest('.v35-focus-image')?.classList.add('image-failed')"><span>YOUR CURRENT CHAPTER</span></div>
        <div class="v35-focus-copy"><span class="v35-kicker">THE PERSONAL EDIT · 01</span><h2>${focus?esc(focus.label):'Find your starting point.'}</h2><p>${focus?esc(focus.description):'Choose a few areas you want to explore and select one Main Focus. You can change your choices whenever your interests change.'}</p>${selected.length?`<div class="v35-interest-chips">${selected.filter(c=>c.id!==focus?.id).slice(0,4).map(c=>`<span>${c.icon} ${esc(c.label)}</span>`).join('')}${selected.length>5?`<span>+${selected.length-5}</span>`:''}</div>`:''}<button class="v35-link-button" data-page="personalize">${focus?'Edit your focus':'Choose your interests'} <span>↗</span></button></div>
      </section>
      <section class="v35-section v35-reveal"><div class="v35-section-heading"><div><span class="v35-kicker">CURATED FOR YOU · 02</span><h2>A good place to <em>begin.</em></h2><p>Guides shaped around the interests you selected.</p></div><button class="v35-link-button" data-page="guides">All guides <span>↗</span></button></div><div class="v35-featured-grid">${recs.slice(0,3).map((g,i)=>v35GuideCard(g,i===0?'feature':'normal',i)).join('')}</div></section>
      <section class="v35-section v35-reveal"><div class="v35-section-heading"><div><span class="v35-kicker">EXPLORE THE COLLECTION · 03</span><h2>Find your <em>own direction.</em></h2><p>Different interests, one space to keep everything organized.</p></div><button class="v35-link-button" data-v35-open-menu>Browse everything <span>↗</span></button></div><div class="v35-category-grid">${v35CategoryCards(6)}</div></section>
      <section class="v35-middle-editorial v35-reveal"><div class="v35-middle-copy"><span class="v35-kicker">MAKE ROOM FOR THE SMALL THINGS</span><h2>A little progress,<br><em>without the pressure.</em></h2><p>Keep a few practical routines, remember ideas that matter and let progress be something you notice over time.</p><button class="v35-button dark" data-page="routines">Open your routines <span>↗</span></button></div><div class="v35-middle-photo"><img src="${V35_IMAGES.journal}" alt="Notebook and pen on a desk" loading="lazy" onerror="this.closest('.v35-middle-photo')?.classList.add('image-failed')"><span>NOTES FOR THE EVERYDAY</span></div><div class="v35-stat-stamp"><b>${done}<small>/${total}</small></b><span>TODAY'S<br>CHECKLIST</span></div></section>
      <section class="v35-bottom-grid v35-reveal"><div class="v35-routine-teaser"><div class="v35-card-topline"><span class="v35-kicker">YOUR DAILY RHYTHM</span><span class="v35-round-icon">↗</span></div><h3>Keep today <em>manageable.</em></h3><p>${done} of ${total} routine items completed. Add, edit or check off things as your day changes.</p><div class="v35-long-progress"><i style="width:${total?done/total*100:0}%"></i></div><button class="v35-link-button" data-page="routines">Open daily routines <span>↗</span></button></div>
      <div class="v35-saved-teaser"><div class="v35-card-topline"><span class="v35-kicker">YOUR LITTLE LIBRARY</span><span class="v35-round-icon">♡</span></div><h3>Keep the things <em>you like.</em></h3><p>${savedCount} saved ${savedCount===1?'guide':'guides'} to come back to whenever you need them.</p><button class="v35-link-button" data-page="guides">Visit saved guides <span>↗</span></button></div>
      <div class="v35-recent-teaser"><div class="v35-card-topline"><span class="v35-kicker">PICK UP WHERE YOU LEFT OFF</span><span class="v35-round-icon">⌁</span></div>${recent.length?recent.map(g=>`<button class="v35-recent-guide" data-v3-open-guide="${g.id}"><span>${esc(g.category)}</span><b>${esc(g.title)}</b><small>Continue reading ↗</small></button>`).join(''):`<p class="v35-empty-note">Your recently opened guides will appear here.</p><button class="v35-link-button" data-page="guides">Explore guides <span>↗</span></button>`}</div></section>
      <footer class="v35-home-footer"><span>ASCEND / 03.5</span><span>KEEP YOUR OWN PACE</span><span>MADE FOR EVERYDAY LIFE ↗</span></footer>
    </div>
  </div>`;
}

function v35LibraryPage() {
  const cats=[...new Set(window.ASCEND_GUIDES.map(g=>g.category))];
  const focus=V3_CATEGORIES.find(c=>c.id===state.personalization.mainFocus);
  const guideCount=window.ASCEND_GUIDES.length;
  return `<div class="page-view v35-page v35-library-page">
    <section class="v35-library-masthead v35-reveal"><div><span class="v35-kicker">THE ASCEND LIBRARY</span><h1>Ideas worth <em>keeping.</em></h1><p>Browse practical guides, learn at your own pace and save the things you want to revisit.</p><div class="v35-library-meta"><span>${guideCount} GUIDES</span><i></i><span>${cats.length} TOPICS</span><i></i><span>YOUR PACE, ALWAYS</span></div></div><div class="v35-library-masthead-art"><img src="${V35_IMAGES.skincareAlt}" alt="Skincare products arranged in soft natural light" loading="lazy" onerror="this.closest('.v35-library-masthead-art')?.classList.add('image-failed')"><span>THE LEARNING EDIT</span></div></section>
    ${focus?`<section class="v35-library-focus v35-reveal"><span class="v35-kicker">YOUR MAIN FOCUS</span><div><b>${esc(focus.label)}</b><p>${esc(focus.description)}</p></div><button class="v35-link-button" data-page="personalize">Change focus ↗</button></section>`:''}
    <section class="v35-library-tools v35-reveal"><label class="v35-search"><span>⌕</span><input id="v34GuideSearch" type="search" placeholder="Search topics, guides or keywords…" aria-label="Search guide library"><kbd>/</kbd></label><label class="v35-sort"><span>Sort by</span><select id="v34GuideSort" aria-label="Sort guides"><option value="recommended">Recommended</option><option value="az">A to Z</option><option value="progress">Most progress</option><option value="new">Not started first</option></select></label></section>
    <div class="v35-filter-area v35-reveal"><div class="v35-filter-heading"><span class="v35-kicker">EXPLORE BY TOPIC</span><span id="v34ResultCount">${guideCount} guides</span></div><div class="v35-filter-group" id="v34CategoryFilters"><button class="v35-filter v34-filter is-active" data-v34-category-filter="all">All topics</button>${cats.map(c=>`<button class="v35-filter v34-filter" data-v34-category-filter="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="v35-filter-group v35-status-filters" id="v34StatusFilters"><button class="v35-filter v34-filter is-active" data-v34-status-filter="all">Everything</button><button class="v35-filter v34-filter" data-v34-status-filter="new">Not started</button><button class="v35-filter v34-filter" data-v34-status-filter="in-progress">In progress</button><button class="v35-filter v34-filter" data-v34-status-filter="completed">Completed</button><button class="v35-filter v34-filter" data-v34-status-filter="saved">Saved ♥</button></div></div>
    <div class="v35-guide-grid" id="v34GuideGrid">${window.ASCEND_GUIDES.map((g,i)=>v35GuideCard(g,'normal',i)).join('')}</div>
    <section class="v35-library-note"><span>✳</span><p>These guides offer general information and ideas. Keep what feels useful, skip what does not, and ask a qualified professional about health concerns.</p></section>
  </div>`;
}

function v35GuideDetailPage() {
  const g=window.ASCEND_GUIDES.find(x=>x.id===state.activeGuideId)||window.ASCEND_GUIDES[0];
  if(!g) return `<div class="page-view">${empty('Guide unavailable','This guide could not be found.','<button class="btn primary" data-page="guides">Back to guide library</button>')}</div>`;
  const d=V34_GUIDE_DETAILS[g.id]||{}, p=v34Progress(g), rec=state.guideProgress[g.id]||{completedSteps:[]};
  const saved=state.savedGuides.includes(g.id), related=(g.related||[]).map(id=>window.ASCEND_GUIDES.find(x=>x.id===id)).filter(Boolean);
  const chapters=[['overview','Overview'],['understanding','Understand'],['prepare','Prepare'],['methods','Approaches'],['steps','The steps'],['routine','Routine'],['mistakes','Mistakes'],['expectations','Expectations'],['troubleshooting','Troubleshoot'],['support','Support'],['faq','Questions'],['related','Related']];
  const methodCards=(d.methods||[]).map((m,i)=>`<article class="v35-method-card"><span>0${i+1}</span><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p><div><b>When it may help</b><p>${esc(m[2])}</p></div><aside><b>Keep in mind</b><p>${esc(m[3])}</p></aside></article>`).join('');
  const prepCards=(d.preparation||[]).map((m,i)=>`<article class="v35-prep-card"><span>0${i+1}</span><div><h3>${esc(m[0])}</h3><p>${esc(m[1])}</p></div></article>`).join('');
  const stepCards=g.steps.map((s,i)=>{const why=d.stepWhy?.[i]||'Keep this step practical and adapt it to what feels comfortable and useful.';const checked=rec.completedSteps?.includes(i);return `<label class="v35-step-card ${checked?'is-done':''}"><input type="checkbox" data-v3-step="${g.id}" data-step-index="${i}" ${checked?'checked':''}><span class="v35-step-check">✓</span><span class="v35-step-number">STEP ${String(i+1).padStart(2,'0')}</span><span class="v35-step-content"><b>${esc(s[0])}</b><p>${esc(s[1])}</p><span class="v35-step-why"><b>Why this matters</b>${esc(why)}</span><span class="v35-step-tip"><b>A helpful note</b>Keep the action manageable. You can pause, adapt or ask for guidance rather than forcing a step that does not suit you.</span></span></label>`;}).join('');
  const routine=(items,kind)=>`<div class="v35-routine-card"><span class="v35-kicker">${kind}</span>${(items||[]).length?(items||[]).map((x,i)=>`<div class="v35-routine-line"><i>${String(i+1).padStart(2,'0')}</i><p>${esc(x)}</p></div>`).join(''):'<p class="v35-muted">No specific routine is needed for this topic. Use the practical steps above when relevant.</p>'}</div>`;
  const troubleshoot=(d.troubleshooting||[]).map((x,i)=>`<article class="v35-trouble-card"><span>0${i+1}</span><div><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div></article>`).join('');
  const faqs=(d.faq||[]).map(q=>`<details class="v35-faq"><summary>${esc(q[0])}<span>＋</span></summary><p>${esc(q[1])}</p></details>`).join('');
  const relatedCards=related.map((r,i)=>v35GuideCard(r,'normal',i)).join('');
  const img=v35Image(g.category);
  const chaptersHtml=chapters.map(([id,label],i)=>`<button class="v35-chapter-link ${rec.activeChapter===id||(!rec.activeChapter&&id==='overview')?'is-active':''}" data-v34-chapter="${id}" data-guide-id="${g.id}"><span>${String(i+1).padStart(2,'0')}</span>${label}</button>`).join('');
  return `<div class="page-view v35-page v35-detail-page" data-guide-id="${g.id}">
    <button class="v35-back-link" data-page="guides">← All guides</button>
    <header class="v35-detail-hero"><img src="${img}" alt="${esc(g.category)} visual" loading="eager" onerror="this.closest('.v35-detail-hero')?.classList.add('image-failed')"><div class="v35-detail-overlay"></div><div class="v35-detail-hero-copy"><span class="v35-eyebrow-light">${esc(g.category)} · ${esc(g.level)} · A GUIDE TO KEEP</span><h1>${esc(g.title)}</h1><p>${esc(g.summary)}</p><div class="v35-detail-actions"><button class="v35-button light" data-v3-action="toggle-save" data-guide-id="${g.id}">${saved?'♥ Saved to your library':'♡ Save this guide'}</button><span>${g.steps.length} practical steps · flexible pace</span></div></div><div class="v35-detail-photo-caption">THE ASCEND LEARNING EDIT</div></header>
    <section class="v35-detail-progress"><div><span class="v35-kicker">YOUR PROGRESS</span><b>${p.pct}<small>%</small></b></div><div class="v35-detail-progress-main"><div class="v35-progress-track"><i style="width:${p.pct}%"></i></div><p>${p.done} of ${p.total} practical steps completed. Your progress saves automatically on this device.</p></div>${p.pct?`<button class="v35-reset-progress" data-v3-action="clear-guide-progress" data-guide-id="${g.id}">Reset progress</button>`:''}</section>
    <div class="v35-reader-layout"><aside class="v35-reader-nav"><div class="v35-reader-nav-head"><span class="v35-kicker">IN THIS GUIDE</span><b>Chapters</b></div><nav aria-label="Guide chapters">${chaptersHtml}</nav><div class="v35-reader-aside-note">Take your time. You can save this guide and return whenever it suits you.</div></aside>
      <article class="v35-reader-content">
        <section class="v35-reader-chapter v35-reader-intro" id="v34-ch-overview"><div class="v35-chapter-heading"><span>01 / START HERE</span><small>INTRODUCTION</small></div><h2>A thoughtful place to <em>begin.</em></h2><p class="v35-reader-lead">${esc(g.overview)}</p><div class="v35-reader-callout"><span>✳</span><div><b>The central idea</b><p>${esc(g.approach?.[0]||g.summary)} You do not need to do everything at once. Focus on information that is relevant, manageable and comfortable for you.</p></div></div></section>
        <section class="v35-reader-chapter" id="v34-ch-understanding"><div class="v35-chapter-heading"><span>02 / BUILD YOUR UNDERSTANDING</span><small>THE CONTEXT</small></div><h2>Understand the <em>topic.</em></h2><p class="v35-reader-paragraph">Before choosing an approach, it helps to understand what is normal, what can influence the topic and which common assumptions are not always reliable.</p>${v34RenderList(g.understanding)}<div class="v35-reader-callout soft"><span>NOTE</span><div><b>Keep the bigger picture in mind</b><p>General information can help you ask better questions, but it cannot assess your individual circumstances. If something is painful, persistent or worrying, ask a qualified professional.</p></div></div></section>
        <section class="v35-reader-chapter" id="v34-ch-prepare"><div class="v35-chapter-heading"><span>03 / GET READY</span><small>PREPARATION</small></div><h2>Before you <em>begin.</em></h2><p class="v35-reader-paragraph">A little preparation can make the next steps clearer. Keep this simple and use what you already have where possible.</p><div class="v35-prep-grid">${prepCards}</div></section>
        <section class="v35-reader-chapter" id="v34-ch-methods"><div class="v35-chapter-heading"><span>04 / CHOOSE WHAT FITS</span><small>OPTIONS</small></div><h2>Approaches to <em>consider.</em></h2><p class="v35-reader-paragraph">There is rarely one approach that suits everyone. These options explain the purpose, when they may be useful and what to keep in mind.</p><div class="v35-method-grid">${methodCards}</div></section>
        <section class="v35-reader-chapter" id="v34-ch-steps"><div class="v35-chapter-heading"><span>05 / PUT IT INTO PRACTICE</span><small>YOUR CHECKLIST</small></div><h2>Step by <em>step.</em></h2><p class="v35-reader-paragraph">Read each step, then check it off when you have completed it or decided it is useful for your routine. You can return at any time.</p><div class="v35-step-list">${stepCards}</div><p class="v35-reader-footnote">There is no need to rush. You can revisit, uncheck or reset steps whenever you like.</p></section>
        <section class="v35-reader-chapter" id="v34-ch-routine"><div class="v35-chapter-heading"><span>06 / MAKE IT PRACTICAL</span><small>DAILY RHYTHM</small></div><h2>A routine you can <em>adapt.</em></h2><p class="v35-reader-paragraph">Use these as examples, not strict rules. Keep only the parts that fit the topic and your day.</p><div class="v35-routine-grid">${routine(g.morning,'MORNING IDEAS')}${routine(g.evening,'EVENING IDEAS')}</div></section>
        <section class="v35-reader-chapter" id="v34-ch-mistakes"><div class="v35-chapter-heading"><span>07 / THINGS TO WATCH FOR</span><small>COMMON PITFALLS</small></div><h2>Common <em>mistakes.</em></h2><div class="v35-mistake-list">${(g.mistakes||[]).map((x,i)=>`<div><span>0${i+1}</span><p>${esc(x)}</p></div>`).join('')}</div></section>
        <section class="v35-reader-chapter" id="v34-ch-expectations"><div class="v35-chapter-heading"><span>08 / KEEP EXPECTATIONS REALISTIC</span><small>WHAT TO EXPECT</small></div><h2>Progress, at <em>your pace.</em></h2><p class="v35-reader-lead">${esc(g.expectations||'Progress varies between people and circumstances. Focus on comfort, learning and habits that feel manageable.')}</p></section>
        <section class="v35-reader-chapter" id="v34-ch-troubleshooting"><div class="v35-chapter-heading"><span>09 / WHEN THINGS FEEL UNCLEAR</span><small>TROUBLESHOOTING</small></div><h2>Common questions, <em>practical answers.</em></h2><div class="v35-trouble-grid">${troubleshoot||'<p class="v35-muted">If you are unsure what to do next, pause and ask someone qualified to help.</p>'}</div></section>
        <section class="v35-reader-chapter" id="v34-ch-support"><div class="v35-chapter-heading"><span>10 / SUPPORT & SAFETY</span><small>WHEN TO ASK</small></div><h2>When to get <em>support.</em></h2><div class="v35-support-card"><span>♡</span><p>${esc(g.seekHelp)}</p></div><p class="v35-reader-footnote">This guide provides general educational information. It is not a diagnosis and does not replace advice from a qualified professional.</p></section>
        <section class="v35-reader-chapter" id="v34-ch-faq"><div class="v35-chapter-heading"><span>11 / A FEW MORE DETAILS</span><small>QUESTIONS</small></div><h2>Frequently <em>asked.</em></h2><div class="v35-faq-list">${faqs}</div></section>
        <section class="v35-reader-chapter" id="v34-ch-related"><div class="v35-chapter-heading"><span>12 / KEEP EXPLORING</span><small>RELATED READING</small></div><h2>Continue the <em>journey.</em></h2><p class="v35-reader-paragraph">Explore these related topics whenever you are ready.</p><div class="v35-related-grid">${relatedCards||'<button class="v35-button dark" data-page="guides">Return to all guides ↗</button>'}</div></section>
        <div class="v35-reader-finish"><span>✳</span><div><b>That is this guide for now.</b><p>Keep the steps that help. You can revisit the rest whenever you need them.</p></div><button class="v35-button dark" data-page="guides">Back to the library ↗</button></div>
      </article>
    </div>
  </div>`;
}

function v35SectionCover(pageId) {
  const map={
    skincare:['THE CARE EDIT','A little more care, a little less noise.','skincare'],
    facecare:['SKIN & SELF-CARE','Understand the basics, keep it gentle.','skincareAlt'],
    grooming:['THE GROOMING NOTES','Keep the details that matter to you.','grooming'],
    style:['THE STYLE JOURNAL','Ideas to explore, not rules to follow.','styleAlt'],
    wellness:['ROOM TO RESET','Rest, movement and space to breathe.','wellness'],
    routines:['YOUR EVERYDAY EDIT','A few helpful steps for the day ahead.','journal'],
    goals:['A DIRECTION, NOT A DEADLINE','Keep the next step within reach.','work'],
    collection:['THE THINGS YOU CHOOSE TO KEEP','A personal collection of useful details.','skincareAlt'],
    progress:['NOTICE WHAT YOU ARE BUILDING','A record of the things you choose to do.','movement'],
    personalize:['MAKE THIS SPACE YOURS','Choose what you want to explore.','hero'],
    guide:['A QUICK TOUR','A simple way to find your way around.','journal'],
    settings:['YOUR SPACE, YOUR SETTINGS','Make Ascend feel comfortable to use.','work']
  };
  const [tag,title,key]=map[pageId]||['THE ASCEND EDIT','Make room for what matters.','hero'];
  const src=V35_IMAGES[key]||V35_IMAGES.hero;
  return `<section class="v35-section-cover v35-reveal"><img src="${src}" alt="${esc(tag)} editorial image" loading="lazy" onerror="this.closest('.v35-section-cover')?.classList.add('image-failed')"><div><span class="v35-eyebrow-light">${tag}</span><h2>${title}</h2></div><span class="v35-cover-index">ASCEND / 03.5</span></section>`;
}

const V35_BASE_RENDERERS = {...RENDERERS};
RENDERERS.home = v35HomePage;
RENDERERS.guides = v35LibraryPage;
RENDERERS.guideDetail = v35GuideDetailPage;
for (const pageId of ['routines','skincare','facecare','grooming','style','wellness','progress','goals','collection','guide','settings','personalize']) {
  const base=V35_BASE_RENDERERS[pageId];
  if (!base) continue;
  RENDERERS[pageId]=function(){
    let html=base();
    return html.replace(/<div class="page-view([^"]*)">/, (match, extra='') => `<div data-v35-page="${pageId}" class="page-view v35-page v35-legacy-page${extra}">${v35SectionCover(pageId)}`);
  };
}

function v35OpenExplore() {
  const groups = NAV_GROUPS.map(group=>`<section class="v35-menu-group"><span>${esc(group.label)}</span>${group.items.map(([id,label,icon])=>`<button data-page="${id}"><i>${icon}</i><b>${esc(label)}</b><em>↗</em></button>`).join('')}</section>`).join('');
  $('#modal').classList.add('v35-explore-modal');
  $('#modal').innerHTML=`<div class="v35-explore-head"><div><span class="v35-kicker">THE ASCEND INDEX</span><h2>Find your <em>way around.</em></h2><p>Everything in your personal space, grouped by what it helps you do.</p></div><button type="button" data-v35-close-menu aria-label="Close menu">×</button></div><div class="v35-explore-grid">${groups}<section class="v35-menu-group"><span>YOUR SPACE</span><button data-page="personalize"><i>✳</i><b>My focus</b><em>↗</em></button><button data-page="guides"><i>▤</i><b>Guide library</b><em>↗</em></button><button data-page="settings"><i>⚙</i><b>Settings</b><em>↗</em></button></section></div>`;
  $('#modalBackdrop').classList.remove('hidden');$('#modal').classList.remove('hidden');
}
function v35CloseExplore(){ $('#modal').classList.add('hidden');$('#modalBackdrop').classList.add('hidden');$('#modal').classList.remove('v35-explore-modal'); }

const v35RenderNavBase=renderNav;
renderNav=function(){
  v35RenderNavBase();
  const primary=[['home','Home','⌂'],['guides','Guides','▤'],['personalize','My focus','✳'],['routines','Routines','◷'],['wellness','Wellbeing','◌']];
  $('#sideNav').innerHTML=primary.map(([id,label,icon])=>navButton(id,label,icon,true)).join('')+`<button class="nav-item v35-explore-trigger" type="button" data-v35-open-menu><span class="nav-icon">＋</span><span>Explore</span></button>`;
  $('#mobileNav').innerHTML=[['home','Home','⌂'],['guides','Guides','▤'],['personalize','Focus','✳'],['routines','Routines','◷']].map(([id,label,icon])=>navButton(id,label,icon,true)).join('')+`<button class="nav-item" type="button" data-v35-open-menu><span class="nav-icon">＋</span><span>More</span></button>`;
  const brand=$('.brand-name small');if(brand)brand.textContent='A PERSONAL EDIT · 3.5';
  const footer=$('.app-footer span:first-child b');if(footer)footer.textContent='3.5';
};

const v35RenderPageBase=renderPage;
// V3.5 replaces the old rotating carousel with an editorial hero; disable its timer.
stopCarousel=function(){};
startCarousel=function(){};
renderPage=function(){
  v35RenderPageBase();
  document.documentElement.classList.toggle('v35-reduced-motion',!!state.preferences?.reducedMotion);
  const section=$('#currentSection');
  if(section){const names={home:'THE EDIT',guides:'GUIDE LIBRARY',guideDetail:'READING ROOM',personalize:'MY FOCUS',routines:'DAILY RHYTHM',wellness:'WELLBEING',skincare:'SKIN & CARE',facecare:'SKIN GUIDE',style:'STYLE JOURNAL',grooming:'GROOMING NOTES',progress:'YOUR PROGRESS',goals:'GOALS',collection:'COLLECTION',settings:'SETTINGS',guide:'QUICK TOUR'};section.textContent=names[activePage]||'YOUR SPACE';}
  v35InitReveal();
};

function v35InitReveal(){
  const items=$$('#appMain .v35-reveal');
  if(state.preferences?.reducedMotion||!('IntersectionObserver' in window)){items.forEach(x=>x.classList.add('is-visible'));return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
  items.forEach(x=>observer.observe(x));
}

document.addEventListener('click',event=>{
  if(event.target.closest('[data-v35-open-menu]')){v35OpenExplore();return;}
  if(event.target.closest('[data-v35-close-menu]')||(event.target.id==='modalBackdrop'&&$('#modal').classList.contains('v35-explore-modal'))){v35CloseExplore();return;}
  if(event.target.closest('#modal.v35-explore-modal [data-page]')){v35CloseExplore();return;}
  const category=event.target.closest('[data-v35-category]');
  if(category){const id=category.dataset.v35Category;const cat=V3_CATEGORIES.find(c=>c.id===id);if(cat){if(!state.personalization.selectedCategories.includes(id))toggleV3Interest(id,true);navigate('guides');const map={'skincare-basics':'Skincare','acne':'Skincare','blackheads':'Skincare','skin-texture':'Skincare','dry-skin':'Skincare','sensitive-skin':'Skincare','haircare':'Haircare','grooming':'Grooming','sleep':'Wellness','movement':'Wellness','style':'Style','confidence':'Personal growth','personal-growth':'Personal growth'};requestAnimationFrame(()=>{const filter=$(`[data-v34-category-filter="${map[id]||cat.label}"]`);if(filter)filter.click();});}return;}
  const theme=event.target.closest('[data-v35-theme]');
  if(theme){state.appearance.palette=theme.dataset.v35Theme;v34ApplyPalette();save();renderPage();toast(`${V35_PALETTE_META.find(p=>p.id===state.appearance.palette)?.name||'Theme'} appearance applied.`);return;}
  const chapter=event.target.closest('[data-v34-chapter]');
  if(chapter&&document.querySelector('.v35-detail-page')){const id=chapter.dataset.guideId,key=chapter.dataset.v34Chapter,section=document.getElementById(`v34-ch-${key}`);if(section){state.guideProgress[id]??={completedSteps:[]};state.guideProgress[id].activeChapter=key;save();chapter.closest('nav')?.querySelectorAll('.v35-chapter-link').forEach(b=>b.classList.toggle('is-active',b===chapter));section.scrollIntoView({behavior:state.preferences.reducedMotion?'auto':'smooth',block:'start'});}return;}
});

document.addEventListener('change',event=>{
  if(event.target.matches('[data-v3-step]')&&event.target.closest('.v35-detail-page')){
    requestAnimationFrame(()=>{const label=event.target.closest('.v35-step-card');label?.classList.toggle('is-done',event.target.checked);});
  }
});

// Keep backup imports and local resets labeled as V3.5 without changing the data model.
const v35ActionBase=action;
action=function(name){v35ActionBase(name);if(name==='reset-data'){state.version='3.5';save();}};
importFile=function(file){
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const parsed=JSON.parse(reader.result);
      if(!parsed||typeof parsed!=='object')throw new Error('Invalid backup');
      state={...defaults(),...parsed,version:'3.5',profile:{...defaults().profile,...(parsed.profile||{})},preferences:{...defaults().preferences,...(parsed.preferences||{})},wellness:{...defaults().wellness,...(parsed.wellness||{})}};
      ensureV3State();v34EnsureState();state.version='3.5';v34ApplyPalette();save();renderNav();renderPage();toast('Backup imported.');
    }catch(error){toast('That file could not be imported.');}
  };
  reader.readAsText(file);
};

const v35Title=document.querySelector('title');if(v35Title)v35Title.textContent='ASCEND 3.5 — A personal editorial space';
const v35Description=document.querySelector('meta[name="description"]');if(v35Description)v35Description.content='ASCEND — a visual personal space for everyday routines, thoughtful guides, care and growth.';
state.version='3.5';
v34ApplyPalette();
save();
renderNav();
renderPage();
