/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 4 — Aircraft Engines
   ============================================================================

   Loaded after programme-lessons.js. Draft source: AM RISK's Advanced
   Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021),
   Chapter 4, pp. 40–45. Every lesson is SME-unapproved and descriptive.
   Unverified approach distances, blast velocities, residual-heat periods and
   extinguishing directions are withheld pending review. Figures 24–29 are
   cited only, not shipped (rights unconfirmed). No technique is taught.
   ========================================================================== */

'use strict';

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 4';
  const local = 'Current ATO controlled procedure, aircraft manufacturer data and aerodrome emergency plan';

  const lessons = [
    {
      title: 'Engine types and methods of propulsion',
      pages: 'pp. 40–41',
      sections: '§§4.1–4.2',
      m: 15,
      points: [
        'The manual identifies two basic engine families used to power aircraft: the reciprocating piston engine and the gas turbine/jet engine.',
        'Piston engines drive propellers; jet engines take in air, compress it, add and burn fuel, and expel exhaust to produce thrust.',
        'The manual also describes rocket engines, which do not take in air but use onboard liquids or solids for thrust.',
        'Engine family affects the hazards likely around an aircraft, but actual engine type, fuel and systems must be confirmed from type data.',
        'No operational or maintenance procedure is taught from this overview.'
      ],
      detail: 'The manual introduces the basic propulsion families and how they produce thrust. This draft keeps the conceptual overview only. Use the aircraft operator and manufacturer data to understand the specific engines fitted to aircraft at your aerodrome.'
    },
    {
      title: 'Piston and reciprocating engines',
      pages: 'pp. 40–41',
      sections: '§§4.3–4.4',
      m: 20,
      points: [
        'The manual describes the piston engine as driving a propeller through a reduction gear system, with fuel/air mixture burned in cylinders to move the pistons.',
        'It notes that reciprocating engines use oil systems and that vibration can damage connections, wiring and lines, creating a potential fire hazard.',
        'The source also describes exhaust-driven turbine assistance for some engines; this is a conceptual description, not a maintenance or operating instruction.',
        'Exact engine configuration and hazards must be confirmed from aircraft type data and ATO familiarisation material.',
        'No inspection, maintenance or operating technique is taught here.'
      ],
      detail: 'The manual gives a simplified description of reciprocating-engine operation and identifies vibration damage to connections, wiring and lines as a fire hazard. This draft treats that as hazard awareness only; maintenance and operational decisions belong to qualified personnel and controlled procedures.'
    },
    {
      title: 'Jet engines',
      pages: 'pp. 41–42',
      sections: '§4.5 and Figure 24',
      m: 20,
      points: [
        'The manual describes gas-turbine engines operating by drawing air in, compressing it, mixing it with fuel, igniting it and expelling the exhaust.',
        'It lists common gas-turbine types and describes uses of bleed air for cabin pressurisation, air conditioning and anti-icing.',
        'Engine type and bleed-air configuration vary by aircraft; confirm them from manufacturer and operator data.',
        'The description does not establish an approach route, hazard zone or firefighting technique.',
        'No engine operating or maintenance procedure is taught here.'
      ],
      detail: 'The manual explains the basic gas-turbine cycle and bleed-air uses. This draft keeps the conceptual explanation and avoids turning it into a procedure. Use current type-specific documentation for actual engine configurations and hazards.'
    },
    {
      title: 'Turbofan and turboprop engines',
      pages: 'pp. 42–43',
      sections: '§§4.6–4.7 and Figures 25–26',
      m: 25,
      points: [
        'The manual describes turbofans as gas-turbine engines with a large front fan and turboprops as turbine engines driving propellers through a reduction system.',
        'It warns about engine and propeller/exhaust hazards, including the possibility that an engine may continue running after an accident and that engines may retain heat after shutdown.',
        'The source’s specific residual-heat period and rear-approach instruction are withheld pending SME review; no safe time or approach direction is established by this draft.',
        'Approach and exclusion decisions must follow the current ATO controlled procedure, aircraft manufacturer data and incident command.',
        'No engine shutdown or approach technique is taught here.'
      ],
      detail: 'The manual describes turbofan and turboprop engines and warns about rear/exhaust hazards and residual heat after shutdown. The specific time period and approach instruction are not reproduced because they are safety-critical, unverified and type-dependent. Obtain actual approach and shutdown guidance from controlled procedures and manufacturer data.'
    },
    {
      title: 'Jet blast and intake danger areas',
      pages: 'pp. 43–45',
      sections: '§4.8 and Figures 27–28',
      m: 25,
      points: [
        'The manual warns that jet-engine noise, high-velocity exhaust, blast and intake can create serious hazards around operating aircraft.',
        'Loose objects can be drawn into engines or thrown by exhaust blast; crews should control loose equipment and avoid blast/intake areas.',
        'The source gives specific blast-velocity and separation-distance figures; these are withheld pending review and are not taught as safe limits.',
        'Actual danger areas depend on engine type, thrust and local conditions; use manufacturer data and the current ATO controlled procedure.',
        'Use hearing protection as required by service policy and assume engines may be operating when near aircraft; no specific distance or velocity value is taught here.'
      ],
      detail: 'The manual gives a vivid description of jet blast, noise, intake and foreign-object hazards, but also supplies numeric figures that are unverified and type-dependent. This draft removes those numbers and teaches only the hazard awareness. No responder should use a generic distance from a historical manual as a safe approach limit; confirm the actual blast/intake danger area from controlled sources.',
      refs: ['Aircraft manufacturer ground-handling/emergency data; ATO controlled aircraft-approach procedure']
    },
    {
      title: 'Propeller dangers',
      pages: 'p. 44',
      sections: '§4.9',
      m: 15,
      points: [
        'The manual cautions that a rotating propeller can be difficult to see and that an aircraft may move forward unexpectedly.',
        'It warns personnel to be especially careful near propellers and when approaching from the front or rear of engine/propeller areas.',
        'The source’s specific clearance distance is withheld pending SME review; no universal safe distance is established by this draft.',
        'Use the current ATO controlled procedure, aircraft manufacturer data and incident command for actual clearance decisions.',
        'No approach technique or clearance figure is taught here.'
      ],
      detail: 'The manual warns about invisible rotating propellers and unexpected aircraft movement and gives a clearance figure. Because that distance is unverified and type-dependent, this draft withholds it. Confirm actual propeller/engine danger areas from controlled procedure and manufacturer data.'
    },
    {
      title: 'Rocket engines and JATO',
      pages: 'p. 45',
      sections: '§§4.10 (Rocket Engines and Hypergolic Mixtures)',
      m: 20,
      points: [
        'The manual describes auxiliary rocket engines and jet-assisted take-off (JATO) installations on some civilian and military aircraft.',
        'It also introduces hypergolic fuels/oxidizers, which can ignite on contact without an external ignition source.',
        'The source includes an instruction about not attempting to extinguish an ignited rocket engine; that operational direction is not taught here and requires specialist confirmation.',
        'Rocket and hypergolic hazards are specialist; response must follow the current AEP, military liaison, HazMat procedure and manufacturer data.',
        'No extinguishing method, approach or handling technique is taught from this draft.'
      ],
      detail: 'The manual introduces rocket/JATO engines and hypergolic mixtures and includes a specific no-extinguishment statement. This draft withholds that operational instruction because it is specialist, unverified and could be unsafe if generalised. Treat the section as hazard recognition and refer all response decisions to current specialist procedures.',
      refs: ['Current AEP; military liaison and hazardous-material procedures']
    },
    {
      title: 'Hypergolic precautions',
      pages: 'p. 45',
      sections: '§4.11',
      m: 20,
      points: [
        'The manual states that fires involving hypergolic oxidizers and fuels require full protection and self-contained breathing apparatus.',
        'It lists frostbite, poisoning and chemical burns as health hazards and states that standard firefighting protective clothing is not sufficient against these agents.',
        'These are specialist hazardous-material hazards; the exact PPE, agent compatibility, distances and techniques must come from the current AEP and qualified HazMat procedures.',
        'No specific protective-clothing specification or extinguishing method is established by this draft.',
        'Confirm named specialist contacts and equipment arrangements in the current AEP.'
      ],
      detail: 'The manual gives a strong warning about hypergolic hazards and states that standard turnout clothing is insufficient. This draft reinforces the specialist boundary without supplying an unapproved PPE or extinguishing specification. Use the current AEP and qualified hazardous-material support for any actual incident.',
      refs: ['Current AEP hazardous-material support; ATO controlled chemical-protective procedures']
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'aaff-c4-s' + (index + 1);
    entries[id] = {
      id,
      chapter: 4,
      order: index + 1,
      title: lesson.title,
      minutes: lesson.m,
      sme: false,
      brief: lesson.points[0],
      source: 'Course manual ' + lesson.pages,
      points: lesson.points,
      refs: [manual + ' ' + lesson.sections + ', ' + lesson.pages, local].concat(lesson.refs || []),
      body: `
        <p class="caution"><strong>Draft · SME review required.</strong> This historical
        source is not operational authority. Use current manufacturer data, controlled
        procedures and approved local documents; practical decisions belong to trained
        personnel and incident command.</p>
        <h3>Source discussion</h3>
        <p>${lesson.detail}</p>
        ${(lesson.photos || []).map((k) => '{{photo:' + k + '}}').join('')}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current terminology and any safety-critical
        figures or instructions against controlled documents. Restore detailed tactics or
        quotations only after SME review and rights verification.</div>
      `
    };
  });

  Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], entries);
})();
