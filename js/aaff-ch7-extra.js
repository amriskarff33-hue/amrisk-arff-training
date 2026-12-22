/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 7 — Fueling Operations
   ============================================================================

   Loaded after programme-lessons.js. Draft source: AM RISK's Advanced
   Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021),
   Chapter 7, pp. 73–76. Every lesson is SME-unapproved and descriptive.

   SAFETY/PROVENANCE PASS: inconsistent spill-size thresholds (the source
   mixes feet, square metres and square feet), the 50 m open-flame distance,
   specific valve/electrical actions and defuelling instructions are withheld
   or referred to current controlled procedures. Figures 65–67 are cited only,
   not shipped (rights unconfirmed). No fuel-handling technique is taught.
   ========================================================================= */

'use strict';

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 7';
  const local = 'Current aerodrome emergency plan, fuel operator procedures, aircraft operator/manufacturer data, current safety data sheets and ATO controlled procedures';
  const nfpa = 'NFPA 407, Standard for Aircraft Fuel Servicing — cited by title only (not reproduced)';

  const lessons = [
    {
      title: 'Fuel storage and distribution facilities',
      pages: 'p. 73',
      sections: '§7.1 and Figure 65',
      m: 15,
      points: [
        'The manual states that ARFF personnel must know the airport’s fuel storage and distribution facilities.',
        'It lists fuel storage tanks or supply pipelines, fuel distribution systems or loading areas, and ramp areas where aircraft are fuelled.',
        'Crews should be able to locate these facilities on an aerodrome map and understand the function and operation of shutoff valves.',
        'Facility layout, valve locations and operating authority differ at every aerodrome; confirm them on site with the fuel operator and current AEP.',
        'Regular site familiarisation is recommended, but no valve operation or fuel-facility procedure is taught by this draft.'
      ],
      detail: 'The manual calls for working knowledge of fuel storage, distribution and ramp fuelling areas, including the ability to locate them and understand shutoff-valve function. This draft keeps that familiarisation requirement. Confirm actual tank locations, pipeline routes, valve positions, emergency contacts and operating authority from the current AEP, fuel operator procedures and aerodrome manual; Figure 65 is cited but not shipped.'
    },
    {
      title: 'Basic fuelling and bonding/grounding',
      pages: 'p. 74',
      sections: '§§7.2–7.3 and Figure 66',
      m: 20,
      points: [
        'Fuelling takes place at all hours, in adverse weather and alongside other aircraft servicing operations, which increases the potential for fire during ground servicing.',
        'The manual identifies carelessness and weak surveillance as contributing factors and calls for all responsible personnel to know the procedures, precautions and standards.',
        'Bonding is described as equalising electrostatic potential between fuelling equipment and the aircraft or loading facility to reduce static-discharge ignition risk.',
        'The source states that bonding should use properly maintained equipment on unpainted metallic surfaces and that an approved connection sequence should be followed.',
        'The connection sequence, equipment specification and responsibilities must come from the current fuel operator procedure and ATO training; no bonding procedure is taught here.'
      ],
      detail: 'The manual introduces fuelling operations and explains bonding and grounding in general terms. This draft keeps the concept and the warning about complacency, but does not reproduce or invent a connection sequence, surface-preparation method or equipment standard. Confirm the approved bonding/grounding procedure, duties and standards with the fuel operator, current AEP and controlled training documents.',
      refs: [nfpa, 'Current fuel operator bonding/grounding procedure']
    },
    {
      title: 'Fuel spills: response and size thresholds',
      pages: 'pp. 74–75',
      sections: '§§7.4–7.4.2',
      m: 20,
      points: [
        'The manual states that each spill must be treated individually, considering size, fuel type, weather, equipment, aircraft occupancy and available resources.',
        'It describes stopping fuelling, shutting off valves or electrical power and evacuating where a leak or spill is discovered, and keeping people out of liquid fuel areas.',
        'The source gives numeric small/large spill thresholds and mixes square-metre and square-foot wording; those thresholds are withheld pending SME review.',
        'Do not use a number from this draft to decide whether a spill is “small” or “large”; apply the current AEP, fuel operator procedure and incident command.',
        'No spill-control, evacuation or rescue technique is taught here beyond awareness of the source’s general warnings.'
      ],
      detail: 'The manual discusses spill response and supplies size thresholds that are internally inconsistent and unverified. This draft therefore withholds the numeric boundaries and the detailed operational directions, keeping only the general principle that any fuel release is assessed case by case under the current AEP and fuel operator procedure. Confirm reporting, isolation, evacuation and fire-protection arrangements locally.',
      refs: [nfpa, 'Current AEP fuel-spill procedure and fuel operator emergency procedure']
    },
    {
      title: 'Ignition sources and electromagnetic energy',
      pages: 'pp. 75–76',
      sections: '§§7.5–7.6 and Figure 67',
      m: 15,
      points: [
        'The manual identifies electrical equipment, batteries, photographic flash equipment and open flame as potential ignition sources around aircraft fuelling.',
        'It warns that transferring fuel is hazardous near electromagnetic energy from operating radar and that portable radios and mobile phones should not be used around aircraft during fuelling.',
        'The source’s specific open-flame separation figure is withheld pending SME review; exact separation distances and restrictions must come from current controlled documents.',
        'Modern operating rules may differ by aerodrome, fuel operator and aircraft type; confirm current restrictions with the fuel operator, AEP and national standards.',
        'No ignition-source control procedure or distance is established by this draft.'
      ],
      detail: 'The manual lists ignition sources and electromagnetic-energy concerns during fuelling and gives a numeric open-flame separation. This draft withholds the figure and does not turn the list into a complete or current rule set. Confirm prohibited equipment, separation distances, radar/radio restrictions and communication arrangements from the current fuel operator procedure, AEP and applicable standards.',
      refs: [nfpa, 'Current fuel operator communications and hot-work/ignition-source procedure']
    },
    {
      title: 'Extinguishers, defuelling and general considerations',
      pages: 'p. 76',
      sections: '§§7.7–7.9',
      m: 20,
      points: [
        'The manual states that fire extinguishers should be positioned clear of probable spill areas and that dry-powder extinguishers should be readily available.',
        'It describes defuelling and draining as higher-hazard operations and states that defuelling should not be conducted in a hangar unless it is designed for fuel-cell repair.',
        'It refers to flash-proof portable containers with appropriate funnels, continuous grounding and the placement of ground power units away from fuelling points and tank vents.',
        'These are source descriptions, not a procedure; confirm extinguisher type/placement, defuelling locations, container standards and earthing arrangements from current operator and ATO documents.',
        'No defuelling, draining or extinguisher-use technique is taught here.'
      ],
      detail: 'The manual closes with extinguisher availability, defuelling/draining precautions and general electrical-equipment placement advice. This draft keeps the awareness points while withholding operational specifics. Confirm approved extinguisher provision, hangar restrictions, container and earthing standards, and ground-power positioning with the fuel operator, current AEP, ATO procedure and applicable standards.',
      refs: [nfpa, 'Current fuel operator defuelling procedure; ATO controlled extinguisher and hangar procedure']
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'aaff-c7-s' + (index + 1);
    entries[id] = {
      id,
      chapter: 7,
      order: index + 1,
      title: lesson.title,
      minutes: lesson.m,
      sme: false,
      brief: lesson.points[0],
      source: 'Course manual ' + lesson.pages,
      points: lesson.points,
      refs: [manual + ' ' + lesson.sections + ', ' + lesson.pages, local, nfpa],
      body: `
        <p class="caution"><strong>Draft · SME review required.</strong> This historical
        source is not operational authority. Unverified spill thresholds, distances and
        fuelling instructions are withheld; use the current fuel operator procedure,
        AEP, safety data sheets and controlled training for any practical decision.</p>
        <h3>Source discussion</h3>
        <p>${lesson.detail}</p>
        ${(lesson.photos || []).map((k) => '{{photo:' + k + '}}').join('')}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current terminology, fuel operator
        procedures, safety data sheets and any withheld figures or instructions.
        Restore detailed tactics or quotations only after SME review and rights
        verification.</div>
      `
    };
  });

  Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], entries);
})();
