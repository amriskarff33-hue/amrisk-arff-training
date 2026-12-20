/* =========================================================================
   AM RISK AND TRAINING — Programme course lessons
   -------------------------------------------------------------------------
   Authored lesson bodies for approved courses that sit outside the 25-course
   ARFF catalogue (those live in js/lessons.js). Every lesson here is tied to
   a page range of the controlled course manual and carries the same draft /
   SME-pending discipline as the rest of the platform.

   Advanced Aircraft Firefighting (AFF-01) — course manual:
     "Advanced Aircraft Rescue and Fire Fighting Course Manual"
     AARFF, Issue 1 — 2021, 148 pages, 12 chapters, 10 days / 80 hours.
   TPM 001 Rev 1 (30/06/2023) course 3 — Revision 0, 03 March 2021.

   Safety/provenance pass: Chapters 1–7 are drafts only. Unverified figures,
   unsafe or contradictory source instructions, and reproduced third-party
   standards material are withheld pending SME review. ICAO, NFPA and IATA
   documents are cited by title only; no tables, figures, classifications or
   definitions are reproduced.

   Breathing Apparatus (BA) — course manual:
     "Breathing Apparatus Training" (Issue 1, 38 pages, 18 modules).
   All 18 BA lessons are SME-pending drafts. Numeric thresholds, formulas,
   test steps, entry-control rules, line-signal codes and search tactics are
   withheld pending SME review; manual figures are cited, not shipped.
   ========================================================================= */

'use strict';

const PROGRAMME_LESSONS = { 'advanced-aircraft-firefighting': {}, 'breathing-apparatus': {} };

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 1';
  const local = 'Current AIP entry, aerodrome manual, aerodrome emergency plan and ATO controlled procedures';
  const icao = 'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 and Attachment A (reference only; not reproduced)';

  const lessons = [
    {
      title: 'Introduction and types of airports',
      pages: 'pp. 11–13',
      sections: '§1.1',
      m: 20,
      points: [
        'Airport familiarisation is a rescue capability: crews need to find any required point on the aerodrome quickly, by day or night and in reduced visibility.',
        'The manual distinguishes airports with an operating control tower from those without; tower hours and alerting arrangements can vary with place and time.',
        'Several agencies use different airport classification systems. Confirm which system applies to your aerodrome and do not mix them.',
        'ICAO aerodrome categories and related criteria are cited by title only in this draft; no table, formula, worked example or classification is reproduced.',
        'Learn your aerodrome’s layout, runway and taxiway system, access routes, gates and alerting/communication arrangements from current controlled documents.'
      ],
      detail: 'The 2021 manual opens with the operational need for airport familiarisation and then discusses airport classification. This draft keeps that familiarisation message but deliberately withholds the reproduced ICAO category table, rules and worked example. Those details belong to the current controlled Annex 14 and South African standards; confirm the consolidated CAR Part 139 and SA-CATS 139 wording with the responsible authority before teaching any category or protection-level requirement.',
      refs: [
        'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 and Attachment A (cited by title only)',
        'Current consolidated CAR Part 139 and SA-CATS 139 as confirmed by the operator and SACAA'
      ]
    },
    {
      title: 'Airport traffic patterns',
      pages: 'pp. 13–14',
      sections: '§1.2',
      m: 15,
      photos: ['aaff-fig03-traffic-pattern'],
      points: [
        'A traffic pattern is the standard route aircraft normally fly when entering or leaving an aerodrome; local directions, altitudes and reporting points vary.',
        'An aircraft declaring an emergency may receive priority and use a straight-in or modified approach rather than the standard pattern.',
        'Position terms such as crosswind, downwind, base and final help crews understand an aircraft’s reported position, but exact circuit details must be confirmed locally.',
        'Confirm circuit direction, altitude, runway-in-use and position-reporting procedures from the current AIP entry, aerodrome manual and emergency plan.',
        'Do not assume a standard approach or circuit when an emergency aircraft is inbound.'
      ],
      detail: 'The manual explains the standard traffic-pattern legs and notes that emergencies may alter the approach. It also identifies a recommended standard circuit direction, but local rules can differ. This draft does not reproduce regulatory circuit criteria or rely on the borrowed diagram as authority; use the current AIP and aerodrome manual, and verify the alerting handover in the AEP.'
    },
    {
      title: 'Runway and taxiway numbering',
      pages: 'pp. 14–15',
      sections: '§1.3',
      m: 15,
      photos: ['aaff-fig04-runway-numbering'],
      points: [
        'Runway designators are linked to the direction of the runway and the magnetic bearing for aircraft using that end; the two ends of a strip normally carry reciprocal numbers.',
        'Parallel runways may be distinguished by letters such as L, C or R, as published for the specific aerodrome.',
        'The manual gives an illustrative numbering example and a special-case note; the exact rounding and designation rules are withheld here and must be confirmed from current controlled standards.',
        'Taxiway designators are determined locally and are not standardised internationally; learn the layout of your own aerodrome.',
        'In an emergency, confirm the runway designator and the meaning of a position report from ATC and the aerodrome documentation.'
      ],
      detail: 'The source introduces runway numbering through a simple example and notes that taxiway numbering is local. Some details in the 2021 wording require checking against the current standards. This draft therefore does not reproduce a numbering rule, rounding method or special-case marking as authoritative; use the current AIP, aerodrome chart and aerodrome manual.',
      refs: ['ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (reference only)']
    },
    {
      title: 'Airfield lighting',
      pages: 'pp. 15–16',
      sections: '§1.4',
      m: 15,
      photos: ['aaff-fig05-runway-lighting'],
      points: [
        'Airfield lighting helps crews identify runways, taxiways, obstacles and movement areas at night or in reduced visibility.',
        'The manual associates colours with different parts of the movement area; treat these as recognition aids rather than a stand-alone navigation method.',
        'The specific spacings and lengths quoted in the source are withheld pending confirmation against the current standard and the actual installation.',
        'Confirm the lighting configuration, operating status and any unserviceable lights from the AIP, aerodrome manual, NOTAMs and ATC before a night response.',
        'Follow cleared routes and the aerodrome’s marshalling and access procedures; do not enter a runway or taxiway on lighting colour alone.'
      ],
      detail: 'The manual gives a short colour guide and older imperial spacing figures. This draft removes the numeric figures because they are unverified and may not match the current standard or local aerodrome. Learn your own lighting system from controlled aerodrome documentation and practical familiarisation, and check serviceability before night operations.',
      refs: ['ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (lighting, reference only)']
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'aaff-c1-s' + (index + 1);
    const photosHtml = (lesson.photos || []).map((p) => '{{photo:' + p + '}}').join('\n');
    entries[id] = {
      id,
      chapter: 1,
      order: index + 1,
      title: lesson.title,
      minutes: lesson.m,
      sme: false,
      brief: lesson.points[0],
      source: 'Course manual ' + lesson.pages,
      points: lesson.points,
      refs: [manual + ' ' + lesson.sections + ', ' + lesson.pages, local, icao].concat(lesson.refs || []),
      body: `
        <p class="caution"><strong>Draft · SME review required.</strong> This historical
        source is not operational authority. Use the current approved local procedures,
        controlled aerodrome documents and manufacturer/operator data; practical decisions
        belong to trained personnel and incident command.</p>
        <h3>Source discussion</h3>
        <p>${lesson.detail}</p>
        ${photosHtml}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current terminology, local procedures and any
        potentially conflicting or outdated guidance. Restore detailed tactics, quotations or
        figures only after review and rights verification.</div>
      `
    };
  });

  Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], entries);
})();

/* ── Helpers ─────────────────────────────────────────────────────────── */

function programmeLessonsFor(courseId, chapterN) {
  const all = PROGRAMME_LESSONS[courseId] || {};
  return Object.values(all)
    .filter((l) => l.chapter === chapterN)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

function programmeLessonById(courseId, lessonId) {
  const all = PROGRAMME_LESSONS[courseId] || {};
  return all[lessonId] || null;
}

function programmeLessonSequence(courseId) {
  const all = PROGRAMME_LESSONS[courseId] || {};
  return Object.values(all).sort((a, b) =>
    (a.chapter - b.chapter) || ((a.order || 0) - (b.order || 0)));
}

function programmeLessonCount(courseId) {
  const all = PROGRAMME_LESSONS[courseId] || {};
  return Object.keys(all).length;
}
