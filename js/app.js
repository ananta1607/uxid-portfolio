(function () {
  const cases = window.PORTFOLIO_CASES || [];
  const zineHeader = document.getElementById('zine-header');
  const menuTrigger = document.getElementById('menu-trigger');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuClose = document.getElementById('menu-close');
  const collageGrid = document.getElementById('collage-grid');
  const filterChips = document.querySelectorAll('.filter-chip');
  const capWords = document.querySelectorAll('.cap-word');
  const caseModal = document.getElementById('case-modal');
  const caseModalBody = document.getElementById('case-modal-body');
  const caseModalKicker = document.getElementById('case-modal-kicker');
  const caseModalFooter = document.getElementById('case-modal-footer');
  const casePdfLink = document.getElementById('case-pdf-link');
  const resumeModal = document.getElementById('resume-modal');
  const toastEl = document.getElementById('toast');

  let activeFilter = 'all';
  let activeSurveyIdx = 0;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  // Scroll morph: hamburger -> floating dot, plus active capability highlight
  function handleScroll() {
    zineHeader.classList.toggle('is-scrolled', window.scrollY > 140);

    if (capWords.length) {
      const centerY = window.innerHeight * 0.48;
      let closest = capWords[0];
      let minDist = Infinity;
      capWords.forEach((word) => {
        const rect = word.getBoundingClientRect();
        const wordCenter = rect.top + rect.height / 2;
        const dist = Math.abs(wordCenter - centerY);
        if (dist < minDist) {
          minDist = dist;
          closest = word;
        }
      });
      capWords.forEach((w) => w.classList.toggle('is-lit', w === closest));
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Full-screen overlay menu
  function openMenu() {
    menuOverlay.hidden = false;
    menuTrigger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
  }

  function closeMenu() {
    menuOverlay.hidden = true;
    menuTrigger.setAttribute('aria-expanded', 'false');
    if (caseModal.hidden && resumeModal.hidden) {
      document.body.classList.remove('modal-open');
    }
  }

  menuTrigger.addEventListener('click', openMenu);
  menuClose.addEventListener('click', closeMenu);

  // Collage card visual graphics (strictly unique per project)
  function renderCollageVisual(item) {
    if (item.id === 'second-life') {
      return `
        <svg viewBox="0 0 320 175" width="100%" height="165" role="img" aria-label="Second Life circular fashion collage">
          <circle cx="160" cy="88" r="38" fill="#F4F2E8"/>
          <text x="160" y="84" text-anchor="middle" fill="#172620" font-size="11" font-weight="700">SECOND</text>
          <text x="160" y="99" text-anchor="middle" fill="#DE4B2B" font-size="11" font-weight="700">LIFE</text>

          <line x1="160" y1="50" x2="160" y2="28" stroke="#C8E475" stroke-width="2"/>
          <rect x="115" y="6" width="90" height="24" rx="12" fill="#C8E475"/>
          <text x="160" y="22" text-anchor="middle" fill="#172620" font-size="10.5" font-weight="700">SHOP</text>

          <line x1="126" y1="106" x2="82" y2="132" stroke="#C8E475" stroke-width="2"/>
          <rect x="24" y="130" width="94" height="26" rx="13" fill="#F4F2E8"/>
          <text x="71" y="147" text-anchor="middle" fill="#172620" font-size="10.5" font-weight="700">DONATE</text>

          <line x1="194" y1="106" x2="238" y2="132" stroke="#C8E475" stroke-width="2"/>
          <rect x="202" y="130" width="94" height="26" rx="13" fill="#172620" stroke="#C8E475" stroke-width="1.5"/>
          <text x="249" y="147" text-anchor="middle" fill="#C8E475" font-size="10.5" font-weight="700">RESELL</text>
        </svg>
      `;
    }

    if (item.id === 'fomo') {
      return `
        <svg viewBox="0 0 320 175" width="100%" height="165" role="img" aria-label="Psychology of FoMO radar diagram">
          <circle cx="135" cy="88" r="68" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
          <circle cx="135" cy="88" r="44" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
          <circle cx="135" cy="88" r="15" fill="#C8E475"/>
          <circle cx="135" cy="44" r="8" fill="#A5C3A2"/>
          <circle cx="173" cy="66" r="8" fill="#A5C3A2"/>
          <circle cx="173" cy="110" r="8" fill="#A5C3A2"/>
          <circle cx="135" cy="132" r="8" fill="#A5C3A2"/>
          <circle cx="97" cy="110" r="8" fill="#A5C3A2"/>
          <circle cx="97" cy="66" r="8" fill="#A5C3A2"/>
          <line x1="181" y1="114" x2="250" y2="140" stroke="#F6E5DF" stroke-dasharray="4 4" stroke-width="1.6"/>
          <circle cx="258" cy="143" r="10" fill="#DE4B2B" stroke="#F4F2E8" stroke-width="1.5"/>
          <text x="242" y="166" text-anchor="middle" fill="#F4F2E8" font-size="10" font-family="monospace">left out</text>
        </svg>
      `;
    }

    if (item.id === 'lecture-to-youtube') {
      return `
        <svg viewBox="0 0 320 175" width="100%" height="165" role="img" aria-label="Lecture to YouTube review loop">
          <rect x="16" y="20" width="84" height="62" rx="12" fill="#FFFFFF" stroke="#1A1B19"/>
          <text x="58" y="45" text-anchor="middle" fill="#52534D" font-size="9" font-family="monospace">CLASS</text>
          <text x="58" y="63" text-anchor="middle" fill="#1A1B19" font-size="12" font-weight="700">Lecture</text>

          <text x="110" y="56" fill="#DE4B2B" font-size="16" font-weight="700">→</text>

          <rect x="124" y="20" width="80" height="62" rx="12" fill="#F6E5DF" stroke="#DE4B2B"/>
          <text x="164" y="45" text-anchor="middle" fill="#DE4B2B" font-size="9" font-family="monospace">GAP</text>
          <text x="164" y="63" text-anchor="middle" fill="#1A1B19" font-size="12" font-weight="700">Needs</text>

          <text x="213" y="56" fill="#DE4B2B" font-size="16" font-weight="700">→</text>

          <rect x="226" y="20" width="78" height="62" rx="12" fill="#172620"/>
          <text x="265" y="45" text-anchor="middle" fill="#C8E475" font-size="9" font-family="monospace">YOUTUBE</text>
          <text x="265" y="63" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">Self-Pace</text>

          <rect x="16" y="98" width="288" height="60" rx="14" fill="#1A1B19"/>
          <text x="160" y="124" text-anchor="middle" fill="#C8E475" font-size="10.5" font-weight="700">“Students may not be leaving the course.</text>
          <text x="160" y="142" text-anchor="middle" fill="#FFFFFF" font-size="10.5" font-weight="700">They may be completing it.”</text>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 320 175" width="100%" height="165" role="img" aria-label="Theory vs Practical engagement bars">
        <rect x="14" y="12" width="292" height="150" rx="14" fill="#FFFFFF" stroke="rgba(26,27,25,0.16)"/>
        <text x="32" y="38" fill="#52534D" font-size="9.5" font-family="monospace">VERY ENGAGING · n = 56</text>

        <text x="32" y="66" fill="#1A1B19" font-size="11.5" font-weight="700">Theory lectures</text>
        <text x="288" y="66" text-anchor="end" fill="#1A1B19" font-size="11.5" font-weight="700">35.7%</text>
        <rect x="32" y="74" width="256" height="13" rx="6.5" fill="#E6EAE4"/>
        <rect x="32" y="74" width="91" height="13" rx="6.5" fill="#6F877B"/>

        <text x="32" y="112" fill="#1A1B19" font-size="11.5" font-weight="700">Practical sessions</text>
        <text x="288" y="112" text-anchor="end" fill="#DE4B2B" font-size="11.5" font-weight="700">62.5%</text>
        <rect x="32" y="120" width="256" height="13" rx="6.5" fill="#E6EAE4"/>
        <rect x="32" y="120" width="160" height="13" rx="6.5" fill="#DE4B2B"/>

        <text x="32" y="150" fill="#172620" font-size="10.5" font-weight="700">+26.8 pp difference · 82.1% say practicals aid learning</text>
      </svg>
    `;
  }

  function renderCollageCards() {
    const tilts = ['-2', '2', '-1', '1'];
    const filtered = cases.filter((c) => activeFilter === 'all' || c.category === activeFilter);
    collageGrid.innerHTML = filtered
      .map(
        (item, idx) => `
      <article class="collage-card skin-${item.accent}" data-tilt="${tilts[idx % tilts.length]}">
        <div class="collage-top">
          <span class="collage-index-pill">${item.order} · ${item.categoryLabel}</span>
          <span class="collage-kicker">${item.meta[1].value}</span>
        </div>

        <div class="collage-visual-stage">
          ${renderCollageVisual(item)}
        </div>

        <div class="collage-sticker-caption">
          <h3>${item.title}</h3>
          <p>${item.summary}</p>
        </div>

        <div class="collage-metrics-line">
          ${item.metrics
            .slice(0, 2)
            .map((m) => `<span>${m.value} · ${m.label}</span>`)
            .join('')}
        </div>

        <div class="collage-actions">
          <button type="button" class="collage-cta-main" data-open-case="${item.id}">
            OPEN CASE STUDY →
          </button>
          <a href="${item.pdfUrl}" target="_blank" rel="noopener" class="collage-pdf-link">
            VIEW PDF DECK ↗
          </a>
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderSurveyExplorer(surveyQuestions) {
    const q = surveyQuestions[activeSurveyIdx] || surveyQuestions[0];
    return `
      <div class="survey-tabs" role="tablist" aria-label="Survey questions Q1 to Q5">
        ${surveyQuestions
          .map(
            (sq, i) => `
          <button type="button" class="survey-tab ${i === activeSurveyIdx ? 'is-active' : ''}" data-survey-idx="${i}">
            ${sq.id}
          </button>
        `
          )
          .join('')}
      </div>
      <div class="sub-panel">
        <span class="reader-section-kicker">${q.note}</span>
        <h4>${q.question}</h4>
        <div class="bar-list">
          ${q.items
            .map(
              (row, idx) => `
            <div>
              <div class="bar-row-top">
                <span>${row.label}</span>
                <strong>${row.count} (${row.pct}%)</strong>
              </div>
              <div class="bar-track">
                <div class="bar-fill ${idx === 0 ? 'accent' : ''}" style="width: ${row.pct}%"></div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <p><strong>Design takeaway:</strong> ${q.takeaway}</p>
      </div>
    `;
  }

  function buildCaseDetailHtml(item) {
    const d = item.detail;
    const headerHero = `
      <section class="reader-hero">
        <p class="reader-hero-kicker">${item.order} · ${item.kicker}</p>
        <h2 id="case-modal-title">${item.title}</h2>
        <p class="reader-hero-sub">${item.subtitle} — ${item.summary}</p>
        <div class="reader-meta-grid">
          ${item.meta
            .map(
              (m) => `
            <div>
              <span>${m.label}</span>
              <strong>${m.value}</strong>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `;

    if (item.id === 'second-life') {
      return `
        ${headerHero}
        <section class="reader-section">
          <span class="reader-section-kicker">01 / Context &amp; Problem Framing</span>
          <h3>From linear disposal to circular fashion</h3>
          <div class="reader-grid-2">
            <div class="sub-panel dark">
              <h4>Problem &amp; How Might We</h4>
              <p style="margin-bottom: 12px;">${d.context.problem}</p>
              <p style="color: #c8e475; font-weight: 600;">“${d.context.hmw}”</p>
            </div>
            <div class="sub-panel sage">
              <h4>Linear vs Proposed Circular Model</h4>
              <p style="margin-bottom: 6px;"><strong>Linear model:</strong></p>
              <div class="flow-pills">
                ${d.context.linearModel.map((s) => `<span class="flow-pill">${s}</span>`).join('<span class="flow-arrow">→</span>')}
              </div>
              <p style="margin: 14px 0 6px;"><strong>Second Life circular model:</strong></p>
              <div class="flow-pills">
                ${d.context.circularModel.map((s) => `<span class="flow-pill">${s}</span>`).join('<span class="flow-arrow">→</span>')}
              </div>
            </div>
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">02 / Double Diamond Design Process</span>
          <h3>End-to-end UXID workflow</h3>
          <div class="reader-grid-4">
            ${d.doubleDiamond
              .map(
                (p) => `
              <div class="sub-panel">
                <span class="reader-section-kicker">${p.phase}</span>
                <h4>${p.mode}</h4>
                <ul class="clean-list" style="margin-top: 8px; font-size: 0.85rem;">
                  ${p.items.map((it) => `<li>${it}</li>`).join('')}
                </ul>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">03 / Primary &amp; Secondary Research</span>
          <h3>Literature context &amp; interactive survey breakdown (n = 28)</h3>
          <div class="reader-grid-2" style="margin-bottom: 20px;">
            ${d.literature
              .map(
                (lit) => `
              <div class="sub-panel">
                <span class="reader-section-kicker">${lit.authors}</span>
                <h4>${lit.title}</h4>
                <p style="margin-bottom: 8px;">${lit.finding}</p>
                <p><strong>Design implication:</strong> ${lit.implication}</p>
                <p style="font-family: var(--font-mono); font-size: 0.72rem; margin-top: 8px; opacity: 0.7;">${lit.doi}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div id="survey-explorer-mount">
            ${renderSurveyExplorer(d.surveyQuestions)}
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">04 / Synthesis &amp; Proto-Personas</span>
          <h3>Affinity themes &amp; behavioural archetypes</h3>
          <div class="reader-grid-4" style="margin-bottom: 18px;">
            ${d.themes
              .map(
                (t) => `
              <div class="sub-panel sage">
                <h4>${t.title}</h4>
                <p style="font-family: var(--font-mono); font-size: 0.72rem; margin-bottom: 8px;">${t.evidence}</p>
                <p>${t.need}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="reader-grid-2">
            ${d.archetypes
              .map(
                (a, i) => `
              <div class="sub-panel ${i === 0 ? 'dark' : ''}">
                <h4>${a.name}</h4>
                <p style="margin-bottom: 10px;"><em>${a.tagline}</em></p>
                <p style="margin-bottom: 6px;"><strong>Goals:</strong> ${a.goals}</p>
                <p style="margin-bottom: 6px;"><strong>Friction:</strong> ${a.friction}</p>
                <p style="margin-bottom: 8px;"><strong>Design response:</strong> ${a.response}</p>
                <p style="font-family: var(--font-mono); font-size: 0.72rem; opacity: 0.8;">${a.evidence}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">05 / Information Architecture &amp; Core User Flows</span>
          <h3>5-tab mobile navigation &amp; three core journeys</h3>
          <div class="reader-grid-3" style="margin-bottom: 18px;">
            ${d.flows
              .map(
                (f) => `
              <div class="sub-panel">
                <h4>${f.name} Flow</h4>
                <div class="flow-pills">
                  ${f.steps.map((s) => `<span class="flow-pill">${s}</span>`).join('<span class="flow-arrow">→</span>')}
                </div>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="reader-grid-4" style="grid-template-columns: repeat(5, minmax(0, 1fr));">
            ${d.ia
              .map(
                (col) => `
              <div class="sub-panel ${col.highlight ? 'dark' : ''}">
                <h4>${col.tab}</h4>
                <ul class="clean-list" style="margin-top: 8px; font-size: 0.82rem;">
                  ${col.items.map((it) => `<li>${it}</li>`).join('')}
                </ul>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">06 / Visual Identity &amp; Screen Inventory</span>
          <h3>Design system &amp; 36-screen deliverable breakdown</h3>
          <div class="swatch-grid" style="margin-bottom: 20px;">
            ${d.visualIdentity.colors
              .map(
                (c) => `
              <div class="swatch-item">
                <div class="swatch-color" style="background:${c.hex}"></div>
                <div class="swatch-info">
                  <strong>${c.name}</strong>
                  <span>${c.hex} · ${c.role}</span>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="reader-grid-2">
            <div class="sub-panel">
              <h4>Screen Inventory (36 UI Screens)</h4>
              <div class="bar-list">
                ${d.screenInventory
                  .map(
                    (s) => `
                  <div>
                    <div class="bar-row-top">
                      <span>${s.category}</span>
                      <strong>${s.count} screens</strong>
                    </div>
                    <div class="bar-track">
                      <div class="bar-fill sage" style="width: ${(s.count / 10) * 100}%"></div>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
            <div class="sub-panel">
              <h4>Proposed Usability Evaluation Scenarios</h4>
              <ul class="clean-list" style="font-size: 0.86rem;">
                ${d.evaluationPlan
                  .map(
                    (e) => `<li><strong>${e.scenario}:</strong> ${e.observe} <em>Success:</em> ${e.success}</li>`
                  )
                  .join('')}
              </ul>
            </div>
          </div>
        </section>

        <div class="limitations-box">
          <strong>Honesty &amp; Scope Note:</strong> ${d.limitations}
        </div>
      `;
    }

    if (item.id === 'fomo') {
      return `
        ${headerHero}
        <section class="reader-section">
          <span class="reader-section-kicker">01 / Research Question &amp; Approach</span>
          <h3>Exploring lived experiences of social exclusion</h3>
          <div class="sub-panel dark" style="margin-bottom: 18px;">
            <h4>Core Research Question</h4>
            <p style="font-size: 1.08rem; color: #c8e475;">“${d.researchQuestion}”</p>
          </div>
          <div class="reader-grid-4" style="margin-bottom: 18px;">
            ${d.processSteps
              .map(
                (ps) => `
              <div class="sub-panel sage">
                <h4>${ps.step}</h4>
                <p>${ps.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <h4 style="margin: 0 0 12px;">Six Open-Ended Interview Prompts</h4>
          <div class="reader-grid-3" style="margin-bottom: 16px;">
            ${d.interviewGuide
              .map(
                (g) => `
              <div class="sub-panel">
                <span class="reader-section-kicker">${g.topic}</span>
                <p>${g.prompt}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="sub-panel mist">
            <h4>Research Ethics</h4>
            <p>${d.ethics}</p>
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">02 / Emergent Patterns &amp; Participant Voices</span>
          <h3>Five qualitative patterns &amp; direct quotes</h3>
          <div class="reader-grid-2" style="margin-bottom: 18px;">
            ${d.patterns
              .map(
                (p) => `
              <div class="sub-panel">
                <span class="reader-section-kicker">Pattern ${p.num}</span>
                <h4>${p.title}</h4>
                <p>${p.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="reader-grid-3">
            ${d.quotes
              .map(
                (q) => `
              <div class="quote-card">
                <div>
                  <span class="reader-section-kicker">${q.tag}</span>
                  <blockquote>${q.quote}</blockquote>
                </div>
                <small>${q.context}</small>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">03 / Behaviour Map &amp; UX Opportunities</span>
          <h3>From trigger to response—and what it means for design</h3>
          <div class="reader-grid-4" style="margin-bottom: 18px;">
            ${d.behaviourMap
              .map(
                (b) => `
              <div class="sub-panel">
                <span class="reader-section-kicker">${b.stage}</span>
                <h4>${b.title}</h4>
                <p>${b.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="reader-grid-2" style="margin-bottom: 18px;">
            <div class="sub-panel mist">
              <h4>Digital Coping</h4>
              <p>${d.copingPaths.digital}</p>
            </div>
            <div class="sub-panel sage">
              <h4>Offline &amp; Social Coping</h4>
              <p>${d.copingPaths.offline}</p>
            </div>
          </div>
          <div class="reader-grid-3" style="margin-bottom: 18px;">
            ${d.uxOpportunities
              .map(
                (u) => `
              <div class="sub-panel dark">
                <h4>${u.title}</h4>
                <p>${u.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="sub-panel">
            <h4>Open Research Questions</h4>
            <ul class="clean-list" style="font-size: 0.9rem;">
              ${d.openQuestions.map((oq) => `<li>${oq}</li>`).join('')}
            </ul>
          </div>
        </section>

        <div class="limitations-box">
          <strong>Limitations &amp; Transparency:</strong> ${d.limitations}
        </div>
      `;
    }

    if (item.id === 'lecture-to-youtube') {
      return `
        ${headerHero}
        <section class="reader-section">
          <span class="reader-section-kicker">01 / Research Framing</span>
          <h3>Attendance does not always mean understanding</h3>
          <div class="reader-grid-2" style="margin-bottom: 18px;">
            <div class="sub-panel dark">
              <h4>Problem &amp; Question</h4>
              <p style="margin-bottom: 12px;">${d.problem}</p>
              <p style="color:#c8e475; font-weight:600;">“${d.hmw}”</p>
            </div>
            <div class="sub-panel sage">
              <h4>Central Conceptual Insight</h4>
              <p style="font-family: var(--font-serif); font-size: 1.3rem; color: var(--pine); margin-bottom: 10px;">“${d.centralInsight}”</p>
              <p>The design opportunity is to integrate self-paced, trusted review into the course experience itself.</p>
            </div>
          </div>
          <div class="reader-grid-4">
            ${d.objectives
              .map(
                (o) => `
              <div class="sub-panel">
                <h4>${o.title}</h4>
                <p>${o.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">02 / Published Literature Evidence</span>
          <h3>Why students turn to supplemental video</h3>
          <div class="reader-grid-4" style="margin-bottom: 18px;">
            ${d.literatureEvidence
              .map(
                (e) => `
              <div class="sub-panel mist">
                <strong style="font-family: var(--font-serif); font-size: 1.8rem; color: var(--pine);">${e.stat}</strong>
                <h4 style="margin-top: 6px;">${e.place}</h4>
                <p>${e.detail}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="reader-grid-2">
            ${d.candidateExplanations
              .map(
                (ce) => `
              <div class="sub-panel">
                <span class="reader-section-kicker">${ce.num} · ${ce.badge}</span>
                <h4>${ce.title}</h4>
                <p>${ce.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <section class="reader-section">
          <span class="reader-section-kicker">03 / Proposed Mixed-Methods Study &amp; Opportunities</span>
          <h3>Nested field protocol &amp; early design directions</h3>
          <div class="reader-grid-4" style="margin-bottom: 18px;">
            ${d.fieldStudyPlan
              .map(
                (fp) => `
              <div class="sub-panel sage">
                <strong style="font-family: var(--font-serif); font-size: 1.65rem; color: var(--pine);">${fp.count}</strong>
                <h4 style="margin-top: 4px;">${fp.method}</h4>
                <p>${fp.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="reader-grid-4">
            ${d.designOpportunities
              .map(
                (doItem) => `
              <div class="sub-panel dark">
                <span class="reader-section-kicker" style="color: var(--lime);">${doItem.num}</span>
                <h4>${doItem.title}</h4>
                <p>${doItem.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <div class="limitations-box">
          <strong>Limitations &amp; Next Step:</strong> ${d.limitations}
        </div>
      `;
    }

    return `
      ${headerHero}
      <section class="reader-section">
        <span class="reader-section-kicker">01 / Comparative Survey Findings (n = 56)</span>
        <h3>Practical sessions lead in engagement (+26.8 pp)</h3>
        <div class="sub-panel dark" style="margin-bottom: 18px;">
          <h4>How Might We</h4>
          <p style="color:#c8e475; font-size: 1.05rem;">“${d.hmw}”</p>
        </div>
        <div class="reader-grid-2" style="margin-bottom: 18px;">
          <div class="sub-panel">
            <h4>Theory Lectures (n = 56)</h4>
            <div class="bar-list">
              ${d.engagementCompare.theory
                .map(
                  (r) => `
                <div>
                  <div class="bar-row-top"><span>${r.label}</span><strong>${r.pct}% (${r.count})</strong></div>
                  <div class="bar-track"><div class="bar-fill sage" style="width:${r.pct}%"></div></div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
          <div class="sub-panel">
            <h4>Practical Sessions (n = 56)</h4>
            <div class="bar-list">
              ${d.engagementCompare.practical
                .map(
                  (r, i) => `
                <div>
                  <div class="bar-row-top"><span>${r.label}</span><strong>${r.pct}% (${r.count})</strong></div>
                  <div class="bar-track"><div class="bar-fill ${i === 0 ? 'accent' : ''}" style="width:${r.pct}%"></div></div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="reader-grid-2">
          ${d.surveyHighlights
            .map(
              (sh) => `
            <div class="sub-panel">
              <h4>${sh.question}</h4>
              <div class="bar-list">
                ${sh.items
                  .map(
                    (it) => `
                  <div>
                    <div class="bar-row-top"><span>${it.label}</span><strong>${it.pct}% (${it.count})</strong></div>
                    <div class="bar-track"><div class="bar-fill" style="width:${it.pct}%"></div></div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <section class="reader-section">
        <span class="reader-section-kicker">02 / Observation Synthesis &amp; Design Directions</span>
        <h3>What classroom observation revealed</h3>
        <div class="reader-grid-4" style="margin-bottom: 18px;">
          ${d.observations
            .map(
              (ob) => `
            <div class="sub-panel sage">
              <h4>${ob.label}</h4>
              <p>${ob.desc}</p>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="sub-panel" style="margin-bottom: 18px;">
          <h4>Observed Student Workarounds</h4>
          <p>${d.workarounds}</p>
        </div>
        <div class="reader-grid-4">
          ${d.designOpportunities
            .map(
              (op) => `
            <div class="sub-panel dark">
              <h4>${op.title}</h4>
              <p>${op.desc}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <div class="limitations-box">
        <strong>Limitations &amp; Next Steps:</strong> ${d.limitations}
      </div>
    `;
  }

  function openCaseModal(id, updateHash = true) {
    const idx = cases.findIndex((c) => c.id === id);
    if (idx === -1) return;
    const item = cases[idx];
    activeSurveyIdx = 0;
    caseModalKicker.textContent = `${item.order} · ${item.title}`;
    casePdfLink.href = item.pdfUrl;
    caseModalBody.innerHTML = buildCaseDetailHtml(item);

    const prev = cases[(idx - 1 + cases.length) % cases.length];
    const next = cases[(idx + 1) % cases.length];
    caseModalFooter.innerHTML = `
      <button type="button" class="zine-btn zine-btn-sm zine-btn-outline" data-open-case="${prev.id}">
        ← ${prev.order}. ${prev.title}
      </button>
      <button type="button" class="zine-btn zine-btn-sm zine-btn-solid" data-open-case="${next.id}">
        NEXT: ${next.order}. ${next.title} →
      </button>
    `;

    menuOverlay.hidden = true;
    resumeModal.hidden = true;
    caseModal.hidden = false;
    document.body.classList.add('modal-open');
    caseModalBody.scrollTop = 0;
    if (updateHash) {
      try {
        history.replaceState(null, '', `#case/${item.id}`);
      } catch (_) {
        location.hash = `case/${item.id}`;
      }
    }
  }

  function closeCaseModal() {
    caseModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (location.hash.startsWith('#case/')) {
      try {
        history.replaceState(null, '', '#work');
      } catch (_) {
        location.hash = 'work';
      }
    }
  }

  function openResumeModal() {
    menuOverlay.hidden = true;
    caseModal.hidden = true;
    resumeModal.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeResumeModal() {
    resumeModal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-menu-close]')) {
      closeMenu();
    }

    const caseBtn = e.target.closest('[data-open-case]');
    if (caseBtn) {
      openCaseModal(caseBtn.dataset.openCase);
      return;
    }

    const resumeBtn = e.target.closest('[data-open-resume]');
    if (resumeBtn) {
      openResumeModal();
      return;
    }

    const filterBtn = e.target.closest('.filter-chip');
    if (filterBtn) {
      activeFilter = filterBtn.dataset.filter;
      filterChips.forEach((p) => p.classList.toggle('is-active', p === filterBtn));
      renderCollageCards();
      return;
    }

    const surveyTab = e.target.closest('.survey-tab');
    if (surveyTab) {
      activeSurveyIdx = Number(surveyTab.dataset.surveyIdx);
      const secondLife = cases.find((c) => c.id === 'second-life');
      const mount = document.getElementById('survey-explorer-mount');
      if (secondLife && mount) {
        mount.innerHTML = renderSurveyExplorer(secondLife.detail.surveyQuestions);
      }
      return;
    }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      const text = copyBtn.dataset.copy;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => showToast(`COPIED ${text}`));
      } else {
        showToast(text);
      }
      return;
    }

    if (e.target === caseModal) closeCaseModal();
    if (e.target === resumeModal) closeResumeModal();
  });

  document.getElementById('close-case-modal').addEventListener('click', closeCaseModal);
  document.getElementById('close-resume-modal').addEventListener('click', closeResumeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!menuOverlay.hidden) closeMenu();
      if (!caseModal.hidden) closeCaseModal();
      if (!resumeModal.hidden) closeResumeModal();
    }
  });

  // Initial render
  renderCollageCards();

  if (location.hash.startsWith('#case/')) {
    const id = location.hash.replace('#case/', '');
    openCaseModal(id, false);
  }
})();
