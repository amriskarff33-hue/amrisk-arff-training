/* =========================================================================
   AM RISK AND TRAINING — Aviation & ARFF Training Platform
   APPLICATION
   -------------------------------------------------------------------------
   No framework, no build step, no dependencies. Hash routing so the platform
   runs identically from a web server, a USB stick, or a bare double-click of
   index.html.

   The Coach view is an OFF-LOCAL-INDEX search, not a language model. It reads
   the same curriculum data the rest of the app does, so it works with the
   network unplugged and cannot invent an answer that is not in the course
   material. Where a real model should plug in later, see answerFromIndex() —
   it is the single seam.
   ========================================================================= */

/* All three dependencies are loaded as classic scripts ahead of this file, so
   everything below shares one global scope. That is what keeps the platform
   working from a bare double-click of index.html — ES modules would be blocked
   by CORS over file://. Same reasoning as the marshalling signals app. */
const findCourse = course;

/* ── Utilities ───────────────────────────────────────────────────────── */

/** Escape every interpolated value. Course data is authored by hand and this
    is the boundary where that data becomes markup. */
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

const view = document.getElementById('view');
const banner = document.getElementById('banner');
const navBack = document.getElementById('navBack');
const appbarSub = document.getElementById('appbarSub');

function fmtMinutes(m) {
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

function say(msg, kind = 'warn') {
  if (!msg) { banner.hidden = true; return; }
  banner.textContent = msg;
  banner.hidden = false;
  banner.style.background = kind === 'fail' ? 'var(--fail)' : 'var(--warn)';
  banner.style.color = kind === 'fail' ? '#fff' : '#1A1206';
}

window.addEventListener('amrisk:persist-failed', () =>
  say('Progress cannot be saved on this device. Export your record before you leave.'));

/* ── Theme ───────────────────────────────────────────────────────────── */

const THEME_KEY = 'amrisk.arff.theme';
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(THEME_KEY, t); } catch {}
}
setTheme((() => { try { return localStorage.getItem(THEME_KEY) || 'night'; } catch { return 'night'; } })());
document.getElementById('themeToggle').addEventListener('click', () =>
  setTheme(document.documentElement.dataset.theme === 'night' ? 'day' : 'night'));

/* ── Shared partials ─────────────────────────────────────────────────── */

function ring(pct, caption) {
  const R = 46, C = 2 * Math.PI * R;
  const off = C * (1 - Math.min(100, Math.max(0, pct)) / 100);
  return `
    <div class="ring__dial">
      <svg viewBox="0 0 108 108" aria-hidden="true">
        <circle class="ring__track" cx="54" cy="54" r="${R}"></circle>
        <circle class="ring__bar" cx="54" cy="54" r="${R}"
                stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"></circle>
      </svg>
      <div class="ring__pct"><b>${Math.round(pct)}%</b><small>${esc(caption || 'complete')}</small></div>
    </div>`;
}

function meter(pct, passed) {
  return `<div class="meter${passed ? ' meter--pass' : ''}">
    <div class="meter__fill" style="width:${Math.min(100, Math.max(0, pct))}%"></div></div>`;
}

/* ── Views ───────────────────────────────────────────────────────────── */

function viewHome() {
  const o = overallProgress(CURRICULUM);
  const name = getLearner();
  const ready = contentReadiness();
  const sy = (typeof syncStatus === 'function') ? syncStatus() : null;

  // Continue where they left off: first started-but-unfinished course.
  const resume = CURRICULUM.find((c) => {
    const p = courseProgress(c);
    return !p.complete && (p.done > 0 || p.attempts > 0);
  }) || CURRICULUM[0];

  return `
    <section class="hero">
      <img class="hero__photo" src="media/1-436-110-arff-3.jpg" alt=""
           aria-hidden="true" width="1200" height="508" fetchpriority="high">
      <div class="hero__inner">
        <p class="hero__kicker">Training · Operations · Readiness</p>
        <h1 class="hero__title">Welcome to<br>AM Risk and Training</h1>
        <p class="hero__sub">Train today. For a safer tomorrow. ${PROGRAMMES.length} training
          programmes and ${CURRICULUM.length} SACAA-approved ARFF courses, carried on this
          device — with or without a signal.</p>
        <div class="hero__pillars">
          <span class="hero__pillar">Airports</span>
          <span class="hero__pillar">People</span>
          <span class="hero__pillar">Communities</span>
        </div>
      </div>
    </section>

    <div class="dash">
      <div class="dash__main">
        <div class="card procard">
          <div class="ring">
            ${ring(o.headline, 'overall')}
            <div class="ring__meta">
              <strong>${name ? esc(name) : 'Welcome aboard'}</strong>
              ${name ? `You're building a safer tomorrow.`
                     : `Set your name in Progress and your record follows you.`}
              <br>${o.doneModules} of ${o.totalModules} lessons · ${o.passedCourses} of ${o.courseTotal} courses passed
              <br>${fmtMinutes(o.minutesDone)} of ${fmtMinutes(o.minutesTotal)} studied
              ${sy ? `<br><span class="sync-mini sync-mini--${sy.key}" data-sync-mini>${esc(sy.label)}</span>` : ''}
            </div>
          </div>
          <div class="procard__continue">
            <button class="btn btn--primary btn--block" data-go="course:${resume.id}">
              ${o.doneModules ? 'Continue' : 'Start'} — ${esc(resume.code)}
            </button>
          </div>
        </div>

        <div class="section-title">
          <h2>Programmes</h2>
          <small>${PROGRAMMES.length} families</small>
        </div>
        <div class="tiles">${PROGRAMMES.map(programmeTile).join('')}</div>
      </div>

      <aside class="dash__aside">
        ${profCard()}
        <div class="card card--tight">
          <h3 style="font-size:.9rem;margin-bottom:7px">Where the work stands</h3>
          <p style="color:var(--text-2);font-size:.78rem;margin:0 0 12px;line-height:1.5">
            ${ready.authored} of ${ready.total} ARFF lessons are written and mapped to the
            approved syllabus. The other programmes are approved and in build.
            ${CURRICULUM.length - PENDING_REVIEW.length} of ${CURRICULUM.length} courses have
            had SME sign-off.
          </p>
          <button class="btn btn--block" data-tab-go="learn">Browse every programme</button>
          <button class="btn btn--block" data-go="compliance" style="margin-top:8px">Coherence &amp; compliance register</button>
        </div>
      </aside>
    </div>

    <footer class="dash__footer">
      <span>Airports</span><span>People</span><span>Communities</span>
      <span>A safer tomorrow</span>
      <em>Semper Paratus</em>
    </footer>`;
}

/* One icon per programme family. Line icons, drawn from geometry rather than
   traced, so they stay legible at 30px and cost almost nothing to cache. */
const PROGRAMME_ICONS = {
  arff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2c2.7 3.2 5.8 5.5 5.8 9.2a5.8 5.8 0 0 1-11.6 0c0-2.4 1.5-4.4 3.2-5.8.3 1.7 1.2 2.7 2.4 3.3"/></svg>`,
  'firefighting-core': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17V9.6h8l3 3.6h5V17"/><circle cx="7.4" cy="17.6" r="1.9"/><circle cx="17.2" cy="17.6" r="1.9"/><path d="M11 13.2h2.2"/></svg>`,
  'airport-ops': `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.6c.92 0 1.5.85 1.5 1.95v4.9l7.3 4.25v2.15l-7.3-2.25v4.2l2.5 1.9v1.7L12 20.1l-4 1.3v-1.7l2.5-1.9v-4.2L3.2 15.85V13.7l7.3-4.25v-4.9c0-1.1.58-1.95 1.5-1.95Z"/></svg>`,
  'fire-officer': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21.2s7-3.3 7-8.9V6.1L12 3.3 5 6.1v6.2c0 5.6 7 8.9 7 8.9Z"/><path d="m12 8.4 1.2 2.4 2.6.4-1.9 1.8.45 2.6L12 14.4l-2.35 1.2.45-2.6-1.9-1.8 2.6-.4Z"/></svg>`,
  hazmat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8 21 20H3z"/><path d="M12 9.6v4.6"/><circle cx="12" cy="17.2" r=".95" fill="currentColor" stroke="none"/></svg>`,
  'flight-crew': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.1"/><path d="M12 3.4v2.3M12 18.3v2.3M4.6 7.9l2 1.15M17.4 14.95l2 1.15M4.6 16.1l2-1.15M17.4 9.05l2-1.15"/></svg>`,
  wildlife: `<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="6.6" cy="9.4" rx="1.85" ry="2.2"/><ellipse cx="10.9" cy="7.1" rx="1.85" ry="2.2"/><ellipse cx="15.4" cy="7.7" rx="1.85" ry="2.2"/><ellipse cx="18.7" cy="11" rx="1.7" ry="2"/><path d="M8 18.4c0-2.4 2-4.4 4.4-4.4s4.4 2 4.4 4.4c0 2-2 3.1-4.4 3.1S8 20.4 8 18.4Z"/></svg>`
};

function programmeTile(p) {
  const live = p.status === 'live';
  const count = programmeCourseCount(p);
  return `
    <button class="tile" data-go="programme:${p.id}" style="--track:${p.colour}">
      <span class="tile__top">
        <span class="tile__icon" aria-hidden="true">${PROGRAMME_ICONS[p.id] || ''}</span>
        <span class="tile__badge${live ? ' tile__badge--live' : ''}">${live ? 'Live' : 'In build'}</span>
      </span>
      <span class="tile__body">
        <span class="tile__name">${esc(p.name)}</span>
        <span class="tile__meta">${count} course${count === 1 ? '' : 's'}</span>
      </span>
      <span class="tile__chev" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor"
          stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </button>`;
}

/* Prof is a presenter, not a claim. Everything he says comes from the course
   books in this build; only his voice needs a connection. */
function profCard() {
  return `
    <div class="profcard">
      <img class="profcard__photo" src="assets/prof.webp" width="700" height="561"
           alt="Prof, the training guide">
      <div class="profcard__body">
        <div class="profcard__label">Training assistant</div>
        <h2>Hi, I'm Prof — your training guide.</h2>
        <p>Ask me about ARFF, airport operations or what to study next. I answer from the
        course books on this device, and I can read the answer back to you.</p>
        <button class="btn btn--primary btn--block" data-tab-go="coach">
          <svg viewBox="0 0 24 24" aria-hidden="true" style="width:17px;height:17px">
            <path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.6A8.5 8.5 0 1 1 20.5 11.5Z"
              fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          </svg>
          Chat with Prof
        </button>
        <p class="profcard__note">Voice needs a connection. The course books never do.</p>
      </div>
    </div>`;
}

function viewLearn() {
  return `<h1>Catalogue</h1>${catalogueBody()}`;
}

/* ── Programmes ─────────────────────────────────────────────────────── */

function programmeCard(p) {
  const live = p.status === 'live';
  const count = programmeCourseCount(p);
  const prog = live ? overallProgress(CURRICULUM) : null;

  return `
    <button class="course programme" data-go="programme:${p.id}" style="--track:${p.colour}">
      <div class="course__top">
        <span class="course__code">${live ? 'Live' : 'In build'}</span>
        <span class="course__name">${esc(p.name)}</span>
      </div>
      <p class="programme__blurb">${esc(p.blurb)}</p>
      <div class="course__meta">
        <span class="pill">${count} course${count === 1 ? '' : 's'}</span>
        ${live ? '<span class="pill pill--pass">Available offline</span>'
               : '<span class="pill pill--draft">Lessons in build</span>'}
      </div>
      ${live ? meter(prog.headline, prog.headline >= 100) : ''}
    </button>`;
}

function viewProgrammes() {
  const live = PROGRAMMES.filter((p) => p.status === 'live').length;
  const build = PROGRAMMES.length - live;
  return `
    <h1>Training programmes</h1>
    <p class="detail__summary">The ATO's approved course families, grouped so a learner picks a
    programme first and then a course. ${live} programme${live === 1 ? ' is' : 's are'} live in the
    platform today; ${build} ${build === 1 ? 'is' : 'are'} approved and in build.</p>
    ${PROGRAMMES.map(programmeCard).join('')}`;
}

function viewProgramme(id) {
  const p = programmeById(id);
  if (!p) return notFound('That programme does not exist.');

  if (p.curriculum) {
    return `
      <span class="detail__code" style="--track:${p.colour}">Programme · Live</span>
      <h1>${esc(p.name)}</h1>
      <p class="detail__summary">${esc(p.blurb)}</p>
      ${catalogueBody()}`;
  }

  const list = (p.courses || []).map((c) => {
    const pc = c.id && programmeCourseById(c.id);
    if (pc) {
      return `
      <button class="course programme" data-go="programme-course:${pc.id}" style="--track:${p.colour}">
        <div class="course__top">
          <span class="course__code">${esc(pc.code)} · Approved ${esc(c.approved)}</span>
          <span class="course__name">${esc(c.title)}</span>
        </div>
        <div class="course__meta">
          <span class="pill pill--draft">In build</span>
          <span class="pill">Coherence matrix ready</span>
          <span class="pill">${pc.chapters.length} chapters</span>
        </div>
        <p class="course__intro">Open the course outline, the alignment matrix and what you will learn.</p>
      </button>`;
    }
    return `
    <div class="course course--static" style="--track:${p.colour}">
      <div class="course__top">
        <span class="course__code">Approved ${esc(c.approved)}</span>
        <span class="course__name">${esc(c.title)}</span>
      </div>
      <div class="course__meta">
        <span class="pill pill--draft">In build</span>
        <span class="pill">SACAA-approved course</span>
      </div>
    </div>`;
  }).join('');

  return `
    <span class="detail__code" style="--track:${p.colour}">Programme · In build</span>
    <h1>${esc(p.name)}</h1>
    <p class="detail__summary">${esc(p.blurb)}</p>
    <div class="card card--tight">
      <p style="color:var(--text-2);font-size:.84rem;margin:0">
        These courses are approved on the ATO operations specification. Each one is authored and
        SME-reviewed before it is published here, so a course appears with its lessons only when
        that review is done. Nothing is shown as complete before it is.
      </p>
    </div>
    ${list}`;
}

function viewProgrammeCourse(id) {
  const pc = programmeCourseById(id);
  if (!pc) return notFound('That programme course does not exist.');
  const prog = programmeById(pc.programme);
  const chapterPill = (s) => s === 'progress'
    ? '<span class="pill pill--draft">In build · SME pending</span>'
    : s === 'next'
      ? '<span class="pill pill--draft">Next to author</span>'
      : s === 'reviewed'
        ? '<span class="pill pill--pass">SME reviewed</span>'
        : '<span class="pill pill--draft">Scaffold · SME pending</span>';
  const authored = typeof programmeLessonCount === 'function' ? programmeLessonCount(pc.id) : 0;
  const chaptersStarted = pc.chapters.filter((ch) =>
    typeof programmeLessonsFor === 'function' && programmeLessonsFor(pc.id, ch.n).length > 0).length;
  const authoredChapters = pc.chapters
    .map((ch) => ({ ch, secs: typeof programmeLessonsFor === 'function' ? programmeLessonsFor(pc.id, ch.n) : [] }))
    .filter((x) => x.secs.length);

  return `
    <span class="detail__code" style="--track:${prog ? prog.colour : 'var(--tr-ops)'}">${esc(pc.code)} · ${esc(prog ? prog.name : 'Programme')} · In build</span>
    <h1>${esc(pc.title)}</h1>
    <div class="lesson__meta">
      <span class="pill">Approved ${esc(pc.approved)}</span>
      <span class="pill">${pc.chapters.length} chapters</span>
      <span class="pill">${esc(pc.duration.split('—')[0].trim())}</span>
      ${authored ? `<span class="pill pill--pass">${authored} lesson${authored === 1 ? '' : 's'} authored</span>` : ''}
      <span class="pill pill--draft">In build</span>
    </div>
    <p class="detail__summary">${esc(pc.aim)}</p>

    <div class="glance">
      <div class="glance__main">
        <h2>What you will learn</h2>
        <ul class="outcomes">
          ${pc.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}
        </ul>
      </div>
      <div class="glance__side">
        <h3>Course facts</h3>
        <dl class="glance__list">
          <div><dt>Who it is for</dt><dd>${esc(pc.whoFor)}</dd></div>
          <div><dt>Prerequisites</dt><dd>${esc(pc.prerequisites)}</dd></div>
          <div><dt>Duration</dt><dd>${esc(pc.duration)}</dd></div>
          <div><dt>Assessment</dt><dd>${esc(pc.assessment)}</dd></div>
          <div><dt>Controlled source</dt><dd>${esc(pc.source)}</dd></div>
          <div><dt>TPM record</dt><dd>${esc(pc.tpm)}</dd></div>
        </dl>
      </div>
    </div>

    <div class="section-title"><h2>Coherence matrix</h2>
      <small>Chapter → outcome → SACAA → ICAO → assessment</small></div>
    <div class="card card--tight">
      <p class="coherence__note">
        Each chapter of the controlled manual is traced to the ICAO training area it delivers and
        the South African obligation behind it. Authored lessons are marked draft until an SME
        signs them off; nothing here is approved procedure yet.
      </p>
    </div>
    <div class="matrix-wrap">
      <table class="matrix">
        <thead>
          <tr><th>#</th><th>Chapter</th><th>Pages</th><th>SACAA basis</th><th>ICAO basis</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${pc.chapters.map((ch) => `
            <tr>
              <td class="matrix__n">${ch.n}</td>
              <td class="matrix__title">${esc(ch.title)}${ch.note ? `<br><small>${esc(ch.note)}</small>` : ''}</td>
              <td>${esc(ch.pages)}</td>
              <td>${refPills(ch.sacaa)}</td>
              <td>${refPills(ch.icao)}</td>
              <td>${chapterPill(ch.status)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>

    ${authoredChapters.length ? `
      <div class="section-title"><h2>Authored lessons</h2>
        <small>${authored} drafted · SME sign-off pending</small></div>
      <div class="prog-lessons">
        ${authoredChapters.map(({ ch, secs }) => `
          <div class="prog-chapter">
            <div class="prog-chapter__head">
              <span class="prog-chapter__num">${ch.n}</span>
              <div class="prog-chapter__title">
                <strong>${esc(ch.title)}</strong>
                <small>Manual pp. ${esc(ch.pages)}</small>
              </div>
              <span class="pill pill--draft">Draft · SME pending</span>
            </div>
            ${secs.map((l, i) => {
              const done = isModuleDone(l.id);
              return `<button class="module${done ? ' is-done' : ''}" data-go="programme-lesson:${pc.id}:${l.id}">
                <span class="module__num">${done ? '✓' : i + 1}</span>
                <span class="module__body">
                  <span class="module__title">${esc(l.title)}</span>
                  <span class="module__sub">${l.minutes} min · ${esc(l.source || 'Draft lesson')}</span>
                </span>
                <span class="module__go">›</span>
              </button>`;
            }).join('')}
          </div>`).join('')}
      </div>` : ''}

    <div class="card" style="margin-top:18px">
      <h3 style="font-size:.95rem;margin-bottom:6px">Build status</h3>
      <p style="color:var(--text-2);font-size:.82rem;margin:0 0 10px">
        <strong>${authored}</strong> lesson${authored === 1 ? '' : 's'} authored across
        <strong>${chaptersStarted}</strong> of ${pc.chapters.length} chapters.
        ${(() => {
          const started = pc.chapters
            .map((ch) => ({ ch, secs: typeof programmeLessonsFor === 'function' ? programmeLessonsFor(pc.id, ch.n) : [] }))
            .filter((x) => x.secs.length > 0);
          const first = started[0];
          if (!first) return 'Next: Chapter 1 — Airport Familiarisation, section 1.';
          if (started.length < pc.chapters.length) {
            return `Next: continue the remaining sections of Chapter ${first.ch.n} — ${esc(first.ch.title)} (manual pp. ${esc(first.ch.pages)}), then the chapters that follow.`;
          }
          return `All ${pc.chapters.length} chapters have at least one drafted lesson. Next: fill the remaining sections, then SME review.`;
        })()}
      </p>
      <button class="btn" data-go="programme:${pc.programme}">Back to ${esc(prog ? prog.name : 'programme')}</button>
    </div>`;
}

function viewProgrammeLesson(courseId, lessonId) {
  const pc = programmeCourseById(courseId);
  if (!pc) return notFound('That programme course does not exist.');
  const lesson = typeof programmeLessonById === 'function' ? programmeLessonById(courseId, lessonId) : null;
  if (!lesson) return notFound('That lesson does not exist.');

  const seq = programmeLessonSequence(courseId);
  const idx = seq.findIndex((l) => l.id === lesson.id);
  const prev = seq[idx - 1];
  const next = seq[idx + 1];
  const done = isModuleDone(lesson.id);
  const chapter = pc.chapters.find((ch) => ch.n === lesson.chapter);

  const draft = `
    <div class="draft">
      <svg class="draft__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
        <path d="M12 4.5l8.5 15h-17z" stroke-linejoin="round"/><path d="M12 10v4.2" stroke-linecap="round"/><path d="M12 17.1v.05" stroke-linecap="round"/>
      </svg>
      <div>
        <strong>Draft — pending SME sign-off</strong>
        <p>This lesson has been authored against the controlled course manual, but it has not yet
        been checked by a qualified subject-matter expert. Treat it as study material, never as
        approved procedure. Check every number and action against your controlled documents and
        service SOP.</p>
      </div>
    </div>`;

  const body = `<div class="prose">${renderVideos(renderPhotos(renderDiagrams(lesson.body || '')))}</div>`;
  const points = lesson.points?.length
    ? `<div class="section-title"><h2>Key points</h2></div>
       <div class="card"><ul class="outcomes">${lesson.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`
    : '';
  const refs = lesson.refs?.length
    ? `<div class="section-title"><h2>References</h2><small>Check these</small></div>
       <div class="card"><ul class="refs">${lesson.refs.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>`
    : '';

  return `
    <span class="detail__code" style="--track:${programmeById(pc.programme)?.colour || 'var(--tr-ops)'}">
      ${esc(pc.code)} · Chapter ${lesson.chapter}${chapter ? ` — ${esc(chapter.title)}` : ''}${chapter ? ` · pp. ${esc(chapter.pages)}` : ''}
    </span>
    <h1>${esc(lesson.title)}</h1>
    ${lesson.brief ? `<p class="detail__summary">${esc(lesson.brief)}</p>` : ''}
    <div class="lesson__meta">
      <span class="pill">${lesson.minutes} min</span>
      ${lesson.sme ? '<span class="pill pill--pass">SME reviewed</span>' : '<span class="pill pill--draft">Draft · SME pending</span>'}
      ${done ? '<span class="pill pill--pass">Completed</span>' : ''}
    </div>
    ${draft}
    ${body}
    ${points}
    ${refs}

    <div class="btn-row">
      ${done
        ? `<button class="btn btn--ghost" data-uncomplete="${esc(lesson.id)}">Mark not complete</button>`
        : `<button class="btn btn--primary btn--block" data-complete="${esc(lesson.id)}">Mark lesson complete</button>`}
    </div>

    <div class="btn-row">
      ${prev
        ? `<button class="btn btn--ghost" data-go="programme-lesson:${pc.id}:${prev.id}">‹ ${esc(prev.title)}</button>`
        : `<button class="btn btn--ghost" data-go="programme-course:${pc.id}">‹ Course outline</button>`}
      ${next
        ? `<button class="btn btn--ghost" data-go="programme-lesson:${pc.id}:${next.id}">${esc(next.title)} ›</button>`
        : `<button class="btn" data-go="programme-course:${pc.id}">Back to course</button>`}
    </div>`;
}

function viewCompliance() {
  const s = complianceSummary();
  const groups = {};
  for (const r of CURRICULUM_REQUIREMENTS) (groups[r.group] = groups[r.group] || []).push(r);

  return `
    <span class="detail__code" style="--track:var(--tr-core)">Compliance & coherence register</span>
    <h1>Built to the standard, and honest about the gap</h1>
    <p class="detail__summary">The legal chain behind every course: what SACAA requires of an
    approved curriculum, the ICAO training areas every RFF curriculum must cover, and the
    trace from each course to both.</p>

    <div class="statgrid">
      <div class="stat"><b>${s.courses}</b><span>courses with a coherence record</span></div>
      <div class="stat"><b>${s.reviewed}/${s.courses}</b><span>courses signed off by an SME</span></div>
      <div class="stat"><b>${s.areasCovered}/${s.areasTotal}</b><span>ICAO Att A §18.2 training areas mapped</span></div>
      <div class="stat"><b>${s.withSacaa}/${s.courses}</b><span>courses traced to a SACAA instrument</span></div>
    </div>

    <div class="section-title"><h2>What SACAA requires of a curriculum</h2>
      <small>SA-CATS 141.01.21 — curriculum approval</small></div>
    <div class="card card--tight">
      <p class="coherence__note">
        SA-CATS 141.01.2 defines the syllabus as the list of topics in the reference material, and
        the curriculum as the lessons, learning objectives, materials, assessments and evaluation
        methods. SA-CATS 141.01.21 then sets out what an approved curriculum must contain. Each
        item below shows where this platform records it — or that it stays in the controlled TPM.
        <br><br><em>Status note:</em> the SA-CATS 141 copy held is a 3 March 2020 proposal for
        substitution. Confirm the in-force version with SACAA before relying on a clause.
      </p>
    </div>
    ${Object.entries(groups).map(([g, rows]) => `
      <div class="card" style="margin-top:12px">
        <h3 style="font-size:.92rem;margin-bottom:10px">${esc(g)}</h3>
        <div class="matrix-wrap">
          <table class="matrix">
            <thead><tr><th>Reference</th><th>Required item</th><th>Where it lives</th></tr></thead>
            <tbody>
              ${rows.map((r) => `
                <tr>
                  <td class="matrix__title">${esc(r.ref)}</td>
                  <td>${esc(r.item)}</td>
                  <td>${r.gap ? '<span class="pill pill--draft">Controlled TPM</span>' : '<span class="pill pill--pass">Recorded here</span>'} ${esc(r.app)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`).join('')}

    <div class="section-title"><h2>ICAO RFF training areas</h2>
      <small>Annex 14 Vol I, Attachment A §18.2 — initial and recurrent</small></div>
    <div class="matrix-wrap">
      <table class="matrix">
        <thead><tr><th>Ref</th><th>Training area</th><th>Courses delivering it</th><th>Status</th></tr></thead>
        <tbody>
          ${ICAO_RFF_AREAS.map((a) => {
            const titles = a.courses.map((id) => (findCourse(id) || {}).code || id);
            return `<tr>
              <td class="matrix__title">${esc(a.ref)}</td>
              <td>${esc(a.title)}</td>
              <td>${titles.map((t) => `<span class="ref">${esc(t)}</span>`).join('') || '<span class="ref ref--gap">No course mapped</span>'}</td>
              <td>${a.courses.length ? '<span class="pill pill--draft">Mapped · SME pending</span>' : '<span class="pill pill--danger">Gap</span>'}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
    ${s.gaps.length ? `<div class="card card--tight" style="margin-top:12px"><p class="coherence__note">Unmapped areas: ${s.gaps.map(esc).join(', ')}</p></div>` : ''}

    <div class="section-title"><h2>Course coherence register</h2>
      <small>The 25-course ARFF Foundations catalogue</small></div>
    <div class="matrix-wrap">
      <table class="matrix">
        <thead><tr><th>Code</th><th>Course</th><th>SACAA basis</th><th>ICAO basis</th><th>Assessment</th><th>Status</th></tr></thead>
        <tbody>
          ${CURRICULUM.map((c) => {
            const coh = COHERENCE[c.id] || {};
            return `<tr>
              <td class="matrix__title">${esc(c.code)}</td>
              <td>${esc(c.title)}</td>
              <td>${refPills(coh.sacaa)}</td>
              <td>${refPills(coh.icao)}</td>
              <td>${c.assessment.pass}% + practical</td>
              <td>${coherencePill(coh.status || c.review)}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>

    <div class="section-title"><h2>Open items</h2><small>What this register does not claim</small></div>
    <div class="card">
      <ul class="outcomes">
        <li>0 of ${s.courses} courses have SME sign-off. The matrix maps them; it does not approve them.</li>
        <li>SA-CATS 139 is held as a 2015 Notice of Proposed Amendment — confirm the consolidated in-force standard.</li>
        <li>SA-CATS 141 is held as a 2020 proposal for substitution — confirm the in-force version.</li>
        <li>ICAO Doc 9137 Part 1 (Rescue and Fire Fighting Services) is not held locally; it is cited as guidance only.</li>
        <li>NFPA standards are reference only; editions and applicability must be confirmed by the SME.</li>
      </ul>
    </div>`;
}

function catalogueBody() {
  const groups = coursesByTrack();
  const chips = Object.entries(TRACKS).map(([k, t]) =>
    `<button class="chip" data-track-filter="${k}">${esc(t.name)} <span style="opacity:.6">${(groups[k] || []).length}</span></button>`).join('');

  return `
    <input class="search" id="courseSearch" type="search" placeholder="Search courses, outcomes, standards…"
           autocomplete="off" aria-label="Search courses">
    <div class="filters" role="group" aria-label="Filter by track">
      <button class="chip is-on" data-track-filter="all">All ${CURRICULUM.length}</button>
      ${chips}
    </div>
    <div id="courseResults">${allCourses(groups)}</div>`;
}

function allCourses(groups, filterTrack = 'all', query = '') {
  const q = query.trim().toLowerCase();
  let out = '';

  for (const [trackKey, track] of Object.entries(TRACKS)) {
    if (filterTrack !== 'all' && trackKey !== filterTrack) continue;
    const list = (groups[trackKey] || []).filter((c) => !q || matches(c, q));
    if (!list.length) continue;

    out += `<section class="track">
      <div class="track__head">
        <span class="track__dot" style="--track:${track.colour}"></span>
        <div>
          <h2>${esc(track.name)}</h2>
          <p class="track__blurb">${esc(track.blurb)}</p>
        </div>
      </div>
      ${list.map(courseCard).join('')}
    </section>`;
  }

  if (!out) {
    out = `<div class="empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21" stroke-linecap="round"/></svg>
      <p>No course matches “${esc(query)}”.</p>
    </div>`;
  }
  return out;
}

function matches(c, q) {
  if (c.title.toLowerCase().includes(q) || c.code.toLowerCase().includes(q)) return true;
  if (c.summary.toLowerCase().includes(q)) return true;
  if (c.outcomes.some((o) => o.toLowerCase().includes(q))) return true;
  if (c.standards.some((s) => s.toLowerCase().includes(q))) return true;
  return c.modules.some((m) => m.title.toLowerCase().includes(q));
}

function courseCard(c) {
  const p = courseProgress(c);
  const track = TRACKS[c.track];
  const done = p.complete;

  return `
    <button class="course" data-go="course:${c.id}" style="--track:${track.colour}">
      <div class="course__top">
        <span class="course__code">${esc(c.code)}</span>
        <span class="course__name">${esc(c.title)}</span>
      </div>
      <div class="course__meta">
        <span class="pill">${esc(c.level)}</span>
        <span class="pill">${fmtMinutes(c.minutes)}</span>
        <span class="pill">${p.total} lessons</span>
        ${done ? '<span class="pill pill--pass">Complete</span>'
               : p.passed ? '<span class="pill pill--pass">Assessment passed</span>' : ''}
        ${c.review !== 'reviewed' ? '<span class="pill pill--draft">Draft</span>' : ''}
      </div>
      ${meter(p.modulesPct, done)}
    </button>`;
}

function refPills(list) {
  if (!list || !list.length) return '<span class="ref ref--gap">Not yet mapped</span>';
  return list.map((r) => `<span class="ref">${esc(r)}</span>`).join('');
}

function coherencePill(status) {
  return status === 'reviewed'
    ? '<span class="pill pill--pass">SME reviewed</span>'
    : '<span class="pill pill--draft">Scaffold · SME pending</span>';
}

function coherenceTable(rows) {
  return `
    <div class="matrix-wrap">
      <table class="matrix">
        <thead>
          <tr>
            <th>#</th><th>Module</th><th>Outcome it must deliver</th>
            <th>SACAA basis</th><th>ICAO basis</th><th>Assessment</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((r, i) => `
            <tr>
              <td class="matrix__n">${i + 1}</td>
              <td class="matrix__title">${esc(r.title)}</td>
              <td>${esc(r.outcome)}</td>
              <td>${refPills(r.sacaa)}</td>
              <td>${refPills(r.icao)}</td>
              <td>${esc(r.assessment)}</td>
              <td>${coherencePill(r.status)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
}

function courseGlance(c) {
  const g = courseIntro(c);
  return `
    <div class="glance">
      <div class="glance__main">
        <h2>Course at a glance</h2>
        <p>${esc(g.intro)}</p>
        <dl class="glance__list">
          <div><dt>Who it is for</dt><dd>${esc(g.whoFor)}</dd></div>
          <div><dt>Prerequisites</dt><dd>${esc(g.prerequisites)}</dd></div>
          <div><dt>Delivery</dt><dd>${esc(g.delivery)}</dd></div>
          <div><dt>Assessment</dt><dd>Final assessment pass mark ${c.assessment.pass}%. Practical evaluation where the course requires it.</dd></div>
        </dl>
      </div>
      <div class="glance__side">
        <h3>Regulatory basis</h3>
        <p class="glance__label">SACAA</p>
        <div class="refs-inline">${refPills(g.sacaa)}</div>
        <p class="glance__label">ICAO</p>
        <div class="refs-inline">${refPills(g.icao)}</div>
        ${g.nfpa.length ? `<p class="glance__label">NFPA · reference only</p><div class="refs-inline">${refPills(g.nfpa)}</div>` : ''}
      </div>
    </div>`;
}

function coherenceSection(c) {
  const coh = coherenceFor(c);
  return `
    <div class="section-title"><h2>Coherence matrix</h2>
      <small>Outcome → SACAA → ICAO → assessment</small></div>
    <div class="card card--tight">
      <p class="coherence__note">
        Every module is traced to the outcome it must deliver, the South African obligation it
        sits under, the ICAO training area it serves and the assessment that proves it.
        ${coh.status === 'reviewed'
          ? 'An SME has signed this course off.'
          : 'This course is still a <strong>scaffold</strong>: the structure is aligned, the lesson body and module-level detail still need SME sign-off. Nothing here is approved procedure.'}
      </p>
    </div>
    ${coherenceTable(coh.rows)}`;
}

function viewCourse(id) {
  const c = findCourse(id);
  if (!c) return notFound('That course does not exist.');

  const p = courseProgress(c);
  const track = TRACKS[c.track];
  // NB: arrow wrapper is required — .map passes (item, index, array), and
  // buildLesson takes a module id string, not the module object.
  const lessons = c.modules.map((m) => buildLesson(m.id));
  const stubs = lessons.filter((l) => l.isStub).length;

  return `
    <span class="detail__code" style="--track:${track.colour}">${esc(c.code)} · ${esc(track.name)}</span>
    <h1>${esc(c.title)}</h1>
    <div class="lesson__meta">
      <span class="pill">${esc(c.level)}</span>
      <span class="pill">${fmtMinutes(c.minutes)}</span>
      <span class="pill">${c.modules.length} lessons</span>
      <span class="pill">Pass mark ${c.assessment.pass}%</span>
      ${c.review !== 'reviewed' ? '<span class="pill pill--draft">Awaiting SME review</span>' : ''}
    </div>
    <p class="detail__summary">${esc(c.summary)}</p>

    ${courseGlance(c)}

    <div class="card">
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px">
        ${ring(p.modulesPct, 'lessons')}
        <div class="ring__meta" style="color:var(--text-2)">
          <strong style="color:var(--text)">${p.done} of ${p.total} lessons</strong>
          Best assessment ${p.best}%
          ${p.attempts ? `· ${p.attempts} attempt${p.attempts > 1 ? 's' : ''}` : '· not yet attempted'}
        </div>
      </div>
      ${p.complete
        ? `<div class="pill pill--pass" style="display:inline-block;padding:7px 14px">Course complete</div>`
        : `<button class="btn btn--primary btn--block" data-go="quiz:${c.id}">
             ${p.attempts ? 'Retake the assessment' : 'Take the assessment'}
           </button>
           <p style="font-size:.76rem;color:var(--text-3);margin:10px 0 0;text-align:center">
             All ${p.total} lessons complete ${p.done === p.total ? '✓' : `(${p.done}/${p.total})`}
           </p>`}
    </div>

    <div class="section-title"><h2>Learning outcomes</h2></div>
    <div class="card"><ul class="outcomes">
      ${c.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}
    </ul></div>

    ${coherenceSection(c)}

    <div class="section-title"><h2>Lessons</h2>
      <small>${lessons.length - stubs} written · ${stubs} awaiting SME</small></div>
    ${c.modules.map((m, i) => {
      const done = isModuleDone(m.id);
      return `<button class="module${done ? ' is-done' : ''}" data-go="lesson:${c.id}:${m.id}">
        <span class="module__num">${done ? '✓' : i + 1}</span>
        <span class="module__body">
          <span class="module__title">${esc(m.title)}</span>
          <span class="module__sub">${m.minutes} min${buildLesson(m.id).isStub ? ' · draft' : ''}</span>
        </span>
        <span class="module__go">›</span>
      </button>`;
    }).join('')}

    <div class="section-title"><h2>Standards</h2><small>Governing documents</small></div>
    <div class="card"><ul class="refs">
      ${c.standards.map((s) => `<li>${esc(s)}</li>`).join('')}
    </ul></div>

    ${courseVideoSection(c.id)}

    <div class="btn-row">
      <button class="btn btn--danger" data-reset-course="${esc(c.id)}">Reset this course</button>
    </div>`;
}

function viewLesson(courseId, moduleId) {
  const c = findCourse(courseId);
  if (!c) return notFound('That course does not exist.');

  const mod = c.modules.find((m) => m.id === moduleId);
  if (!mod) return notFound('That lesson does not exist.');

  const lesson = buildLesson(moduleId);
  const idx = c.modules.indexOf(mod);
  const prev = c.modules[idx - 1];
  const next = c.modules[idx + 1];
  const done = isModuleDone(moduleId);

  // Draft banner is the single most important safety affordance in the app.
  const draft = `
    <div class="draft">
      <svg class="draft__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
        <path d="M12 4.5l8.5 15h-17z" stroke-linejoin="round"/><path d="M12 10v4.2" stroke-linecap="round"/><path d="M12 17.1v.05" stroke-linecap="round"/>
      </svg>
      <div>
        <strong>${lesson.isStub ? 'Lesson not yet written' : 'Draft — pending SME sign-off'}</strong>
        <p>${lesson.isStub
            ? 'This lesson&rsquo;s body content has not been written yet. The learning outcomes and standards below are accurate and are what this lesson must deliver. Do not treat this page as operational guidance.'
            : 'The body content below has not yet been checked by a qualified subject-matter expert. Treat it as study material, never as approved procedure. Check against your controlled documents and your service SOP.'}</p>
      </div>
    </div>`;

  // Expand {{diagram:key}} and {{video:key}} placeholders before the body is
  // injected. A missing key renders a visible marker rather than vanishing.
  const body = lesson.body
    ? `<div class="prose">${renderVideos(renderPhotos(renderDiagrams(lesson.body)))}</div>`
    : `<div class="card"><h3>What this lesson must cover</h3>
        <p style="color:var(--text-2);font-size:.88rem">The body content for this lesson has not been written.
        An SME should cover, at minimum:</p>
        <ul class="outcomes" style="margin-bottom:0">
          ${(lesson.points.length ? lesson.points : c.outcomes.slice(0, 4))
            .map((pt) => `<li>${esc(pt)}</li>`).join('')}
        </ul>
        <p style="font-size:.8rem;color:var(--text-3);margin:14px 0 0">
          Add the lesson to <code>LESSON_OVERRIDES</code> in <code>js/lessons.js</code>, keyed
          <code>${esc(moduleId)}</code>.</p>
      </div>`;

  const points = lesson.points?.length
    ? `<div class="section-title"><h2>Key points</h2></div>
       <div class="card"><ul class="outcomes">${lesson.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`
    : '';

  const refs = (lesson.refs || c.standards).length
    ? `<div class="section-title"><h2>References</h2><small>Check these</small></div>
       <div class="card"><ul class="refs">${lesson.refs.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>`
    : '';

  return `
    <span class="detail__code">${esc(c.code)} · Lesson ${idx + 1} of ${c.modules.length}</span>
    <h1>${esc(mod.title)}</h1>
    ${lesson.brief ? `<p class="detail__summary">${esc(lesson.brief)}</p>` : ''}
    <div class="lesson__meta">
      <span class="pill">${mod.minutes} min</span>
      ${done ? '<span class="pill pill--pass">Completed</span>' : ''}
    </div>
    ${draft}
    ${body}
    ${points}
    ${refs}

    <div class="btn-row">
      ${done
        ? `<button class="btn btn--ghost" data-uncomplete="${esc(moduleId)}">Mark not complete</button>`
        : `<button class="btn btn--primary btn--block" data-complete="${esc(moduleId)}">Mark lesson complete</button>`}
    </div>

    <div class="btn-row">
      ${prev ? `<button class="btn btn--ghost" data-go="lesson:${c.id}:${prev.id}">‹ ${esc(prev.title)}</button>` : ''}
      ${next ? `<button class="btn btn--ghost" data-go="lesson:${c.id}:${next.id}">${esc(next.title)} ›</button>`
             : `<button class="btn btn--primary" data-go="quiz:${c.id}">Take the assessment ›</button>`}
    </div>`;
}

function viewQuiz(id) {
  const c = findCourse(id);
  if (!c) return notFound('That course does not exist.');

  const qs = c.assessment.questions;
  return `
    <span class="detail__code">${esc(c.code)} · Assessment</span>
    <h1>${esc(c.title)}</h1>
    <p class="detail__summary">${qs.length} question${qs.length > 1 ? 's' : ''}.
    Pass mark ${c.assessment.pass}%. You can retake this as often as you need —
    your best score is what gets recorded.</p>

    ${c.review !== 'reviewed' ? `
      <div class="draft">
        <svg class="draft__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
          <path d="M12 4.5l8.5 15h-17z" stroke-linejoin="round"/><path d="M12 10v4.2" stroke-linecap="round"/><path d="M12 17.1v.05" stroke-linecap="round"/>
        </svg>
        <div>
          <strong>Assessment in draft</strong>
          <p>These questions have not been verified against the governing standard. Do not use
          this result as evidence of competence until an SME has signed it off.</p>
        </div>
      </div>` : ''}

    <div id="quizHost" data-course="${esc(c.id)}" data-pass="${c.assessment.pass}"></div>`;
}

function syncCardHtml() {
  if (typeof syncStatus !== 'function') return '';
  const s = syncStatus();
  const busy = s.phase === 'syncing';
  return `
    <div class="sync-state sync-state--${s.key}" role="status" aria-live="polite">
      <span class="sync-dot" aria-hidden="true"></span>
      <div>
        <strong>${esc(s.label)}</strong>
        <p>${esc(s.detail)}</p>
      </div>
    </div>
    <div class="btn-row">
      <button class="btn btn--primary" data-sync-now ${(!s.configured || !s.online || busy) ? 'disabled' : ''}>
        ${busy ? 'Syncing…' : 'Sync now'}
      </button>
    </div>
    <details class="sync-settings" ${!s.configured ? 'open' : ''}>
      <summary>Server settings</summary>
      <label class="sync-label" for="syncEndpoint">Server address</label>
      <input class="search" id="syncEndpoint" type="url" inputmode="url" autocomplete="off"
             value="${esc(s.endpoint)}" placeholder="https://training.example.org" style="margin-bottom:12px">
      <label class="sync-label" for="syncToken">Sync token (if your server requires one)</label>
      <input class="search" id="syncToken" type="password" autocomplete="off"
             value="${esc(s.token)}" placeholder="Bearer token" style="margin-bottom:12px">
      <div class="btn-row">
        <button class="btn btn--primary" data-sync-save>Save &amp; sync</button>
        ${s.configured ? '<button class="btn" data-sync-clear>Disconnect</button>' : ''}
      </div>
      <p class="sync-hint">
        When a server address is saved, your learner record uploads automatically whenever
        this device is online. Without one, nothing leaves this device. The token is stored
        on this device only.
      </p>
    </details>`;
}

function refreshSyncUI() {
  const card = document.getElementById('syncCard');
  if (card && typeof syncCardHtml === 'function') {
    const active = document.activeElement;
    const typing = active && card.contains(active) &&
      (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');
    if (!typing) card.innerHTML = syncCardHtml();
  }
  const mini = document.querySelector('[data-sync-mini]');
  if (mini && typeof syncStatus === 'function') {
    const s = syncStatus();
    mini.textContent = s.label;
    mini.className = `sync-mini sync-mini--${s.key}`;
  }
}

/** Re-render the current route even when the hash has not changed. */
function refreshView() {
  currentRoute = null;
  render();
}

function viewProgress() {
  const o = overallProgress(CURRICULUM);
  const name = getLearner() || '';
  const ready = contentReadiness();
  const pending = PENDING_REVIEW;
  const sy = typeof syncStatus === 'function' ? syncStatus() : null;

  const trackBars = Object.entries(TRACKS).map(([key, t]) => {
    const list = CURRICULUM.filter((c) => c.track === key);
    let d = 0, tt = 0;
    for (const c of list) { const p = courseProgress(c); d += p.done; tt += p.total; }
    const pct = tt ? Math.round((d / tt) * 100) : 0;
    return `<div class="bar-row">
      <span class="bar-row__label">${esc(t.name)}</span>
      <span class="bar-row__meter">${meter(pct, pct === 100)}</span>
      <span class="bar-row__val">${pct}%</span>
    </div>`;
  }).join('');

  const attempted = CURRICULUM.filter((c) => courseProgress(c).attempts > 0)
    .sort((a, b) => quizRecord(b.id).lastAt - quizRecord(a.id).lastAt);

  return `
    <h1>Your Progress</h1>

    <div class="card">
      <label for="learnerName" style="display:block;font-size:.74rem;letter-spacing:.1em;text-transform:uppercase;color:var(--text-3);font-weight:600;margin-bottom:7px">
        Learner name
      </label>
      <input class="search" id="learnerName" value="${esc(name)}" maxlength="80"
             placeholder="Your name" autocomplete="name" style="margin-bottom:0">
      <p style="font-size:.78rem;color:var(--text-3);margin:10px 0 0">
        Stored on this device.${sy && sy.configured
          ? ' Your record syncs to your training server automatically when online.'
          : ' No account or server is required — export your record, or connect a training server below.'}
      </p>
    </div>

    <div class="stat-grid">
      <div class="stat"><b>${o.headline}%</b><small>Overall</small></div>
      <div class="stat"><b>${o.passedCourses}<small style="font-size:.8rem">/${o.courseTotal}</small></b><small>Passed</small></div>
      <div class="stat"><b>${o.doneModules}<small style="font-size:.8rem">/${o.totalModules}</small></b><small>Lessons</small></div>
      <div class="stat"><b>${Math.round(o.minutesDone / 60)}<small style="font-size:.8rem">h</small></b><small>Studied</small></div>
    </div>

    <div class="section-title"><h2>By track</h2></div>
    <div class="card">${trackBars}</div>

    ${attempted.length ? `
      <div class="section-title"><h2>Assessment history</h2><small>Most recent first</small></div>
      ${attempted.map((c) => {
        const q = quizRecord(c.id);
        const passed = q.best >= c.assessment.pass;
        const when = new Date(q.lastAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
        return `<button class="course" data-go="course:${c.id}" style="--track:${TRACKS[c.track].colour}">
          <div class="course__top">
            <span class="course__code">${esc(c.code)}</span>
            <span class="course__name">${esc(c.title)}</span>
          </div>
          <div class="course__meta">
            <span class="pill${passed ? ' pill--pass' : ''}">Best ${q.best}%</span>
            <span class="pill">${q.attempts} attempt${q.attempts > 1 ? 's' : ''}</span>
            <span class="pill">${esc(when)}</span>
          </div>
        </button>`;
      }).join('')}` : ''}

    <div class="section-title"><h2>Server sync</h2><small>Online backup &amp; server record</small></div>
    <div class="card" id="syncCard">${syncCardHtml()}</div>

    <div class="section-title"><h2>Your record</h2><small>Portable</small></div>
    <div class="card">
      <p style="font-size:.87rem;color:var(--text-2)">
        Export your record as a single file. Carry it on a USB stick, hand it to your
        instructor, or import it on another device. Everything merges — nothing is lost.
      </p>
      <div class="btn-row">
        <button class="btn btn--primary" data-export>Export record</button>
        <button class="btn" data-import>Import record</button>
      </div>
      <input type="file" id="importFile" accept="application/json,.json" hidden>
    </div>

    <div class="section-title"><h2>Curriculum status</h2><small>Content readiness</small></div>
    <div class="card">
      <p style="font-size:.87rem;color:var(--text-2);margin-bottom:10px">
        ${ready.authored} of ${ready.total} lessons written ·
        ${CURRICULUM.length - pending.length} of ${CURRICULUM.length} courses SME approved.
      </p>
      ${meter(Math.round((ready.authored / ready.total) * 100))}
      <p style="font-size:.78rem;color:var(--text-3);margin:12px 0 0">
        Draft content is labelled as draft throughout the app and is never presented as
        approved procedure.
      </p>
    </div>

    <div class="btn-row">
      <button class="btn btn--danger btn--block" data-clear-all>Delete my record</button>
    </div>`;
}

function viewCoach() {
  const voice = profVoiceAvailable();
  const online = navigator.onLine;
  const micReady = voice && online;
  return `
    <h1>Prof</h1>
    <div class="coach">
      <div class="prof__head">
        <div class="prof__avatar" aria-hidden="true">
          <img src="assets/prof.webp" alt="" width="700" height="561">
        </div>
        <div class="prof__id">
          <strong>Prof</strong>
          <small id="profStatus">${esc(profStatusText())}</small>
        </div>
        <button class="prof__speak" data-speak aria-pressed="${speakEnabled() ? 'true' : 'false'}"
                aria-label="Read answers aloud" title="Read answers aloud">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.8a7.4 7.4 0 0 1 0 10.4"/>
          </svg>
        </button>
      </div>

      <div class="coach__q">
        <p style="font-size:.86rem;color:var(--text-2);margin:0">
          Ask about any of the 25 ARFF courses. I answer from the course books on this device;
          with a connection you can talk to me instead of typing.
        </p>
      </div>

      <div class="coach__suggest">
        <button class="chip" data-suggest="foam">Foam</button>
        <button class="chip" data-suggest="SCBA">SCBA</button>
        <button class="chip" data-suggest="level determination">Level determination</button>
        <button class="chip" data-suggest="off-airport">Off-airport</button>
        <button class="chip" data-suggest="dangerous goods">Dangerous goods</button>
        <button class="chip" data-suggest="water supply">Water supply</button>
        <button class="chip" data-suggest="extrication">Extrication</button>
        <button class="chip" data-suggest="lithium">Lithium</button>
      </div>

      <textarea class="coach__input" id="coachInput" placeholder="e.g. What are the agent requirements for a higher level?"
                aria-label="Your question"></textarea>

      <div class="prof__actions">
        <button class="prof__mic" data-mic ${micReady ? '' : 'disabled'}
                aria-pressed="false" aria-label="Ask by voice">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0"/><path d="M12 17.5V21"/><path d="M9 21h6"/>
          </svg>
          <span>Tap to talk</span>
        </button>
        <button class="btn btn--primary" data-ask>Ask</button>
      </div>
      <p class="prof__hint" id="profHint">${esc(profHintText())}</p>

      <div id="coachOut" style="margin-top:16px"></div>

      <div class="coach__disclaimer">
        <strong>Offline this is an index of the course books, not a language model.</strong>
        It can only find what is already written in the 25 courses — it will not reason,
        calculate or improvise, and it will never invent an answer. Voice input uses your
        browser's speech service and needs a connection; the audio may leave this device.
        The course material itself never does. Most lessons are still drafts, so treat what
        it finds as study material. For operational decisions, use your controlled documents and SOPs.
      </div>
    </div>`;
}

function notFound(msg) {
  return `<div class="empty">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v5" stroke-linecap="round"/><path d="M12 16.2v.05" stroke-linecap="round"/></svg>
    <p>${esc(msg)}</p>
    <div class="btn-row"><button class="btn" data-tab-go="learn">Back to the catalogue</button></div>
  </div>`;
}

/* ── Coach search ────────────────────────────────────────────────────── */

/** The single seam where a real model would plug in later. */
function answerFromIndex(question) {
  const terms = question.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 2);
  if (!terms.length) return [];

  const hits = [];
  for (const c of CURRICULUM) {
    const hay = [c.title, c.code, c.summary, ...c.outcomes, ...c.standards,
                 ...c.modules.map((m) => m.title)].join(' ').toLowerCase();
    let score = 0;
    const matched = [];
    for (const t of terms) {
      if (hay.includes(t)) { score += 1; matched.push(t); }
    }
    // A title hit is a much stronger signal than a passing standards mention.
    if (c.title.toLowerCase().includes(terms.join(' '))) score += 3;
    if (score) hits.push({ c, score, matched });
  }

  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, 4);
}

/* ── Prof voice ─────────────────────────────────────────────────────── */

const SPEAK_KEY = 'amrisk.arff.speak';
let profRec = null;

function profVoiceAvailable() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

function speakEnabled() {
  try { return localStorage.getItem(SPEAK_KEY) === '1'; } catch { return false; }
}

function setSpeakEnabled(on) {
  try { localStorage.setItem(SPEAK_KEY, on ? '1' : '0'); } catch {}
}

function profStatusText() {
  if (!profVoiceAvailable()) return 'Voice input is not supported in this browser · books still work offline';
  return navigator.onLine ? 'Online · tap the mic and talk' : 'Offline · answering from the course books';
}

function profHintText() {
  if (!profVoiceAvailable()) return 'Voice input is not available in this browser. Type your question instead.';
  if (!navigator.onLine) return 'Voice input needs a connection. Offline, type your question — the course books are all here.';
  return 'Tap the mic and speak; your words are searched against the course books.';
}

function updateProfStatus() {
  const s = document.getElementById('profStatus');
  const h = document.getElementById('profHint');
  const mic = document.querySelector('[data-mic]');
  if (s) s.textContent = profStatusText();
  if (h) h.textContent = profHintText();
  if (mic) mic.disabled = !(profVoiceAvailable() && navigator.onLine);
}

/** Read an answer aloud. Speech synthesis generally runs on-device, so this
    keeps working offline even though speech *input* needs a connection. */
function profSpeak(text) {
  if (!('speechSynthesis' in window)) return;
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean.slice(0, 420));
  u.lang = navigator.language || 'en-GB';
  u.rate = 1.02;
  window.speechSynthesis.speak(u);
}

function askProf(question) {
  const q = String(question || '').trim();
  if (!q) { document.getElementById('coachInput')?.focus(); return; }
  renderCoachAnswer(q);
  if (!speakEnabled()) return;
  const hits = answerFromIndex(q);
  if (!hits.length) { profSpeak(`Nothing in the course books covers ${q} yet.`); return; }
  const first = hits[0].c;
  profSpeak(`${hits.length} course${hits.length > 1 ? 's' : ''} cover that. The closest is ${first.title}. ${first.summary}`);
}

function startProfListening() {
  const input = document.getElementById('coachInput');
  const mic = document.querySelector('[data-mic]');
  if (!input || !mic) return;

  // A second tap stops the recording that is already running.
  if (profRec) { try { profRec.stop(); } catch {} return; }

  if (!profVoiceAvailable()) return;
  if (!navigator.onLine) {
    say('Voice input needs a connection. Offline, type your question — the course books are on this device.', 'warn');
    return;
  }

  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new Rec();
  rec.interimResults = true;
  rec.continuous = false;

  rec.onresult = (ev) => {
    let text = '';
    for (let i = ev.resultIndex; i < ev.results.length; i++) text += ev.results[i][0].transcript;
    input.value = text.trim();
  };
  rec.onerror = (ev) => {
    mic.classList.remove('is-listening');
    mic.setAttribute('aria-pressed', 'false');
    profRec = null;
    if (ev.error === 'not-allowed') say('Microphone permission was declined. You can still type your question.', 'warn');
    else if (ev.error === 'network') say('Voice input needs a connection. Offline, type your question.', 'warn');
    else if (ev.error !== 'aborted' && ev.error !== 'no-speech') say('Voice input stopped: ' + ev.error, 'warn');
  };
  rec.onend = () => {
    mic.classList.remove('is-listening');
    mic.setAttribute('aria-pressed', 'false');
    profRec = null;
    if (input.value.trim()) askProf(input.value.trim());
  };

  profRec = rec;
  mic.classList.add('is-listening');
  mic.setAttribute('aria-pressed', 'true');
  try { rec.start(); }
  catch {
    profRec = null;
    mic.classList.remove('is-listening');
    mic.setAttribute('aria-pressed', 'false');
  }
}

function renderCoachAnswer(q) {
  const hits = answerFromIndex(q);
  const out = document.getElementById('coachOut');

  if (!hits.length) {
    out.innerHTML = `<div class="why">Nothing in the catalogue covers “${esc(q)}”.
      This is a real gap, not a bug — worth raising with whoever owns the curriculum.</div>`;
    return;
  }

  out.innerHTML = `
    <p style="font-size:.8rem;color:var(--text-3);margin-bottom:12px">
      ${hits.length} course${hits.length > 1 ? 's' : ''} in the catalogue mention ${esc(q.trim())}.
    </p>
    ${hits.map(({ c, matched }) => {
      const p = courseProgress(c);
      const rel = c.outcomes.filter((o) => matched.some((m) => o.toLowerCase().includes(m)));
      return `<div class="card card--tight" style="margin-bottom:10px">
        <button class="course__top" data-go="course:${esc(c.id)}"
                style="background:none;border:0;padding:0;width:100%;cursor:pointer">
          <span class="course__code">${esc(c.code)}</span>
          <span class="course__name" style="color:var(--text)">${esc(c.title)}</span>
        </button>
        ${rel.length ? `<ul class="outcomes" style="margin:10px 0 0">
          ${rel.slice(0, 3).map((r) => `<li style="font-size:.83rem">${esc(r)}</li>`).join('')}
        </ul>` : `<p style="font-size:.82rem;color:var(--text-2);margin:9px 0 0">${esc(c.summary)}</p>`}
        <p style="font-size:.74rem;color:var(--text-3);margin:10px 0 0">
          ${p.done > 0 ? `${p.done}/${p.total} lessons done` : 'Not started'}
          ${c.review !== 'reviewed' ? ' · draft content' : ''}
        </p>
      </div>`;
    }).join('')}`;
}

/* ── Quiz engine ─────────────────────────────────────────────────────── */

/**
 * One question at a time. Immediate feedback with an explanation, because a
 * quiz that only reports a score teaches nothing on the questions you missed.
 */
function mountQuiz(host, course) {
  const qs = course.assessment.questions;
  const pass = Number(host.dataset.pass);
  let i = 0, correct = 0, answered = false;

  host.innerHTML = '';

  function step() {
    // Replace, never stack. Appending would leave every answered question
    // stacked above the current one.
    host.innerHTML = '';

    const q = qs[i];
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <p style="font-size:.74rem;letter-spacing:.14em;text-transform:uppercase;color:var(--text-3);font-weight:600;margin-bottom:10px">
        Question ${i + 1} of ${qs.length}
      </p>
      <div class="quiz__q">${esc(q.q)}</div>
      <div class="opts">
        ${q.options.map((o, n) => `
          <button class="opt" data-n="${n}">
            <span class="opt__key">${'ABCD'[n]}</span>
            <span>${esc(o)}</span>
          </button>`).join('')}
      </div>
      <div class="feedback"></div>
      <div class="btn-row"><button class="btn btn--primary btn--block hidden" data-next>
        ${i === qs.length - 1 ? 'See my result' : 'Next question'}
      </button></div>`;

    wrap.querySelector('.opts').addEventListener('click', (e) => {
      const btn = e.target.closest('.opt');
      if (!btn || answered) return;
      answered = true;

      const picked = Number(btn.dataset.n);
      const right = picked === q.answer;
      if (right) correct++;

      for (const o of wrap.querySelectorAll('.opt')) {
        const n = Number(o.dataset.n);
        o.disabled = true;
        if (n === q.answer) o.classList.add('is-right');
        else if (n === picked) o.classList.add('is-wrong');
      }

      const fb = wrap.querySelector('.feedback');
      fb.innerHTML = `
        <div class="why">
          <strong>${right ? 'Correct.' : 'Not quite.'}</strong>
          ${esc(q.why)}
          ${q.sme ? `<br><br><span style="font-size:.78rem;color:var(--warn)">
            <strong>Pending SME verification.</strong> This answer has not yet been checked
            against the governing standard.</span>` : ''}
        </div>`;

      wrap.querySelector('[data-next]').classList.remove('hidden');
      wrap.querySelector('[data-next]').focus();
    });

    wrap.querySelector('[data-next]').addEventListener('click', () => {
      i++;
      if (i < qs.length) { answered = false; step(); }
      else finish();
    });

    host.appendChild(wrap);
  }

  function finish() {
    const pct = Math.round((correct / qs.length) * 100);
    const passed = pct >= pass;
    const rec = recordQuizAttempt(course.id, pct, { correct, total: qs.length, pass: passed });

    host.innerHTML = `
      <div class="score">
        <div class="score__big ${passed ? 'is-pass' : 'is-fail'}">${pct}%</div>
        <div class="score__label">${passed ? 'Passed' : `Pass mark ${pass}%`}</div>
        <p style="margin:16px 0 0;color:var(--text-2);font-size:.88rem">
          ${correct} of ${qs.length} correct · best score ${rec.best}%
          ${rec.attempts > 1 ? `· ${rec.attempts} attempts` : ''}
        </p>
        <div class="btn-row">
          <button class="btn" data-go="course:${course.id}">Back to course</button>
          <button class="btn btn--primary" data-mount-quiz>Retake</button>
        </div>
      </div>
      ${!passed ? `<div class="why" style="margin-top:12px">
        Not a failure — a signal. Work through the lessons again, particularly the ones you
        got wrong, then come back. Your best score is what gets recorded.
      </div>` : ''}`;

    const p = courseProgress(course);
    if (p.complete && !host.querySelector('.course-complete-note')) {
      host.insertAdjacentHTML('beforeend', `
        <div class="pill pill--pass" style="display:block;text-align:center;padding:11px;margin-top:12px">
          Course complete — ${course.modules.length} lessons and the assessment.
        </div>`);
    }
    host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  step();
}

/* ── Router ──────────────────────────────────────────────────────────── */

const TABS = ['home', 'learn', 'progress', 'coach'];
let currentTab = 'home';
let currentRoute = null;   // null, not '' — an empty hash is a real route and must
                          // still render on first load.

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  // Colons are accepted as separators as well as slashes. Links inside the app
  // are authored kind:id, and older bookmarks and hand-typed URLs may still
  // carry that form, so normalise both rather than landing on "Page not found".
  const parts = raw.replace(/:/g, '/').split('/').filter(Boolean);
  return { parts, tab: parts[0] || 'home' };
}

function render() {
  const { parts, tab } = parseHash();
  const key = parts.join('/');
  if (key === currentRoute) return;
  currentRoute = key;

  // Leaving a page stops any speech or dictation still running.
  if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch {} }
  if (profRec) { try { profRec.abort(); } catch {} profRec = null; }

  const sub = appbarSub;
  navBack.hidden = parts.length <= 1;

  if (tab === 'home')            { view.innerHTML = viewHome(); sub.textContent = 'Aviation & ARFF Training'; }
  else if (tab === 'learn')      { view.innerHTML = viewProgrammes(); sub.textContent = 'Training programmes'; }
  else if (tab === 'progress')   { view.innerHTML = viewProgress(); sub.textContent = 'Progress & record'; }
  else if (tab === 'videos')     { view.innerHTML = videoLibrarySection(); sub.textContent = 'Video library'; }
  else if (tab === 'standards') { view.innerHTML = standardsSection(); sub.textContent = 'South African regulatory basis'; }
  else if (tab === 'coach')      { view.innerHTML = viewCoach(); sub.textContent = 'Training assistant'; }
  else if (tab === 'programme')  {
    const p = programmeById(parts[1]);
    view.innerHTML = viewProgramme(parts[1]);
    sub.textContent = p ? p.name : 'Programme';
    if (p && p.curriculum) wireLearnFilters();
  }
  else if (tab === 'compliance') { view.innerHTML = viewCompliance(); sub.textContent = 'Compliance & coherence'; }
  else if (tab === 'programme-course') { view.innerHTML = viewProgrammeCourse(parts[1]); sub.textContent = 'Programme course'; }
  else if (tab === 'programme-lesson') { view.innerHTML = viewProgrammeLesson(parts[1], parts[2]); sub.textContent = 'Programme lesson'; }
  else if (tab === 'course')     { view.innerHTML = viewCourse(parts[1]); sub.textContent = 'Course'; }
  else if (tab === 'lesson')     { view.innerHTML = viewLesson(parts[1], parts[2]); sub.textContent = 'Lesson'; }
  else if (tab === 'quiz') {
    const c = findCourse(parts[1]);
    view.innerHTML = c ? viewQuiz(parts[1]) : notFound('That course does not exist.');
    sub.textContent = 'Assessment';
    if (c) mountQuiz(document.getElementById('quizHost'), c);
  }
  else { view.innerHTML = notFound('Page not found.'); sub.textContent = 'Not found'; }

  const tabMap = { programme: 'learn', 'programme-course': 'learn', 'programme-lesson': 'learn', compliance: 'standards' };
  syncTabs(TABS.includes(tab) ? tab : (tabMap[tab] || 'home'));
  // Only the dashboard uses the wider canvas; lessons keep the reading measure.
  view.classList.toggle('view--wide', tab === 'home');
  view.scrollTop = 0;
  window.scrollTo(0, 0);
  view.focus({ preventScroll: true });
}

function syncTabs(active) {
  currentTab = active;
  for (const b of document.querySelectorAll('.tab')) {
    b.classList.toggle('is-active', b.dataset.tab === active);
  }
}

function wireLearnFilters() {
  const search = document.getElementById('courseSearch');
  const results = document.getElementById('courseResults');
  const groups = coursesByTrack();
  let track = 'all';

  const apply = () => { results.innerHTML = allCourses(groups, track, search.value); };

  for (const chip of document.querySelectorAll('[data-track-filter]')) {
    chip.addEventListener('click', () => {
      track = chip.dataset.trackFilter;
      for (const c of document.querySelectorAll('[data-track-filter]')) c.classList.toggle('is-on', c === chip);
      apply();
    });
  }
  search.addEventListener('input', apply);
}

/* ── Events ──────────────────────────────────────────────────────────── */

document.getElementById('navBack').addEventListener('click', () => history.back());

for (const btn of document.querySelectorAll('.tab')) {
  btn.addEventListener('click', () => { location.hash = `#/${btn.dataset.tab}`; });
}

view.addEventListener('click', async (e) => {
  /* Video facade: swap the card for a real player only on request, and refuse
     honestly when there is no network rather than showing a broken frame. */
  const play = e.target.closest('[data-play-video]');
  if (play) {
    const fig = play.closest('.video');
    const v = videoFor(play.dataset.playVideo);
    if (!v || !fig) return;

    if (!navigator.onLine) {
      const note = document.createElement('p');
      note.className = 'video__offline';
      note.textContent = 'No connection — this video cannot play. The lesson text and any diagrams above cover the same ground and work offline.';
      fig.querySelector('.video__facade').replaceWith(note);
      return;
    }

    const frame = document.createElement('div');
    frame.className = 'video__frame';
    frame.innerHTML = `<iframe src="${videoEmbedUrl(v)}" title="${esc(v.title)}"
      allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    play.replaceWith(frame);
    return;
  }

  const go = e.target.closest('[data-go]');
  if (go) {
    // data-go is authored as kind:id[:sub] because it reads better inline,
    // but the hash router is path-based. Translate the separators here so a
    // link can never land on the bare "Page not found" state. Both forms are
    // accepted, so hand-written markup is safe too.
    location.hash = '#/' + String(go.dataset.go).replace(/:/g, '/');
    return;
  }

  const tabGo = e.target.closest('[data-tab-go]');
  if (tabGo) { location.hash = `#/${tabGo.dataset.tabGo}`; return; }

  const mount = e.target.closest('[data-mount-quiz]');
  if (mount) {
    const c = findCourse(parseHash().parts[1]);
    if (c) mountQuiz(document.getElementById('quizHost'), c);
    return;
  }

  const complete = e.target.closest('[data-complete]');
  if (complete) {
    completeModule(complete.dataset.complete);
    say('Lesson complete.', 'ok');
    refreshView();
    setTimeout(() => say(null), 1600);
    return;
  }

  const uncomplete = e.target.closest('[data-uncomplete]');
  if (uncomplete) { uncompleteModule(uncomplete.dataset.uncomplete); refreshView(); return; }

  const reset = e.target.closest('[data-reset-course]');
  if (reset) {
    const c = findCourse(reset.dataset.resetCourse);
    if (c && confirm(`Reset all lesson progress for “${c.title}”?\n\nYour assessment best score is kept.`)) {
      resetCourse(c.id, c.modules.map((m) => m.id));
      refreshView();
    }
    return;
  }

  const syncNow = e.target.closest('[data-sync-now]');
  if (syncNow) {
    const res = await performSync({ manual: true });
    if (res.ok) {
      say(res.changed ? 'Synced — updates from the training server were applied.' : 'Record synced with the training server.', 'ok');
    } else if (res.reason === 'offline') {
      say('No connection. Changes are saved on this device and will sync when online.');
    } else if (res.reason === 'unconfigured') {
      say('Add a training server address first.');
    } else {
      say(`Sync failed: ${res.error || 'could not reach the server.'}`, 'fail');
    }
    refreshSyncUI();
    setTimeout(() => say(null), 3500);
    return;
  }

  if (e.target.closest('[data-sync-save]')) {
    const endpoint = document.getElementById('syncEndpoint')?.value || '';
    const token = document.getElementById('syncToken')?.value || '';
    const res = saveSyncConfig(endpoint, token);
    if (!res.ok) {
      say(res.error, 'fail');
    } else {
      say(endpoint.trim() ? 'Server settings saved — syncing when online.' : 'Server cleared. Record kept on this device.', 'ok');
      refreshSyncUI();
      setTimeout(() => say(null), 2500);
    }
    return;
  }

  if (e.target.closest('[data-sync-clear]')) {
    if (confirm('Disconnect this device from the training server?\n\nYour local record stays on this device.')) {
      clearSyncConfig();
      refreshSyncUI();
      say('Server disconnected. Record kept on this device.', 'ok');
      setTimeout(() => say(null), 2500);
    }
    return;
  }

  if (e.target.closest('[data-export]')) { exportRecord(); return; }

  if (e.target.closest('[data-import]')) {
    document.getElementById('importFile')?.click();
    return;
  }

  if (e.target.closest('[data-clear-all]')) {
    if (confirm('Delete your entire training record from this device?\n\nThis cannot be undone. Export first if you want to keep it.')) {
      clearAll();
      refreshView();
    }
    return;
  }

  const suggest = e.target.closest('[data-suggest]');
  if (suggest) {
    const input = document.getElementById('coachInput');
    input.value = suggest.dataset.suggest;
    askProf(input.value);
    input.focus();
    return;
  }

  if (e.target.closest('[data-mic]')) { startProfListening(); return; }

  const speakBtn = e.target.closest('[data-speak]');
  if (speakBtn) {
    const on = !speakEnabled();
    setSpeakEnabled(on);
    speakBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (!on && 'speechSynthesis' in window) window.speechSynthesis.cancel();
    return;
  }

  if (e.target.closest('[data-ask]')) {
    const input = document.getElementById('coachInput');
    askProf(input.value);
    return;
  }
});

/* Learner name + import file live outside the click flow above. */
view.addEventListener('change', (e) => {
  if (e.target.id === 'learnerName') setLearner(e.target.value);

  if (e.target.id === 'importFile') {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importRecord(String(reader.result));
        say('Record imported and merged.', 'ok');
        refreshView();
      } catch (err) {
        say(err.message || 'Could not import that file.', 'fail');
      }
    };
    reader.onerror = () => say('Could not read that file.', 'fail');
    reader.readAsText(file);
  }
});

/* Prof's status follows the connection: voice input needs one, the books do not. */
window.addEventListener('online', updateProfStatus);
window.addEventListener('offline', updateProfStatus);

window.addEventListener('hashchange', render);

window.addEventListener('amrisk:sync', refreshSyncUI);

/* Re-render when progress changes anywhere, so the header/ring stay true. */
subscribe(() => {
  // Avoid a re-render mid-quiz, which would wipe the in-progress answers.
  if (parseHash().parts[0] === 'quiz') return;
});

/* ── Boot ────────────────────────────────────────────────────────────── */

render();

/* Service worker: only meaningful over http(s), so a file:// run is unaffected.
   Also skipped on localhost, because a stale-while-revalidate worker will
   happily serve a stale app.js to the person developing it — the classic
   "my fix did nothing" trap. Production hosts still get full offline. */
const isLocalDev = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !isLocalDev) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      /* Offline caching unavailable — the app still runs, just online-only. */
    });
  });
}
