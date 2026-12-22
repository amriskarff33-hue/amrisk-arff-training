/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 5 — Forcible Entry Tools
   ============================================================================

   Loaded after programme-lessons.js. Draft source: AM RISK's Advanced
   Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021),
   Chapter 5, pp. 46–56. Every lesson is SME-unapproved and descriptive.
   No tool technique is invented or taught. Unverified equipment capacities,
   pressures, strokes and the ambiguous air-chisel statement are withheld.
   NFPA 403 and ICAO Doc 9137 Part 1 are cited by name only, never reproduced.
   Figures 30–47 are cited only, not shipped (rights unconfirmed).
   ========================================================================== */

'use strict';

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 5';
  const local = 'Current ATO controlled procedure, ARFF vehicle equipment manifest, manufacturer operating instructions and practical instructor';
  const icao = 'ICAO Airport Services Manual, Part 1 (Rescue and Fire Fighting) — cited by title only';
  const nfpa = 'NFPA 403, Aircraft Rescue and Firefighting Services at Airports — cited by title only';

  const lessons = [
    {
      title: 'Tool categories, scene safety and stability',
      pages: 'pp. 46–47',
      sections: 'introduction and §5.1',
      m: 25,
      photos: ['work-1'],
      points: [
        'The manual groups forcible-entry tools into four broad categories: cutting, prying, pushing/pulling and striking.',
        'It warns that power tools can produce sparks near leaking aviation fuel and that the scene must be rendered safe before they are used.',
        'Battery disconnection before cutting wiring and fuel-leak control are described as part of scene safety; the exact procedure and authority belong to the controlled procedure and incident commander.',
        'The aircraft must be stabilised before entry or rescue work if movement, shifting, rolling or undercarriage collapse is a concern.',
        'No tool technique, stabilisation method or definition of “rendered safe” is established by this draft; use ATO practical training and incident command.'
      ],
      detail: 'The manual’s opening sections set the safety sequence: control fuel and ignition hazards, render the scene safe, stabilise the aircraft, then use tools under trained direction. This draft preserves that order as awareness only. Confirm who may declare the scene safe, which battery/fuel isolation steps apply, and how stabilisation is performed for the actual aircraft in the ATO’s controlled procedure.'
    },
    {
      title: 'Training and safety in the hazard zone',
      pages: 'p. 47',
      sections: '§§5.2–5.3',
      m: 15,
      photos: ['work-2'],
      points: [
        'The manual states that ARFF personnel must be trained and tested to be competent in the use of rescue equipment.',
        'It recommends practical training involving an actual aircraft where possible so personnel learn tool capabilities and limitations.',
        'All personnel in the hazard zone are described as needing protective clothing including eye, ear and hand protection; composite materials may require respiratory protection.',
        'Specific PPE and respiratory-protection requirements must come from the ATO’s current controlled procedure and risk assessment.',
        'No PPE standard or equipment specification is established by this draft.'
      ],
      detail: 'The manual links training, competence and PPE in the hazard zone. This draft treats those as requirements to verify in the ATO’s training programme and controlled PPE procedure. Practical techniques and equipment competence must be assessed by the ATO, not from a written lesson.'
    },
    {
      title: 'Conventional tools, axes and hand tools',
      pages: 'pp. 48–50',
      sections: '§§5.4–5.6 and Figures 30–34',
      m: 20,
      photos: ['dsc00554'],
      points: [
        'The manual lists conventional hand tools used in structural and aircraft rescue, including axes, saws, crowbars, rescue knives, pliers, screwdrivers, side-cutters, hammers and other hand tools.',
        'It notes that a harness cutting device may be required to free passengers or crew.',
        'The source cites NFPA 403 and the ICAO Airport Services Manual Part 1 for vehicle tool carriage; those documents are cited by title only in this draft, not reproduced.',
        'Tool complements and approvals must be confirmed from the ATO-approved vehicle equipment manifest and practical training.',
        'No cutting, prying or tool-use technique is taught here.'
      ],
      detail: 'The manual describes conventional tool categories and a hand-tool list, and refers to NFPA and ICAO documents for vehicle equipment. This draft does not reproduce external standards or approve a tool list for your vehicle; confirm your actual manifest with the ATO and use controlled practical training.',
      refs: [nfpa, icao]
    },
    {
      title: 'Portable electrical equipment',
      pages: 'pp. 50–51',
      sections: '§5.7 and Figure 35',
      m: 15,
      points: [
        'The manual describes generators for night lighting and portable electric or petrol-powered cutting and drilling equipment.',
        'It states that personnel should know how to set up and operate the equipment carried on ARFF vehicles.',
        'Portable power equipment remains subject to the fuel-vapour and scene-safety precautions; do not operate it in a suspected flammable atmosphere without the controlled procedure and authority.',
        'Operating instructions, maintenance and equipment standards must come from the manufacturer and ATO practical training.',
        'No setup or operating technique is taught here.'
      ],
      detail: 'The manual describes lighting generators and portable cutting/drilling equipment. This draft keeps the familiarisation point that crews must be trained on their own equipment and that powered tools remain subject to scene-safety controls. Use the manufacturer’s instructions and ATO practical programme.'
    },
    {
      title: 'Hydraulic tools and the Jaws of Life',
      pages: 'pp. 51–52',
      sections: '§5.8.1 and Figures 36–39',
      m: 20,
      photos: ['work-4'],
      points: [
        'The manual describes hydraulic rescue tools as versatile for spreading, lifting, pulling and cutting or tearing access in aircraft extrication.',
        'It describes the Jaws of Life and associated hydraulic power units, cutters and rams as useful equipment for airport fire departments.',
        'These are capability descriptions only; tool selection, placement, victim protection and operation require manufacturer-approved training.',
        'Equipment carried and approved for use must be confirmed from your ATO vehicle manifest and practical training.',
        'No operating technique is taught from this draft.'
      ],
      detail: 'The manual lists the capabilities of hydraulic rescue tools. This draft treats the list as familiarisation only and does not turn it into a technique. Use the manufacturer’s operating manual and ATO practical instruction for actual tool operation and extrication.'
    },
    {
      title: 'Porta Power',
      pages: 'pp. 52–53',
      sections: '§5.9 and Figure 40',
      m: 15,
      points: [
        'The manual describes a hand-operated hydraulic tool used for spreading, bracing or lifting damaged material.',
        'The source gives specific capacity and pump-stroke figures; these are withheld pending confirmation against the actual equipment and manufacturer data.',
        'The manual notes that the hand pump allows pressure to be applied in controlled increments; operation must be taught by the practical instructor.',
        'Equipment ratings, inspection and safe working limits must come from the manufacturer and ATO procedure.',
        'No capacity, stroke or operating technique is taught here.'
      ],
      detail: 'The manual describes the Porta Power and gives numeric specifications. Because equipment varies and the figures are unverified, this draft withholds them. Crews must use the actual equipment markings, manufacturer instructions and practical training.'
    },
    {
      title: 'Pneumatic air chisel',
      pages: 'p. 53',
      sections: '§5.10 and Figure 41',
      m: 15,
      points: [
        'The manual describes a pneumatic air chisel powered by compressed air, using repeated impacts and interchangeable heads for rescue tasks.',
        'The source includes an ambiguous statement suggesting it does not produce sparks but may be used where spilled combustible material is present; that statement is not adopted as approval.',
        'Do not rely on any spark-free claim or use an air chisel in a flammable atmosphere except under the current ATO controlled procedure and authorisation.',
        'Air supply, tool heads and maintenance must be verified against the actual equipment and manufacturer data.',
        'The contradictory source sentence remains an SME review item; no technique is taught here.'
      ],
      detail: 'The manual’s §5.10 contains a sentence that can be read as approving the air chisel around spilled fuel because it is said not to produce sparks. That sentence is internally inconsistent with the chapter’s scene-safety rule and is withheld from operational teaching. Until the ATO confirms the intended wording and current procedure, treat any flammable-vapour environment as requiring specialist assessment and authorisation before powered tools are used.',
      refs: ['ATO controlled procedure for tools near flammable vapour']
    },
    {
      title: 'Saws',
      pages: 'pp. 53–54',
      sections: '§5.11 and Figures 42–43',
      m: 20,
      points: [
        'The manual describes petrol-powered saws with carbide-tipped blades for metal or concrete and chain saws for cutting metal.',
        'It warns that power saws must not be used where flammable liquid vapour is present or suspected because sparks could ignite the vapour.',
        'The manual calls for protective clothing for power-tool operators; exact PPE must be confirmed in the ATO controlled PPE procedure.',
        'Saw type, blade and use must follow manufacturer data and ATO practical training.',
        'No cutting technique, blade specification or operating procedure is taught here.'
      ],
      detail: 'The manual describes power-saw capabilities and clearly warns against use where flammable liquid vapour is present or suspected. This draft preserves that prohibition as a safety-awareness point and refers PPE and operation to controlled procedures. No cutting method is taught.'
    },
    {
      title: 'Lifting and pulling tools, chains and rope',
      pages: 'pp. 54–55',
      sections: '§§5.12–5.14 and Figures 44–45',
      m: 20,
      points: [
        'The manual describes winches, chains and ropes used for pulling, lifting, stabilising, moving equipment and creating barriers at rescue scenes.',
        'These are force-transmitting tools; stability, load limits, inspection, anchorage and rigging arrangements must be confirmed from manufacturer data and ATO procedures.',
        'Chains and ropes may be used with other rescue tools, but connections and ratings must match the actual equipment.',
        'No winching, rigging or load-handling technique is taught here; practical training is required.',
        'Confirm the equipment carried on your vehicles and its approved uses.'
      ],
      detail: 'The manual lists winches, chains and rope and their general roles. This draft keeps the capabilities as familiarisation and does not provide rigging or load calculations. Use manufacturer ratings and the ATO practical syllabus for any operational use.'
    },
    {
      title: 'Air lifting bags and salvage covers',
      pages: 'p. 56',
      sections: '§§5.15–5.16 and Figures 46–47',
      m: 20,
      points: [
        'The manual describes air lifting bags for rescue and stabilisation, powered by compressed air and available in low- and high-pressure types.',
        'The source gives a working-pressure figure and describes stacking; those details are withheld pending confirmation against the actual equipment and manufacturer data.',
        'Lifting-bag capacity, placement, stacking and stability precautions must be taught by the practical instructor using approved equipment data.',
        'Salvage covers can protect personnel and passengers from sharp openings during removal; use them as taught in practical training.',
        'No pressure figure, stacking rule or lifting technique is taught here.'
      ],
      detail: 'The manual describes air lifting bags and salvage covers and gives a numeric working-pressure figure. This draft withholds the unverified figure and any stacking instruction because these are equipment- and technique-specific. Use the manufacturer’s data and ATO practical training before any operational use.'
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'aaff-c5-s' + (index + 1);
    entries[id] = {
      id,
      chapter: 5,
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
        source is not operational authority. Use current controlled procedures, equipment
        manufacturer data and approved practical training; no technique is authorised by
        this draft.</p>
        <h3>Source discussion</h3>
        <p>${lesson.detail}</p>
        ${(lesson.photos || []).map((k) => '{{photo:' + k + '}}').join('')}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current terminology, equipment and any
        safety-critical figures or instructions against controlled documents. Restore
        detailed tactics or quotations only after SME review and rights verification.</div>
      `
    };
  });

  Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], entries);
})();
