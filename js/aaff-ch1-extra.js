/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 1 — remaining sections
   ============================================================================

   Loaded after programme-lessons.js, which declares PROGRAMME_LESSONS.
   Draft source: AM RISK's Advanced Aircraft Rescue and Fire Fighting Course
   Manual (AARFF Issue 1 – 2021), pp. 17–22. Every lesson is SME-unapproved
   and descriptive only. Unverified distances, directives and local variations
   are withheld or referred to current controlled documents. Figures 6–11 are
   operator-sourced images already held with the course; confirm authorisation
   and credits before reuse. No third-party standards material is reproduced.
   ========================================================================== */

'use strict';

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 1';
  const local = 'Current AIP entry, aerodrome manual, aerodrome emergency plan and ATO controlled procedures';
  const icao = 'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 and Attachment A (reference only; not reproduced)';

  const lessons = [
    {
      id: 'aaff-c1-s5',
      order: 5,
      title: 'Airfield markings',
      pages: 'p. 17',
      sections: '§1.5 and Figures 6–7',
      m: 20,
      photos: ['aaff-fig06-holding-position', 'aaff-fig07-ils-holding'],
      points: [
        'Aerodrome markings communicate information about runways, taxiways, holding positions and restricted or critical areas.',
        'The 2021 manual describes colour conventions and holding-position markings, but exact meanings and local variations must be confirmed from the current standard and aerodrome manual.',
        'Restricted areas, fire lanes, ILS critical areas and closed surfaces must be respected; never cross a restriction or hold line without clearance from the controlling authority.',
        'Closure markings and ILS critical-area protection procedures must be confirmed locally; do not rely on a simplified colour summary.',
        'Confirm marking descriptions, holding-position procedures and closure methods with the SME before teaching them operationally.'
      ],
      detail: 'The manual provides a colour-based introduction to aerodrome markings and holding positions. This draft does not reproduce its detailed marking rules or present a simplified colour list as a substitute for the current standard. Confirm the exact markings, hold-line meanings, ILS critical-area arrangements and closed-surface procedures against the current Annex 14 Volume I Chapter 9, AIP and aerodrome manual.',
      refs: ['ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (markings, reference only)']
    },
    {
      id: 'aaff-c1-s6',
      order: 6,
      title: 'Airport signs',
      pages: 'pp. 17–19',
      sections: '§1.6 and Figures 8–9',
      m: 20,
      photos: ['aaff-fig08-information-signs', 'aaff-fig09-airport-signs'],
      points: [
        'Aerodrome signs supplement markings by conveying instructions, directions, locations and other information.',
        'Sign families, colours and meanings differ; the manual’s summary is not reproduced as a definitive classification in this draft.',
        'Mandatory instruction signs require compliance; information and direction signs support orientation but do not grant clearance.',
        'Sign conventions and any local variations must be confirmed from the current aerodrome manual, AIP and controlled training material.',
        'Read signs together with ATC clearance, markings and the aerodrome chart; do not infer permission to enter a runway or restricted area from an information sign.'
      ],
      detail: 'The source lists several sign families and colour conventions. Some wording in the 2021 manual is awkward and sign standards may change, so this draft does not reproduce sign classifications, inscriptions or tables as authoritative. Learn the actual signs at your aerodrome from current controlled documentation and practical familiarisation.',
      refs: ['ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (signs, reference only)']
    },
    {
      id: 'aaff-c1-s7',
      order: 7,
      title: 'Grid maps',
      pages: 'p. 19',
      sections: '§1.7 and Figure 11',
      m: 15,
      photos: ['aaff-fig11-grid-map'],
      points: [
        'A shared grid map gives all responding agencies a common location reference for incidents on and around the aerodrome.',
        'The grid format, map extent and coverage must be set and confirmed by the current aerodrome emergency plan; the source’s specific coverage figure is withheld pending review.',
        'Mutual-aid agencies should hold the same map edition and understand the same grid-reference system.',
        'Maps should show features relevant to response, such as roads, water, terrain and access points, with content controlled locally.',
        'In an emergency, pass location information using the agreed grid format and confirm the crew has the current edition.'
      ],
      detail: 'The manual stresses one standardised grid map shared by all agencies and includes a specific coverage figure. That figure is withheld because it is unverified and depends on the aerodrome emergency plan. Confirm the map extent, grid format, distribution and mutual-aid arrangements from your current AEP and local authority documents.',
      refs: ['Current AEP grid map and mutual-aid arrangements']
    },
    {
      id: 'aaff-c1-s8',
      order: 8,
      title: 'Airport topography',
      pages: 'pp. 20–21',
      sections: '§1.8 and Figure 10',
      m: 15,
      photos: ['aaff-fig10-critical-access-area'],
      points: [
        'Topography includes natural and constructed features of the aerodrome and surrounding area.',
        'Ground shape, elevation and surface conditions can affect response routes, spill drainage and fire spread.',
        'The source discusses aircraft accidents and critical access areas; specific claims and figure interpretations must be confirmed against the current Annex 14, AEP and site survey.',
        'Combine the shared grid reference with local knowledge of routes, gradients, drainage and access points.',
        'Confirm topography, drainage and runway-end ground conditions from current aerodrome survey and engineering records.'
      ],
      detail: 'The manual links topography to route selection, spill drainage and fire spread and uses a critical access area illustration. This draft treats those as familiarisation topics rather than predictive rules. Confirm the actual terrain, gradients, drainage paths and runway-end conditions from current controlled aerodrome information.',
      refs: ['ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (critical rescue and firefighting access area, reference only)']
    },
    {
      id: 'aaff-c1-s9',
      order: 9,
      title: 'Roads and bridges',
      pages: 'p. 21',
      sections: '§1.9',
      m: 15,
      points: [
        'Service roads provide access to runways and remote parts of the aerodrome, but width, surface, gradient and weather can limit their use by emergency vehicles.',
        'Roads and bridges may have load limits; crews must know the limits that apply to the vehicles and equipment they operate.',
        'Perimeter fencing and gates control access and can affect response routes; authorised gate and security procedures must be known.',
        'Route suitability, load ratings and gate/access arrangements must be confirmed from current local authority, aerodrome manual and AEP documents.',
        'Do not assume a route used by a light vehicle is suitable for a loaded fire appliance, especially in adverse weather.'
      ],
      detail: 'The 2021 manual notes that some roads may be unsuitable for emergency vehicles and that personnel should know bridge and road load limits. It also describes perimeter fencing and access control. This draft avoids operational directions beyond that awareness level; confirm routes, load limits, alternate access and gate-opening procedures locally.',
      refs: ['Local authority road and bridge information; current aerodrome security/access procedures']
    },
    {
      id: 'aaff-c1-s10',
      order: 10,
      title: 'Water supply',
      pages: 'pp. 21–22',
      sections: '§1.10',
      m: 15,
      points: [
        'Water availability is critical for fire suppression; the manual identifies fixed systems and mobile supplies as the two broad categories.',
        'Fixed supplies may include hydrants and associated water infrastructure; mobile supplies include fire apparatus, tankers and tenders.',
        'Where fixed water is limited, the current AEP may rely on pre-arranged tanker dispatch; those arrangements must be documented, triggered and tested.',
        'Hydrant locations, capacities, pressures, access and underground covers must be confirmed from current aerodrome records and practical checks.',
        'Confirm the water-supply requirement and arrangements for your aerodrome category from current controlled documents and the AEP.'
      ],
      detail: 'The manual describes fixed and mobile water supplies and calls for pre-determined tanker arrangements where supplies are deficient. This draft keeps the planning message without inventing quantities, pressures or response times. Confirm hydrant availability, tanker contacts, trigger conditions and exercise evidence in the current AEP and aerodrome manual.',
      refs: ['Current AEP water-supply and tanker dispatch arrangements']
    },
    {
      id: 'aaff-c1-s11',
      order: 11,
      title: 'Aircraft arresting barriers',
      pages: 'p. 22',
      sections: '§1.11',
      m: 15,
      points: [
        'Aircraft arresting systems are designed to stop an aircraft that would otherwise overrun a runway, with occupant safety as a primary purpose.',
        'System type, location, operation and authority are aerodrome-specific; the manual refers to control-tower operation, but the local procedure must be confirmed.',
        'Responders should know whether a system is installed and where it is, while leaving operation to authorised and trained personnel under the current procedure.',
        'Do not assume an aircraft has been arrested or that a system is available; confirm with ATC and the aerodrome manual.',
        'Confirm the system description, operating authority and overrun response arrangements from the current aerodrome manual, AIP and AEP.'
      ],
      detail: 'The manual states the purpose of aircraft arresting barriers and that they are operated by control-tower personnel. Because arresting systems differ and the lesson must not create an operational rule, this draft treats that statement as source guidance only. Confirm the actual installation and authority for your aerodrome through the controlled aerodrome manual and AEP.'
    }
  ];

  const entries = {};
  lessons.forEach((lesson) => {
    const photosHtml = (lesson.photos || []).map((p) => '{{photo:' + p + '}}').join('\n');
    entries[lesson.id] = {
      id: lesson.id,
      chapter: 1,
      order: lesson.order,
      title: lesson.title,
      minutes: lesson.m,
      sme: false,
      brief: lesson.points[0],
      source: 'Course manual ' + lesson.pages,
      points: lesson.points,
      refs: [manual + ' ' + lesson.sections + ', ' + lesson.pages, local, icao].concat(lesson.refs || []),
      body: `
        <p class="caution"><strong>Draft · SME review required.</strong> This historical
        source is not operational authority. Use the current approved local procedures
        and controlled aerodrome documents; practical decisions belong to trained personnel
        and incident command.</p>
        <h3>Source discussion</h3>
        <p>${lesson.detail}</p>
        ${photosHtml}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current terminology, local arrangements and any
        possibly conflicting or outdated guidance. Restore detailed tactics, quotations or
        figures only after review and rights verification.</div>
      `
    };
  });

  Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], entries);
})();
