/* ============================================================================
   AM RISK AND TRAINING — Programme course lessons
   ---------------------------------------------------------------------------
   Breathing Apparatus (BA) — controlled source:
     "Breathing Apparatus Training" (Issue 1, 38 pages, 18 modules).
   OpSpec record (per ATO, not the manual): Breathing Apparatus, entry dated 31/10/2021; content not SME/ATO-approved.

   Every lesson here is an SME-pending draft. The source contains many numeric
   thresholds, formulas, test procedures, control-level rules and operational
   techniques. Those are deliberately withheld pending SME review and must be
   taken from the current approved ATO procedure, manufacturer data, AEP and
   service SOP. No diagrams from the manual are shipped (rights unconfirmed).
   ========================================================================= */

'use strict';

(function () {
  const manual = 'Breathing Apparatus Training manual (Issue 1, 38 pages)';
  const local = 'Current ATO controlled BA procedure, manufacturer instructions, aerodrome emergency plan (AEP) and service SOP';

  const lessons = [
    {
      title: 'Introduction, respiration and atmospheric gases',
      pages: 'p. 7',
      sections: 'Module 1 §§1.1–1.3',
      m: 20,
      points: [
        'The manual introduces breathing apparatus through the reasons a responder needs a supplied atmosphere: the body needs oxygen and obtains it from the air around it.',
        'It describes inhalation and exhalation as the two phases of the respiratory cycle and identifies oxygen, nitrogen and carbon dioxide as the principal gases discussed.',
        'The source gives breathing-rate and atmospheric-composition percentages; those values are withheld pending SME and current occupational-health review.',
        'Oxygen is the vital gas for life support; nitrogen is described as largely inert in respiration; carbon dioxide is a respiratory stimulant produced by the body.',
        'Physiological and atmospheric limits must come from current controlled training and health guidance, not from a historical manual.'
      ],
      photos: ['ba-scba-set'],
      detail: `<p>The manual opens with a short explanation of respiration and the composition of inhaled and exhaled air, including several numerical rates and percentages. This draft keeps only the conceptual background. The numbers are withheld because they are unverified, may not match current guidance, and must not be memorised as operational limits. Confirm all physiological and atmospheric limits with the ATO and current occupational-health documents.</p>`
    },
    {
      title: 'Purpose of breathing apparatus and circuit types',
      pages: 'p. 8',
      sections: 'Module 2 §§2.1–2.4',
      m: 20,
      photos: ['ba-scba-set'],
      videos: ['faa-intro-4'],
      points: [
        'The primary function of breathing apparatus is described as enabling a wearer to work in an atmosphere that would not otherwise support life.',
        'The manual distinguishes self-contained closed-circuit apparatus, where exhaled air is rebreathed after conditioning, from open-circuit compressed-air apparatus, where exhaled air passes to the atmosphere.',
        'Closed-circuit and open-circuit descriptions are awareness only; they do not establish that a set is suitable for a particular incident.',
        'The source gives tidal, residual and vital-capacity figures; those values are withheld pending SME review.',
        'Confirm the circuit type, rating and limitations of the actual set from manufacturer data and controlled training.'
      ],
      detail: 'The manual explains the purpose of breathing apparatus and outlines the two broad circuit families, then gives lung-volume figures. This draft keeps the conceptual distinction and withholds the numerical values. No set-selection or operational technique is taught; use the manufacturer’s data and the ATO’s current programme.'
    },
    {
      title: 'Open-circuit compressed-air apparatus: cylinders and gauges',
      pages: 'p. 9',
      sections: 'Module 3 §§3.1–3.3 and Figures 1.1–1.2',
      m: 25,
      points: [
        'The manual identifies the main components of open-circuit compressed-air breathing apparatus as the cylinder, the pressure-reduction and demand supply system, and the face mask.',
        'Cylinder capacity and pressure determine the available working time, but the source’s cylinder figures and warning-pressure values are withheld pending SME and manufacturer verification.',
        'A pressure gauge allows the wearer to monitor cylinder contents; the manual states it should remain readable by the wearer.',
        'A low-pressure warning device is an alert only; it does not replace the wearer’s responsibility to monitor the gauge and manage the work rate.',
        'Confirm gauge markings, warning devices and minimum starting pressure in the current ATO procedure; no donning or check procedure is taught here.'
      ],
      photos: ['ba-scba-set'],
      detail: `<p>The manual describes cylinders, gauges, a red warning zone and a low-pressure whistle, including a specific pressure and a stated remaining time. Those figures are withheld because they are safety-critical and unverified. The teaching point is that the gauge must be monitored and the warning treated as an alert, not as a time budget. Use the actual set’s manufacturer data and controlled procedure.</p>`
    },
    {
      title: 'Reducing valves, demand valves and face masks',
      pages: 'p. 10',
      sections: 'Module 4 §§4.1–4.3 and Figures 1.3–1.4',
      m: 20,
      points: [
        'The manual explains that cylinder air is reduced before it reaches the wearer, either through a two-stage system or a single-stage system feeding a demand valve.',
        'It gives a reduction-pressure range for the first stage; that figure is withheld pending SME and manufacturer verification.',
        'Face masks are described generally as full-vision masks with an exhalation valve and a speech diaphragm.',
        'Negative-pressure and positive-pressure operation are described conceptually; positive pressure is intended to reduce ingress of outside gases.',
        'Confirm the actual valve arrangement, mask type and performance from manufacturer data; this lesson gives no fitting, use or maintenance technique.'
      ],
      photos: ['ba-scba-set'],
      detail: `<p>The manual describes high-to-low pressure reduction, demand valves, face masks and the difference between negative- and positive-pressure operation. The numeric first-stage pressure figure is withheld. Treat the section as component awareness only; all fitting, testing and operational details belong to the controlled ATO programme and manufacturer instructions.</p>`
    },
    {
      title: 'Guides, personal lines and BA identification tallies',
      pages: 'p. 11',
      sections: 'Module 5 §§5.1–5.2 and Figures 1.5–1.6',
      m: 20,
      photos: ['ba-line-team'],
      points: [
        'The manual states that a guideline gives the first team a route out of a smoke-filled area and a route for other teams to follow.',
        'A personal line lets a wearer remain attached to the guideline while searching away from it; a short personal line may link team members.',
        'BA identification tallies are described as recording the wearer’s name, brigade, apparatus type and serial or identification number.',
        'The source also lists spaces for cylinder pressure, time in and dosimeter readings; tally dimensions and attachment details are withheld.',
        'Confirm the current tally format, recording requirements and line system in the ATO entry-control procedure; no line or tally technique is taught.'
      ],
      detail: 'The manual describes the purpose of guide and personal lines and the information carried on BA identification tallies. This draft keeps the familiarity points and withholds the exact tally dimensions and attachment details. Tally design, entries and use are controlled locally and must be confirmed before teaching.'
    },
    {
      title: 'Main guideline tallies',
      pages: 'p. 12',
      sections: 'Module 6 §6.1 and Figures 1.7–1.8',
      m: 15,
      photos: ['ba-line-team'],
      points: [
        'The manual describes two tally families: one for main guidelines and one for branch guidelines.',
        'Main guideline tallies are described as circular markers carrying letters so teams can identify a guideline.',
        'The source gives a tally diameter and fixing description; those details are withheld pending review and local confirmation.',
        'Tally designs and lettering systems vary; use the current service control-board and guideline system.',
        'No guideline laying, marker placement or search technique is taught in this draft.'
      ],
      detail: 'The manual introduces main guideline tallies and gives their size and fixing method. Those details are withheld because they are equipment-specific and unverified. Keep the concept that tallies identify lines; confirm their form and use through the ATO’s controlled BA procedure.'
    },
    {
      title: 'Branch guideline tallies and entry control boards',
      pages: 'pp. 13–14',
      sections: 'Module 7 §7.1 and Figure 1.9',
      m: 20,
      photos: ['ba-control-crew'],
      points: [
        'The manual describes branch-line tallies as markers for branches off a main guideline.',
        'It gives tally dimensions and a hole-coding system; those specifics are withheld pending SME and local confirmation.',
        'Entry control boards are described as holding BA tallies, a clock, working-duration tables and spaces for whistle time, location and remarks.',
        'Board dimensions and capacity figures from the source are withheld; the actual board layout comes from the current ATO procedure.',
        'No board operation or tally-placement technique is taught here.'
      ],
      detail: 'The manual describes branch tally identification and a standard entry control board. This draft withholds the dimensions, capacity and hole-coding details, which are equipment-specific and unverified. Confirm the board form, fields and operating method locally; Figure 1.9 is cited but not shipped.'
    },
    {
      title: 'BA main control board and cylinder care',
      pages: 'p. 15',
      sections: 'Module 8 §§8.1–8.2 and Figure 2.0',
      m: 20,
      photos: ['ba-scba-set'],
      points: [
        'The manual introduces a BA main control board for recording information used by a BA Main Control Officer.',
        'It warns that oils and grease must not contact cylinders or their parts and that outlet threads should be protected from dirt and dust.',
        'The source says cylinders should be checked periodically for pressure testing; the interval and test standard are withheld pending SME review.',
        'Care, inspection and pressure testing must follow the current manufacturer requirements and the ATO’s equipment records.',
        'No maintenance or testing procedure is taught in this draft.'
      ],
      detail: 'The manual covers a main control board and general cylinder care, including oil/grease avoidance and periodic pressure testing. This draft keeps those awareness points and withholds the unverified interval and any test method. Use the manufacturer and ATO maintenance system for all equipment checks; Figure 2.0 is cited but not shipped.'
    },
    {
      title: 'Working duration concepts',
      pages: 'p. 16',
      sections: 'Module 9 §§9.1 and working-duration tables',
      m: 25,
      photos: ['ba-scba-set'],
      points: [
        'The manual defines full duration as the period from cylinder valve opening until the air supply is exhausted.',
        'Working duration is defined as the period from valve opening until the low-pressure warning operates; safety margin is the period while the warning is operating.',
        'The source states that working duration equals full duration minus safety margin; this relationship is kept as a concept only.',
        'The manual’s formula, consumption rate, worked examples and duration tables are withheld pending SME review and must not be used as a calculation method.',
        'Actual duration depends on workload, cylinder capacity, cylinder pressure and environmental conditions; use the current approved method and manufacturer data.'
      ],
      detail: 'The manual gives a working-duration formula, a stated air-consumption rate and tables of values. All numeric values, the formula and the tables are withheld here because they are safety-critical and unverified. Teach only the concepts of full duration, working duration and safety margin; obtain calculations from the approved ATO method and manufacturer data.'
    },
    {
      title: 'Duties of officers in charge and BA wearers',
      pages: 'pp. 17–18',
      sections: 'Module 10 §§10.1–10.4',
      m: 25,
      photos: ['ba-control-crew'],
      points: [
        'At station level, the officer in charge is described as nominating BA wearers and entry control officers and ensuring equipment tests, records, defect handling and clean serviceable equipment.',
        'The manual describes eligibility after satisfactory basic training and supervised experience; confirm current ATO competency, medical and authorisation requirements before teaching.',
        'The manual lists wearer responsibilities including personal readiness, reporting in and out, working with a partner and using lines; a minimum starting pressure figure in the source is withheld.',
        'At an incident, the officer in charge decides whether BA is needed, the level of control, entry point arrangements, deployment, briefings and emergency arrangements.',
        'Roles and authority must be confirmed in the current AEP and service SOP; no operational direction is established by this draft.'
      ],
      detail: 'The manual lists station and incident responsibilities for officers in charge and BA wearers. This draft keeps the role awareness and withholds the numeric starting-pressure statement. Confirm nomination, authorization, reporting and emergency-team arrangements from current controlled procedures.'
    },
    {
      title: 'Entry control points and Stage I control',
      pages: 'p. 19',
      sections: 'Module 11 §§11.1–11.2 and Figure 2.1',
      m: 20,
      photos: ['ba-entry-team'],
      points: [
        'The manual says the number and location of entry control points depend on the size of the risk area, access points, wind direction, levels, site constraints and likely incident development.',
        'Stage I is described as the minimum level of control introduced when the decision to use BA is made.',
        'The source lists specific numerical and structural criteria for Stage I; those thresholds are withheld pending SME review.',
        'Entry control level, siting and authority are incident-command decisions under the current AEP and SOP.',
        'No entry control operation or point-siting procedure is taught here.'
      ],
      detail: 'The manual explains why entry control points matter and outlines Stage I control, but gives numeric criteria that are unverified. This draft withholds those thresholds and keeps only the factors to consider. Confirm stage levels, points and authority locally; Figure 2.1 is cited but not shipped.'
    },
    {
      title: 'Stage I entry control officer duties',
      pages: 'p. 20',
      sections: 'Module 12 §12.1',
      m: 25,
      photos: ['ba-control-crew'],
      points: [
        'The manual outlines the purpose of Stage I entry control at a BA incident; the sequence of board setup and tally handling is withheld.',
        'It indicates that wearer identity, air-supply information and time information are recorded; the exact fields are withheld pending SME review.',
        'The source includes a whistle-time calculation and emergency-team triggers; numeric thresholds and calculation details are withheld.',
        'It also notes line identification, hazard liaison and tally accountability; those actions are not taught as procedure here.',
        'Confirm every entry-control step, field and emergency trigger in the current ATO procedure; no board operation is taught in this draft.'
      ],
      detail: 'The manual gives a detailed Stage I entry-control duty list and also places Stage II material within this module; confirm stage allocation in the controlled procedure. This draft preserves the scope of the role but withholds the whistle-time calculation, numeric thresholds, operational triggers and board-operation steps. Entry control is a controlled function and must be taught from the current procedure and practical training.'
    },
    {
      title: 'Stage II entry control officer duties',
      pages: 'p. 21',
      sections: 'Module 13 §13.1',
      m: 25,
      photos: ['ba-entry-team'],
      points: [
        'Stage II is described in the manual as adding supervision where operations are larger, protracted, use branch guidelines or use BA line communications.',
        'The source gives numeric thresholds for Stage II and staffing; those figures are withheld pending SME review.',
        'Listed responsibilities concern coordination, relief planning, emergency-team availability, inter-point liaison and line communications; the detailed actions are withheld pending SME review.',
        'Rank, tabard and additional staffing details from the source are withheld; local roles and authority must be confirmed.',
        'No Stage II procedure, calculation or staffing rule is established by this draft.'
      ],
      detail: 'The manual lists the broader responsibilities of a Stage II entry control officer. This draft keeps the role awareness and withholds all numeric thresholds and staffing rules. Confirm the current Stage II criteria, staffing, communications and relief arrangements in the AEP and ATO procedure.'
    },
    {
      title: 'BA main control procedure',
      pages: 'p. 22',
      sections: 'Module 14 §§14.1–14.2',
      m: 20,
      photos: ['ba-control-crew'],
      points: [
        'The manual describes BA Main Control as a coordination function where multiple Stage II entry points or large numbers of wearers are involved.',
        'The officer in charge appoints a main control officer; the source’s minimum-rank and tabard details are withheld.',
        'The role is described as coordinating BA availability, control-point locations, relief planning and emergency-team availability; the detailed actions are withheld.',
        'The source also refers to cylinder-supply records and local forms; exact forms and procedures are local and must be confirmed.',
        'No main-control operating procedure is taught in this draft.'
      ],
      detail: 'The manual describes the BA Main Control role and a duty list. This draft keeps the coordination concept and withholds the unverified rank, staffing and procedural specifics. Confirm the current main-control trigger, appointments, records and communications in the AEP and SOP.'
    },
    {
      title: 'Atmospheres requiring BA and apparatus checks',
      pages: 'p. 23',
      sections: 'Module 15 §§15.1–15.3',
      m: 25,
      points: [
        'The manual lists situations where BA is considered necessary: oxygen-deficient atmospheres, poisonous gases, chemicals affecting the airways, radioactive radiation and instruction by the officer in charge.',
        'The numerical oxygen threshold in the source is withheld pending SME and current atmospheric-monitoring guidance review.',
        'The source describes high- and low-pressure checks, including a leak-rate figure, a starting-pressure figure and a warning-pressure figure; all are withheld.',
        'Atmospheric monitoring, pre-use checks and acceptance criteria must come from the current ATO procedure, manufacturer data and service SOP.',
        'No pressure-test or donning procedure is taught in this draft.'
      ],
      photos: ['ba-scba-set'],
      detail: `<p>The manual combines compulsory-use atmospheres with high- and low-pressure apparatus checks. The numeric oxygen and pressure values are withheld because they are safety-critical and unverified. Keep only the hazard categories; confirm all monitoring, test and acceptance criteria through controlled documents before teaching.</p>`
    },
    {
      title: 'Cleaning, disinfecting and operational hazards',
      pages: 'pp. 24–25',
      sections: 'Module 16 §§16.1–16.3',
      m: 25,
      photos: ['ba-scba-set'],
      points: [
        'The manual describes cleaning and disinfecting the facepiece after use and warns that cleaning products and method must suit the equipment.',
        'The source gives a step-by-step cleaning sequence and disinfectant instructions; those steps are withheld pending SME and manufacturer review.',
        'It warns that falling embers can damage the air supply and that a facepiece must not be removed inside the risk area.',
        'The source discusses hot, humid and high-work-rate conditions where relief may be needed before the air supply is exhausted; its time figures are withheld.',
        'Confirm cleaning products, disinfection, inspection and relief criteria in current procedures; no cleaning technique is taught here.'
      ],
      detail: 'The manual gives detailed cleaning steps, disinfecting guidance and hazard warnings. This draft withholds the step-by-step procedure and the relief-time figures, which are equipment- and condition-specific. Use manufacturer-approved cleaning products and the ATO procedure; treat the facepiece-removal warning as a critical safety principle.'
    },
    {
      title: 'Entrapped procedures and line signals',
      pages: 'p. 26',
      sections: 'Module 17 §17.1',
      m: 20,
      points: [
        'The source covers entrapped-person air-management and distress-attraction concepts; specific actions are withheld.',
        'The source’s specific self-help actions and improvised signalling method are withheld pending SME review.',
        'The line-signal code table is withheld; it must not be learned from this draft.',
        'Distress, emergency-team and line-communication procedures belong to the current AEP, SOP and practical training.',
        'No signal code or entrapped response technique is taught here.'
      ],
      photos: ['ba-pass-device'],
      detail: `<p>The manual describes an entrapped-procedure concept and provides a line-signal table. This draft keeps only the awareness that air management and distress signalling matter; the exact actions and the code are withheld because they are unverified and locally controlled. Confirm all distress and line signals through the ATO’s current procedure.</p>`
    },
    {
      title: 'Search and rescue awareness',
      pages: 'pp. 27–37',
      sections: 'Module 18 §§18.1–18.9 and Figures 2.2–3.11',
      m: 30,
      photos: ['ba-night-team'],
      videos: ['own-acsa1003-film'],
      points: [
        'The manual stresses establishing who was in a building, checking with occupants or managers, and not overlooking visitors, contractors and delivery personnel.',
        'It describes searching methodically, working in pairs and progressing from the point of greatest danger towards safety.',
        'Detailed room-search patterns and named tactical search methods are withheld pending SME review.',
        'Tenability, survivability and prioritisation are awareness topics only; no prediction rule or search method is established by this draft.',
        'Search illustrations are cited but not shipped; confirm search procedures in the current AEP and SOP.'
      ],
      detail: 'The manual closes with fireground search-and-rescue material and many figures. This draft keeps the high-level messages — establish occupancy, search methodically, work as a team — and withholds the step-by-step search tactics and diagrams. All search methods must be learned through the ATO’s controlled practical programme and local SOP.'
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'ba-s' + (index + 1);
    entries[id] = {
      id,
      chapter: index + 1,
      order: index + 1,
      title: lesson.title,
      minutes: lesson.m,
      sme: false,
      brief: lesson.points[0],
      source: 'Course manual ' + lesson.pages,
      points: lesson.points,
      refs: [manual + ' ' + lesson.sections + ', ' + lesson.pages, local],
      body: `
        <p class="caution"><strong>Draft · SME review required.</strong> This historical
        source is not operational authority. Numerical thresholds, formulas, test steps,
        entry-control rules and search tactics are withheld. Use the current approved ATO
        procedure, manufacturer data, AEP and service SOP for any practical decision.</p>
        <h3>Source discussion</h3>
        ${(lesson.photos || []).map((k) => '{{photo:' + k + '}}').join('')}
        <p>${lesson.detail}</p>
        ${(lesson.videos || []).map((k) => '{{video:' + k + '}}').join('')}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current terminology, equipment, thresholds
        and any withheld figures or instructions. Restore detailed procedures or quotations
        only after SME review and rights verification.</div>
      `
    };
  });

  Object.assign(PROGRAMME_LESSONS['breathing-apparatus'], entries);
})();
