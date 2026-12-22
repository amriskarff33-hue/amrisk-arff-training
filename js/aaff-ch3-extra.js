/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 3
   Aircraft Construction and Structural Materials
   ============================================================================

   Loaded after programme-lessons.js. Draft source: AM RISK's Advanced
   Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021),
   Chapter 3, pp. 30–39. Every lesson is SME-unapproved and descriptive.
   The source contains PPE, temperature, exclusion-distance and decontamination
   instructions; those unverified operational details are withheld pending
   review. Figures 21–23 are cited only, not shipped (rights unconfirmed).
   ========================================================================== */

'use strict';

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 3';
  const local = 'Current AEP, ATO controlled procedure, manufacturer emergency-response data and qualified specialist advice';

  const lessons = [
    {
      title: 'Aircraft metals',
      pages: 'pp. 30–31',
      sections: '§3.1 and Figure 21',
      m: 25,
      points: [
        'The manual describes common aircraft metals — aluminium/duralumin, steel, magnesium and titanium — and where they may be used in airframes and engines.',
        'The source gives specific melt-temperature, percentage and cutting comments; these figures and instructions are withheld pending SME and manufacturer verification.',
        'Magnesium and titanium may present difficult metal-fire hazards once ignited; firefighting agent selection and techniques belong to the controlled procedure, not this lesson.',
        'Cutting steel or other metals may create sparks, which is an ignition hazard in a fuel-vapour environment; obtain the approved cutting/hot-work procedure.',
        'Metal type and location vary by aircraft; confirm them from type data and do not infer a technique from a material name.'
      ],
      detail: 'The manual introduces aircraft metals and their general fire and entry considerations. This draft withholds the source’s exact temperature, percentage and cutting specifics because they are unverified and potentially unsafe if used as rules. The awareness point is that different metals behave differently under heat and that cutting can create ignition hazards; confirm agent compatibility and methods through controlled procedures.',
      refs: ['Manufacturer aircraft data; ATO controlled cutting and hot-work procedure']
    },
    {
      title: 'Composite materials in modern aircraft',
      pages: 'pp. 32–33',
      sections: '§3.1 (composites) and Figure 22',
      m: 25,
      points: [
        'The manual states that lightweight composites and advanced aerospace materials are increasingly used in modern aircraft.',
        'It distinguishes the relatively inert condition of intact composite material from hazards that may arise when composites are damaged by heat, fire, explosion or high-energy impact.',
        'Composite hazard depends on the material, damage extent, concentration and exposure route; smoking or damaged composites may require specialist precautions.',
        'The source discusses risk-control guidance for firefighting, investigation, recovery, clean-up and disposal; use the current ATO procedure and manufacturer data.',
        'No specific composite handling or firefighting technique is taught here.'
      ],
      detail: 'The manual explains the growing use of composites and the distinction between intact and damaged material. This draft removes the source’s approximate proportion figure and avoids operational claims. Treat damaged or burning composites as a specialist hazard and confirm precautions with the ATO and manufacturer emergency-response data.'
    },
    {
      title: 'Definitions: composite, advanced composite, aerospace material',
      pages: 'pp. 33–34',
      sections: '§§3.2.1–3.2.3',
      m: 20,
      points: [
        'The manual distinguishes composite materials, advanced composites and advanced aerospace materials.',
        'Composites generally combine reinforcing fibres with a resin matrix and may be built up in layers or around a core; advanced aerospace materials are a separate specialist category.',
        'The text includes examples of materials and definitions that may have been drawn from other sources; the exact wording and examples are withheld pending provenance and SME review.',
        'These categories are not a substitute for material-specific hazard data; confirm terminology against the ATO’s controlled glossary.',
        'Any specialist material named in the source should be treated as a hazard warning only, not as a handling category.'
      ],
      detail: 'The manual gives definitions and examples for composite, advanced-composite and advanced-aerospace-material categories. Because some wording and examples may come from third-party or specialist material and remain unverified, this draft does not reproduce the definitions verbatim. Use the current controlled glossary and manufacturer data, and refer specialist hazards to qualified advice.'
    },
    {
      title: 'Major issues in composite mishap response',
      pages: 'pp. 34–35',
      sections: '§§3.3.1–3.3.9',
      m: 25,
      points: [
        'The manual lists major issues in composite-mishap response: fibre dispersal, combustion effects, exposure-limit uncertainty, contamination/decontamination, waste disposal, blood-borne pathogens, radiation and toxic exposures.',
        'It states that exposure limits are not specifically defined in the source; no numerical exposure limit is taught here.',
        'Medical, radiation and specialist-material concerns require assessment by qualified personnel and specified support in the AEP.',
        'The list is a scope statement for specialist planning, not a set of response procedures.',
        'Confirm the current AEP contacts and procedures before teaching any medical, radiation or hazardous-material action.'
      ],
      detail: 'The 2021 manual lists nine broad issue areas for composite mishap response and notes uncertainty about exposure limits. This draft retains that awareness list without reproducing detailed specialist claims or inventing thresholds. Any associated medical surveillance, radiation or bioenvironmental action must come from qualified specialists and the current AEP.'
    },
    {
      title: 'PPE guidelines for composite mishaps',
      pages: 'pp. 35–36',
      sections: '§3.4 and Figure 23',
      m: 25,
      points: [
        'The manual describes firefighters as primary responders who may face significant exposure, while secondary response groups may also be exposed over longer periods with reduced protection.',
        'It calls for protective clothing and respiratory protection for personnel in the immediate vicinity or concentrated smoke plume of a composite mishap.',
        'The source’s specific temperature-based release condition and detailed PPE table are withheld pending SME review; do not use them as withdrawal criteria.',
        'PPE selection, respiratory protection and withdrawal decisions must follow the current ATO controlled procedure and incident command.',
        'Confirm exposure-tracking and medical-surveillance arrangements in the AEP.'
      ],
      detail: 'The manual sets out composite-mishap PPE guidance and a release condition based on extinguishment, cooling and smouldering. Because the temperature figure and table are unverified and safety-critical, this draft withholds them. Treat the section as hazard awareness and obtain all PPE and withdrawal criteria from the controlled procedure and qualified health-and-safety advisers.',
      refs: ['ATO controlled PPE and respiratory-protection procedure; current AEP medical surveillance arrangements']
    },
    {
      title: 'Initial assessment of a composite mishap',
      pages: 'pp. 36–37',
      sections: '§§3.5–3.6',
      m: 25,
      points: [
        'The manual poses assessment questions: whether advanced composites/materials are involved, where they are and whether they are damaged, who can provide material information, and how weather or terrain affects the response.',
        'It describes an initial survey for fire, explosion or impact damage, airborne fibres, weather and smoke plume, debris pattern and contamination routes.',
        'The manual discusses establishing control and limiting unprotected personnel from downwind areas; any such actions must be carried out under the current AEP and incident command.',
        'These are size-up prompts for trained responders, not a freestanding entry or rescue procedure.',
        'Confirm roles, authority and evacuation/exclusion procedures with the ATO and current AEP.'
      ],
      detail: 'The manual gives composite-specific assessment questions and a survey checklist. This draft keeps the questions as awareness prompts and does not convert them into operational directions. Normal incident size-up, command and exclusion decisions remain governed by the current AEP and incident commander.'
    },
    {
      title: 'Responder actions and site control',
      pages: 'pp. 37–38',
      sections: '§3.6',
      m: 30,
      points: [
        'The manual states that normal firefighting procedures are followed initially and composite-specific precautions are applied once fire control is established.',
        'The source contains specific cooling-temperature, water-mist/foam, dry-chemical compatibility, SCBA-access, cordon, equipment-protection and airspace-separation instructions; these unverified operational details are withheld pending SME review.',
        'Any cooling method, agent compatibility, access limit or helicopter restriction must be obtained from the current controlled procedure, the AEP and ATC/manufacturer data.',
        'Sharp composite debris can damage protective equipment, hoses and boots; handle contaminated debris under the approved procedure.',
        'No temperature figure, operational method or exclusion distance is taught in this draft.'
      ],
      detail: 'This section of the manual is heavily operational and includes temperature thresholds, agent warnings, access restrictions and helicopter separation distances. All of those are withheld here because they are unverified and cannot safely be taught from a historical draft. Use current specialist procedures, AEP and ATC direction for any actual response.',
      refs: ['Current AEP; ATC/military liaison; ATO controlled firefighting and agent-compatibility procedures']
    },
    {
      title: 'Decontamination and entry control',
      pages: 'p. 38',
      sections: '§3.6 (SECP guidelines)',
      m: 25,
      points: [
        'The manual introduces a single-entry control point and decontamination concepts for composite mishaps.',
        'It describes hygiene controls, protective-clothing care, disposal of contaminated items and the removal of contaminated outer garments where practical.',
        'The source’s specific step-by-step hygiene and decontamination instructions are withheld pending SME review; follow the current service hygiene, decontamination and waste-disposal procedures.',
        'Contaminated protective clothing, equipment and debris may require specialist handling and disposal arrangements.',
        'Confirm designated decontamination areas, responsibilities and disposal routes with the operator, local authority and AEP.'
      ],
      detail: 'The manual’s decontamination section gives specific hygiene, showering, clothing-disposal and garment-removal steps. Because those are operational procedures and the section is unverified, this draft converts them into awareness points and refers them to current controlled procedures. No detailed decontamination sequence is reproduced here.'
    },
    {
      title: 'Wood and plywood in older aircraft',
      pages: 'p. 39',
      sections: '§§3.7–3.8',
      m: 15,
      points: [
        'The manual notes that some older aircraft contain wood in structural areas such as wing spars and bulkheads, and plywood in fuselages and wings of smaller aircraft.',
        'Wood and plywood are ordinary combustible materials; their fire behaviour differs from metals and composites.',
        'Thick structural wood may resist penetration while thinner plywood has different entry characteristics; actual construction varies by aircraft.',
        'Use approved forcible-entry techniques from the controlled Chapter 5 procedure and practical training; no cutting method is taught here.',
        'Confirm whether vintage or wooden aircraft use your aerodrome and their construction from operator data.'
      ],
      detail: 'The manual distinguishes structural wood from plywood and notes their ordinary combustible nature. This draft keeps the familiarisation point without prescribing a cutting or entry technique. Confirm the actual aircraft construction and use the ATO’s controlled forcible-entry procedure.'
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'aaff-c3-s' + (index + 1);
    entries[id] = {
      id,
      chapter: 3,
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
        source is not operational authority. Use current controlled documents, manufacturer
        data and approved local procedures; practical decisions belong to trained personnel
        and incident command.</p>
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
