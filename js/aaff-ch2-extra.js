/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 2 — Types of Aircraft
   ============================================================================

   Loaded after programme-lessons.js. Draft source: AM RISK's Advanced
   Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021),
   Chapter 2, pp. 22–29. Every lesson is SME-unapproved and descriptive.
   Unverified performance and capacity figures are withheld pending review.
   Figures 12–20 are cited only, not shipped (rights unconfirmed). ICAO
   Annex 14 is cited by title only; no tables or classifications reproduced.
   ========================================================================== */

'use strict';

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 2';
  const local = 'Current AIP entry, aerodrome manual, ATO controlled training material and aircraft operator/manufacturer data';

  const lessons = [
    {
      title: 'Aircraft classification',
      pages: 'pp. 22–23',
      sections: 'chapter introduction',
      m: 15,
      points: [
        'Aircraft familiarisation helps ARFF personnel understand the types and construction of aircraft using an aerodrome and exercise caution around them.',
        'The manual groups aircraft broadly into commercial transport/multi-jet, commuter/regional, cargo, general aviation, business/corporate, military, rotary-wing and other types.',
        'These groups are familiarisation aids, not the regulatory aerodrome category scheme; do not confuse the two.',
        'The actual aircraft types based at or regularly visiting your aerodrome must be known from the AIP and operator information.',
        'Classification is a planning aid only; it does not establish a safe action or replace type-specific data.'
      ],
      detail: 'The manual opens Chapter 2 by explaining why ARFF personnel need aircraft familiarisation and lists broad aircraft groups. This draft treats those groups as a study checklist. It does not reproduce ICAO category tables or criteria; confirm the regulatory scheme and your aerodrome’s details from current controlled documents.'
    },
    {
      title: 'Light single-engine propeller aircraft',
      pages: 'p. 23',
      sections: '§2.1 and Figure 12',
      m: 15,
      points: [
        'The manual describes light single-engine aircraft as used for training, light reconnaissance and general aviation, with light-metal or fabric-covered structure and reciprocating engines.',
        'The source gives engine-power, weight and fuel-capacity figures; those figures are withheld pending SME review and current type data.',
        'Fabric covering, light structure and fuel type can affect fire behaviour and rescue considerations; confirm the actual aircraft construction and fuel from type/operator data.',
        'No forcible-entry or rescue technique is taught from this classification; use the ATO’s controlled procedure and practical training.',
        'Confirm the types operating at your aerodrome from the AIP and local operators.'
      ],
      detail: 'The manual gives a short description of light singles, including historical performance figures. Those figures are not reproduced because they are unverified. The useful familiarisation point is that construction, fuel and aircraft size vary within this group, so the actual type must be confirmed before applying any generic assumption.',
      refs: ['ICAO Annex 14 Volume I — Aerodromes, Table 9-1 (cited by title only)']
    },
    {
      title: 'Two- and four-engine propeller aircraft',
      pages: 'pp. 23–25',
      sections: '§§2.2–2.3 and Figures 13–15',
      m: 20,
      points: [
        'The manual describes twin-engine propeller, turboprop and four-engine propeller aircraft used for training, transport, cargo, air taxi and other roles.',
        'Pressurised or heavier structures may change forcible-entry and rescue considerations, and evacuation features vary by type.',
        'The source gives passenger-load and fuel figures, including differing ranges for different sub-types; those figures are withheld pending SME and type-data review.',
        'Do not generalise a passenger, fuel or structural figure across all propeller aircraft; confirm the specific aircraft type.',
        'Learn the actual turboprop and four-engine types operating at your aerodrome from the AIP and operators.'
      ],
      detail: 'The manual describes several propeller-aircraft categories and gives numerical passenger/fuel examples that do not map cleanly across the text. This draft withholds those numbers rather than anchor them as rules. Use the aircraft operator’s data, AIP entry and ATO practical familiarisation for the actual type.'
    },
    {
      title: 'Military jet-powered aircraft',
      pages: 'p. 26',
      sections: '§2.4 and Figure 16',
      m: 20,
      points: [
        'Military jet aircraft range from single-engine fighters to multi-engine transports and bombers, with stronger structures driven by performance demands.',
        'The manual warns that responders may encounter armaments, explosive ejection seats, liquid oxygen and other specialist hazards.',
        'These are hazard warnings, not procedures; do not infer an approach, entry or handling method from this lesson.',
        'Response to military-aircraft incidents must follow the current AEP, military liaison arrangements and type-specific controlled procedures.',
        'Confirm whether military aircraft use your aerodrome and what liaison/procedure arrangements exist.'
      ],
      detail: 'The manual names the structural and specialist hazards associated with military jets. This draft reproduces only the hazard awareness. Explosive-device, armament and oxygen hazards require specialist training and authority; no technique is invented here.',
      refs: ['Current AEP military liaison and explosive-device procedures']
    },
    {
      title: 'Multi-engine jet-powered aircraft',
      pages: 'p. 27',
      sections: '§2.5 and Figures 17–18',
      m: 20,
      photos: ['aaff-a380'],
      points: [
        'Multi-engine jets range from small business aircraft to large wide-body transports; size, passenger load and rescue needs vary widely.',
        'The manual states that weight, pressurisation and stress requirements may lead to magnesium and titanium use in structural members, skins and high-stress or hot areas.',
        'Material locations and quantities vary by aircraft type; confirm them from manufacturer and operator data.',
        'The presence of these metals does not justify a firefighting or cutting technique from this lesson; refer to the controlled procedures and specialist advice.',
        'Confirm the multi-engine types at your aerodrome and their specific hazards from current type data.'
      ],
      detail: 'The manual describes the range of multi-engine jets and where magnesium and titanium may be found. This draft keeps the familiarisation point that metal hazards can exist in high-stress and hot areas, while withholding operational conclusions. Firefighting agent choice and entry methods belong to the controlled procedures, not to a material name.'
    },
    {
      title: 'Rotary-wing aircraft',
      pages: 'pp. 28–29',
      sections: '§2.6 and Figures 19–20',
      m: 20,
      points: [
        'Helicopters range from small to large transport types and can operate from many locations, bringing vertical take-off and landing capabilities.',
        'The manual notes that in an accident helicopter structures may collapse and trap occupants and that fire risk can be significant.',
        'The source describes fuel capacity and tank-location details, including tanks near or under occupied areas; exact figures and configurations are withheld pending review.',
        'Treat helicopters as a distinct rescue problem and confirm the actual type’s structure, fuel system and access hazards from operator/type data.',
        'No extrication or rescue technique is taught from this classification lesson.'
      ],
      detail: 'The manual explains why helicopters require separate familiarisation and describes general structural and fuel hazards. This draft withholds specific capacities and configurations because they vary by type and are unverified. Use the operator’s type data and the ATO’s practical training for any rescue technique.'
    },
    {
      title: 'Other aircraft you may meet',
      pages: 'p. 29',
      sections: 'closing list',
      m: 15,
      points: [
        'The manual lists aircraft outside the main categories: vintage, lighter-than-air, tilt-rotor, ultralight, experimental/amateur, agricultural, skydiver transport, aerobatics and medical-evacuation aircraft.',
        'These aircraft may bring unusual structures, materials, fuels, oxygen systems or operating patterns.',
        'ARFF personnel should be familiar with the types in and around their own aerodrome; confirm them with the AIP and operators.',
        'Do not assume an unusual or small aircraft presents no hazard; apply the chapter’s caution and obtain type-specific information.',
        'Any local hazard detail added to station familiarisation files requires SME review before being taught as fact.'
      ],
      detail: 'The manual closes Chapter 2 with a list of other aircraft types and a call for local familiarity. This draft keeps that as a checklist for station familiarisation. It does not assign a hazard profile to a type without operator and SME confirmation.'
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'aaff-c2-s' + (index + 1);
    entries[id] = {
      id,
      chapter: 2,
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
        source is not operational authority. Use current controlled documents, operator
        and manufacturer data, and approved local procedures; practical decisions belong
        to trained personnel and incident command.</p>
        <h3>Source discussion</h3>
        <p>${lesson.detail}</p>
        ${(lesson.photos || []).map((k) => '{{photo:' + k + '}}').join('')}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current aircraft types, terminology and any
        figures against approved documents. Restore detailed tactics or quotations only
        after SME review and rights verification.</div>
      `
    };
  });

  Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], entries);
})();
