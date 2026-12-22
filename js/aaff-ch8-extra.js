/* AFF-01 · Chapter 8 — Extinguishing Agents
 * Source: Advanced Aircraft Rescue and Fire Fighting Course Manual,
 * AARFF Issue 1 – 2021, pp. 77–99. All entries are drafts awaiting SME review.
 * Safety-critical or inconsistent source claims are withheld pending review;
 * ICAO material is referenced by title only. No external figures are shipped.
 * Lesson IDs remain unchanged to preserve learner records.
 */
'use strict';

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8';
  const controlled = 'Current aerodrome emergency plan, approved agent procedures and manufacturer product documentation';
  const icao = 'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 and Attachment A (reference only)';
  const lessons = [
    {
      title: 'Conditions of flammability at a crash', pages: 'p. 77', sections: '§8.1',
      points: [
        'Damage to an aircraft fuel system may release fuel and vapour, with potential ignition sources at the scene.',
        'The 2021 manual discusses the risk even when no flame is visible.',
        'The response and application of any agent must follow the current incident plan and trained incident command.'
      ],
      detail: 'Discuss how reported fuel, damaged systems, ignition sources and changing conditions affect incident assessment. The historical manual contains an immediate foam-application instruction; its timing and suitability require SME review against the current procedure.'
    },
    {
      title: 'Agents and their application', pages: 'pp. 77–78', sections: '§8.2',
      points: [
        'The manual discusses foam, dry chemicals and combustible-metal fires.',
        'Agent selection and compatibility depend on the actual fire, product and approved procedure.',
        'The source names a powder in its metal-fire example whose suitability is in question; that example is withheld pending SME review.'
      ],
      detail: 'Compare the purpose and limitations of agents carried at your aerodrome using the current product labels and controlled training material. Do not select a metal-fire agent from the 2021 manual’s unverified example.'
    },
    {
      title: 'Practical critical area — references', pages: 'pp. 78–88', sections: '§§8.2–8.4', icao: true,
      points: [
        'The manual introduces a practical critical area in the context of rescue.',
        'ICAO Annex 14 Volume I, Chapter 9 and Attachment A are cited by name only.',
        'Refer to the approved aerodrome documentation and SME for operational application.'
      ],
      detail: 'This draft does not reproduce ICAO tables, requirements, examples or formulae. Ask the instructor to explain the concept using the current controlled sources.'
    },
    {
      title: 'Principal and complementary agents — references', pages: 'pp. 82–85', sections: '§8.3', icao: true,
      points: [
        'The source uses the terms principal and complementary agents.',
        'ICAO Annex 14 Volume I, Chapter 9 is cited by name only.',
        'Use the approved aerodrome inventory and product information when studying local equipment.'
      ],
      detail: 'The definitions and applicable requirements should be taught from the current controlled sources. No ICAO-derived provisions are reproduced here.'
    },
    {
      title: 'Supply, reserves and response — references', pages: 'pp. 87–90', sections: '§8.4', icao: true,
      points: [
        'The manual addresses agent supplies, vehicle readiness and response.',
        'ICAO Annex 14 Volume I, Chapter 9 is cited by name only.',
        'Requirements and readiness checks must be verified in current controlled documents.'
      ],
      detail: 'ICAO-derived text, figures and thresholds are not reproduced here. The manual’s tank-maintenance guidance also needs provenance and technical review before inclusion.'
    },
    {
      title: 'Foam principles and terminology', pages: 'p. 91', sections: '§8.5',
      points: [
        'The source distinguishes foam concentrate, foam solution and finished foam.',
        'A proportioner introduces concentrate into water; aeration is discussed as part of producing foam.',
        'The manual’s Figure 69 is cited but not included.'
      ],
      detail: 'In the source, foam concentrate is described as the product before water is introduced; solution is concentrate mixed with water before aeration. The instructor should connect the terminology to the actual installed system and current manufacturer documentation.'
    },
    {
      title: 'Fuel classes and how foam works', pages: 'pp. 91–93', sections: '§§8.5–8.6',
      points: [
        'The manual discusses fuel types and describes separation, cooling and vapour suppression.',
        'The fire-class labels and an explanatory claim in the 2021 source are disputed and withheld pending SME review.',
        'Figures 70–72 are cited but not included.'
      ],
      detail: 'Do not use the source’s unverified class labels to select an agent. The ATO’s current glossary and the specific foam product’s approved data must be reviewed before this section is taught.'
    },
    {
      title: 'Proportioning and induction', pages: 'pp. 93–94', sections: '§§8.7–8.8',
      points: [
        'Proportioning combines concentrate and water to form a solution.',
        'The manual describes an inductor and discusses matching equipment and concentrate settings.',
        'Actual operating settings and compatibility must be checked against the equipment and product instructions.'
      ],
      detail: 'Review the local foam system with the instructor. The manual has two sections numbered §8.8; Figure 73 is cited but not included. No example settings in this lesson authorise a vehicle setting.'
    },
    {
      title: 'Chemical, high-expansion and protein foams', pages: 'pp. 94–95', sections: '§§8.8–8.10',
      points: [
        'The source discusses chemical, high-expansion synthetic and protein-base foams.',
        'The terminology in the chemical-foam heading is questionable and requires SME correction.',
        'Product selection and use require current manufacturer data and approved local procedures.'
      ],
      detail: 'The historical heading may conflate distinct foam types. It is not used here to classify a product; review the controlled glossary and actual product documentation before teaching.'
    },
    {
      title: 'Aqueous film forming foam (AFFF)', pages: 'p. 95', sections: '§8.11',
      points: [
        'The 2021 manual discusses AFFF and film formation.',
        'Its historical recommendation is not an approval to select or use a particular product today.',
        'Review current product approval, compatibility and environmental controls with the SME.'
      ],
      detail: 'Formulation, water compatibility and agent compatibility are product-specific. Consult the controlled safety and technical documentation for the product in use; do not generalise the source’s historical claims.'
    },
    {
      title: 'Applying foam', pages: 'pp. 95–96', sections: '§8.12',
      points: [
        'The source discusses application method and possible disturbance of a foam blanket.',
        'Practical tactics, nozzle pattern and crew position are not established by this draft.',
        'Training must use the approved procedure and the equipment manufacturer’s guidance.'
      ],
      detail: 'Discuss the objectives of foam application with an instructor. The manual’s stream-selection instruction must be checked for the agent, equipment and scenario before use.'
    },
    {
      title: 'Dry chemicals', pages: 'p. 96', sections: '§8.13',
      points: [
        'The manual discusses dry chemicals for flame reduction and warns about reignition.',
        'The specific powder and its compatibility with other agents must be verified.',
        'The source’s application technique is not an approved drill in this lesson.'
      ],
      detail: 'Review the difference between extinguishment and continued vapour control with an instructor. Verify product use, limitations and practical technique against the current controlled procedure.'
    },
    {
      title: 'Carbon dioxide', pages: 'p. 96', sections: '§8.14',
      points: [
        'The manual describes carbon dioxide as an extinguishing gas and discusses reignition risk.',
        'Reduced oxygen and carbon dioxide exposure can endanger people.',
        'Use current site-specific safety, entry and respiratory-protection procedures.'
      ],
      detail: 'Review the product’s safety data and the site’s discharge and entry controls. This draft does not determine a safe concentration, waiting period or entry method.'
    },
    {
      title: 'Water and conventional apparatus', pages: 'pp. 96–97', sections: '§§8.15–8.16',
      points: [
        'The manual discusses limitations of water for aircraft fuel fires and potential roles in cooling and protection.',
        'The source contains tactical and equipment-specific directions that need SME review.',
        'Figure 74 is cited but not included; ICAO material remains reference only.'
      ],
      detail: 'Do not infer permission to move burning fuel or apply a particular stream from this historical text. Current incident procedures, training and equipment guidance govern the response.'
    },
    {
      title: 'ICAO foam performance — reference only', pages: 'p. 97', sections: '§8.17', icao: true,
      points: [
        'The manual references ICAO foam performance.',
        'ICAO Annex 14 Volume I, Chapter 9 is cited by name only.',
        'Confirm applicable requirements and product certification using controlled current sources.'
      ],
      detail: 'No ICAO-derived criteria, testing specifications or values are reproduced in this lesson. Product approval and local equipment settings must be checked by the responsible authority.'
    },
    {
      title: 'Other agents and compatibility', pages: 'p. 98', sections: '§§8.18–8.19',
      points: [
        'The manual discusses other materials and possible interactions between dry chemicals and foam.',
        'The suitability of the suggested materials is unverified; their use is not recommended by this draft.',
        'Compatibility must be checked for the exact products and conditions concerned.'
      ],
      detail: 'The source’s fallback-material suggestion is withheld pending SME review. A general compatibility claim cannot replace the product-specific approval and site procedure.'
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'aaff-c8-s' + (index + 1);
    entries[id] = {
      id,
      chapter: 8,
      order: index + 1,
      title: lesson.title,
      minutes: 15,
      sme: false,
      brief: lesson.points[0],
      source: 'Course manual ' + lesson.pages,
      points: lesson.points,
      refs: [manual + ' ' + lesson.sections + ', ' + lesson.pages, controlled].concat(lesson.icao ? [icao] : []),
      body: `
        <p class="caution"><strong>Draft · SME review required.</strong> This historical
        source is not operational authority. Use the current approved local procedures
        and manufacturer documentation; practical decisions belong to trained personnel
        and incident command.</p>
        <h3>Source discussion</h3>
        <p>${lesson.detail}</p>
        ${(lesson.photos || []).map((k) => '{{photo:' + k + '}}').join('')}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current terminology, product applicability,
        local procedures and any potentially conflicting or outdated guidance. Restore
        detailed tactics or quotations only after review and rights verification.</div>
      `
    };
  });
  Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], entries);
})();
