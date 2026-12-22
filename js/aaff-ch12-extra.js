/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 12 — Dangerous Goods
   ============================================================================

   Loaded after programme-lessons.js. Draft source: AM RISK's Advanced Aircraft
   Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), pp. 139–148.
   Every lesson is SME-unapproved and descriptive, not an incident procedure.
   Use current South African authority requirements, approved local SOPs,
   current product and aircraft information, and competent specialist advice.

   The source includes third-party dangerous-goods material; no tables, labels,
   detailed classifications or externally sourced definitions are reproduced.
   Figures 101–107 are cited only, not shipped; rights are unconfirmed.
   ========================================================================== */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c12-s1': {
    id: 'aaff-c12-s1',
    chapter: 12,
    order: 1,
    title: 'Dangerous goods and aircraft material hazards',
    minutes: 20,
    sme: false,
    brief: 'Recognise potential cargo, aircraft-system and construction-material hazards without assuming their presence or a standard response.',
    source: 'Course manual Chapter 12 introduction, p. 139',
    points: [
      'Dangerous goods may be carried as cargo on different kinds of aircraft; aircraft systems and construction materials can present additional hazards.',
      'Fuel and hydraulic fluid are examples of materials discussed in the source; their identity and hazards depend on the aircraft and product.',
      'The manual raises concerns about composite materials after an aircraft incident; exposure depends on the material and incident conditions.',
      'The presence, condition and location of hazardous materials cannot be inferred solely from aircraft type, visible damage or the absence of a declaration.',
      'The manual’s claim that dangerous-goods emergencies leave ordinary aircraft firefighting response unchanged is not accepted as a response rule.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 12 introduction, p. 139',
      'Current applicable South African authority requirements and approved aerodrome and hazardous-material incident SOPs',
      'Current aircraft-specific information, product safety data and competent hazardous-material and aircraft specialist advice'
    ],
    body: `
      <p class="caution"><strong>DRAFT NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson describes possible hazards, not a response procedure.</p>
      
      {{photo:art13-dg-dg-class-1-1-001}}
<h3>Different sources of hazard</h3>
      <p>The Chapter 12 introduction <em>(p. 139)</em> considers cargo on passenger and freight aircraft alongside fuel, hydraulic fluid and aircraft construction materials. These are different sources of potential exposure; their identity, quantity, condition and location need incident-specific information. Dangerous goods may also be undeclared, so documentation or aircraft type alone does not establish their absence.</p>
      <p>The source raises concern about damaged composite materials. The material involved and the effects of damage, heat or fire require aircraft-specific and specialist assessment; do not assume that every composite releases the same substance or that a crash necessarily produces a particular exposure.</p>
      <h3>Response is not predetermined</h3>
      <p>The manual states that dangerous-goods incidents do not change ordinary aircraft firefighting response. That assertion is <strong>unresolved and not approved instruction</strong>. Hazardous materials may change the incident assessment and available options. Apply current South African authority requirements and approved local procedures with competent specialists, using current product and aircraft information.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Review the composite exposure and unchanged-response claims against current aircraft, product and hazardous-material guidance; validate local specialist and command arrangements.</div>
    `
  },

  'aaff-c12-s2': {
    id: 'aaff-c12-s2',
    chapter: 12,
    order: 2,
    title: 'Regulation and classification: limits of the source',
    minutes: 20,
    sme: false,
    brief: 'Understand why current authority requirements and verified classification matter, without reproducing third-party classification material.',
    source: 'Course manual §§12.1–12.2, pp. 139–141 · Figures 101–102 (cited, not shipped)',
    points: [
      'The manual discusses rules, shipping documents and classification for dangerous goods carried by air.',
      'Its references to international organisations and its claims about permitted or prohibited shipments do not establish current South African requirements.',
      'Classification and documentation are related to the identified goods and their transport conditions; a general source summary is not a classification decision.',
      'Declarations and shipping records can provide information but are not guarantees that all hazardous goods have been declared correctly.',
      'Figures 101–102 show examples of shipping documents; they are cited only and are not included.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 12 §§12.1–12.2, pp. 139–141; Figures 101–102, p. 140',
      'Current applicable South African civil aviation authority requirements and approved aerodrome dangerous-goods SOPs',
      'Current applicable dangerous-goods transport publications and competent regulatory and hazardous-material specialist advice'
    ],
    body: `
      <p class="caution"><strong>DRAFT NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This is not regulatory, classification or shipping advice.</p>
      
      {{photo:picture}}
<h3>Regulatory context</h3>
      <p>Section 12.1 <em>(pp. 139–140)</em> discusses air transport controls, shipper documents and possible undeclared shipments. Section 12.2 <em>(pp. 140–141)</em> introduces classification and attributes its discussion to international bodies, including the <em>Guide for Aircraft Rescue and Fire Fighting Operations</em>. The manual's statements about particular permitted or prohibited goods, enforcement and document appearance must not be treated as current or complete South African requirements.</p>
      <p>Use the applicable current South African authority requirements and controlled transport references with competent advice. Classification depends on the actual goods and applicable rules. This lesson does not reproduce the manual's third-party classification list, definitions or label designs, and provides no transport permission or restriction.</p>
      <h3>Documents have limits</h3>
      <p>Figures 101–102 <em>(p. 140)</em> illustrate declaration and shipping papers and are cited, not shipped. Neither a document's appearance nor its absence proves what is on board. The carrier and other authoritative sources may hold information that needs verification.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Verify current South African regulatory applicability, terminology and source attribution with a dangerous-goods specialist; resolve document-figure rights and do not teach the manual's shipping claims as current law.</div>
    `
  },

  'aaff-c12-s3': {
    id: 'aaff-c12-s3',
    chapter: 12,
    order: 3,
    title: 'Cargo arrangements and undeclared goods',
    minutes: 20,
    sme: false,
    brief: 'Explore cargo containers, possible onboard locations and undeclared shipments without assuming a layout or container capability.',
    source: 'Course manual §12.3, pp. 141–142 · Figures 103–104 (cited, not shipped)',
    points: [
      'The manual discusses aircraft containers and pallets as means of carrying cargo and mentions specialised containers.',
      'Some equipment may have a fire-suppression feature, but its presence, contents and operation cannot be assumed.',
      'Cargo locations and access arrangements vary by aircraft, operator and load; proximity to goods is an incident-specific concern.',
      'The source considers undeclared or improperly presented goods in mail, passenger baggage and ordinary cargo.',
      'A manifest or apparent package condition is not conclusive proof of the nature, location or absence of hazardous contents.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 12 §12.3, pp. 141–142; Figures 103–104, p. 142',
      'Current applicable South African authority requirements and approved aircraft cargo and hazardous-material incident SOPs',
      'Current operator load information, aircraft and container manufacturer guidance and competent dangerous-goods specialist advice'
    ],
    body: `
      <p class="caution"><strong>DRAFT NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No cargo location, access route or suppression system is assumed.</p>
      
      {{photo:handling-labels}}
<h3>Cargo equipment and location</h3>
      <p>Section 12.3 <em>(pp. 141–142)</em> describes containers, pallets and specialised equipment on aircraft. It illustrates a container with an extinguishing-agent connection and another with a suppression capability. These examples do not establish that a particular container or aircraft has such a system, that it works, or which product it contains. Figures 103–104 are cited, not shipped.</p>
      <p>The source discusses cargo placement, restraint and access, including proximity between potential rescue routes and freight. Its specific loading and location statements are not universal rules. Obtain current aircraft, operator and load information and follow the approved incident arrangements.</p>
      <h3>Undeclared or improperly presented goods</h3>
      <p>The manual raises the possibility of dangerous goods in mail, passenger baggage or cargo that are not correctly declared or presented. Neither an apparent cargo category nor an incomplete record establishes safety. Product identity and location may remain uncertain after impact or damage.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Verify local carrier notification and load-information arrangements, aircraft layouts and container capabilities with operator and hazardous-material specialists; check figure rights and remove any fixed-location interpretation.</div>
    `
  },

  'aaff-c12-s4': {
    id: 'aaff-c12-s4',
    chapter: 12,
    order: 4,
    title: 'Product identification and information sources',
    minutes: 25,
    sme: false,
    brief: 'Recognise potential information sources and the uncertainty introduced by damaged, missing or conflicting evidence.',
    source: 'Course manual §§12.4–12.5, pp. 143–144 · Figures 105–106 (cited, not shipped)',
    points: [
      'The manual identifies package markings, labels, identification numbers, container type, safety data and shipping records as possible information sources.',
      'Shipper, receiver, carrier and flight crew may have information, subject to availability and verification.',
      'Shipping information may identify goods, quantity and location, but a document may be incomplete, inaccessible, damaged or inconsistent.',
      'Damage or dispersed cargo can make identification difficult; a marking or container shape alone may not identify contents or severity.',
      'Sampling and analysis are specialist activities governed by current procedures, not instructions supplied here.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 12 §§12.4–12.5, pp. 143–144; Figures 105–106, pp. 143–144',
      'Current applicable South African authority requirements and approved product-identification and hazardous-material incident SOPs',
      'Current carrier load and notification information, product safety data and competent hazardous-material specialist advice'
    ],
    body: `
      <p class="caution"><strong>DRAFT NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No identification, sampling or package-handling procedure is provided.</p>
      
      {{photo:class-1-hazard-labels}}
<h3>Building an evidence picture</h3>
      <p>Sections 12.4–12.5 <em>(pp. 143–144)</em> discuss package information, identification numbers, container types, safety data sheets, shipping papers, the shipper, receiver and carrier, as well as specialist analysis. Records may identify a product, quantity and location, but damage, inaccessible paperwork, undeclared cargo or conflicting evidence can make identification uncertain. The source's claimed document locations are not universal.</p>
      <p>A transport marking can convey conditions or restrictions, but it does not by itself establish the exact contents, incident severity or response. Neither missing marks nor a familiar-looking package establishes that a hazard is absent. Confirm information through authorised sources and competent specialists under the approved SOP.</p>
      <h3>Third-party material</h3>
      <p>Figures 105–106 are cited, not shipped. Their label images and detailed classification material are not reproduced; consult current authorised references for interpretation.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Validate local information-sharing, documentation, identification and specialist-analysis arrangements against current South African authority requirements; check third-party attribution and figure rights.</div>
    `
  },

  'aaff-c12-s5': {
    id: 'aaff-c12-s5',
    chapter: 12,
    order: 5,
    title: 'Protection, operations and risk assessment',
    minutes: 25,
    sme: false,
    brief: 'Consider protective equipment, scene management and risk decisions as incident-specific matters requiring approved procedures and specialists.',
    source: 'Course manual §§12.6–12.7, pp. 144–146 · Figure 107 (cited, not shipped)',
    points: [
      'The source discusses several kinds of firefighting and chemical protective clothing; equipment performance depends on the specific equipment and exposure.',
      'No single clothing type or equipment ensemble is suitable for every substance, task or incident.',
      'The manual discusses scene control, access, evacuation, rescue and risk assessment; their application is not a fixed rule here.',
      'Unknown substances, exposure pathways, quantities and changing conditions can complicate decisions and require specialist assessment.',
      'The source’s broad quantity comparison and risk adage are not operational thresholds or a basis for assuming a casualty’s status.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 12 §§12.6–12.7, pp. 144–146; Figure 107, p. 146',
      'Current applicable South African authority requirements and approved hazardous-material, protective equipment and incident command SOPs',
      'Current product safety data, protective-equipment manufacturer information and competent hazardous-material, medical and incident command advice'
    ],
    body: `
      <p class="caution"><strong>DRAFT NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson does not select PPE, prescribe isolation or set a rescue rule.</p>
      
      {{photo:art13-dg-dg-class-7-radio-active-iii-001}}
<h3>Protection and uncertainty</h3>
      <p>Section 12.6 <em>(pp. 144–145)</em> lists structural, proximity, chemical and liquid-splash clothing, while describing the need to match protection to the incident and available resources. The list does not establish equivalent levels or protection against a particular product. Equipment selection depends on the actual substance, exposure, task and current manufacturer information as evaluated under approved procedures.</p>
      <h3>Operations and risk decisions</h3>
      <p>Section 12.7 <em>(pp. 145–146)</em> discusses scene control, access, evacuation, rescue, exposure and the role of incident command. These are matters for the current approved local SOP and competent specialists, not a universal sequence, boundary or assumption that a particular action is safe. Figure 107 is cited, not shipped.</p>
      <p>The manual compares quantities across transport settings and uses a risk adage. Neither is an incident threshold: even a small quantity may present serious hazards, while actual consequences depend on the substance and exposure. Do not infer a person's condition or rescue need from the scene or the source's wording.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Review PPE capability and limitations, scene management, medical and hazardous-material coordination, and the manual's risk language against current controlled procedures; resolve Figure 107 rights.</div>
    `
  },

  'aaff-c12-s6': {
    id: 'aaff-c12-s6',
    chapter: 12,
    order: 6,
    title: 'Military aircraft: specialist coordination and hazards',
    minutes: 20,
    sme: false,
    brief: 'Recognise that military aircraft may carry type-specific systems and hazards, and that specialist arrangements vary.',
    source: 'Course manual §12.8, pp. 146–147',
    points: [
      'The manual discusses coordination with military resources and lists firefighting, explosive-ordnance, environmental, medical and investigation expertise.',
      'The availability and composition of assistance cannot be assumed; use current local notification and mutual-aid arrangements.',
      'Witness information such as time, direction, weather and observations may assist an investigation when recorded through approved arrangements.',
      'The source discusses possible special fuels, emergency power systems and armaments; their presence and configuration vary by aircraft.',
      'Military and civilian aircraft can both present serious hazards; neither a military label nor visual appearance establishes the actual systems or risk.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 12 §12.8, pp. 146–147',
      'Current applicable South African authority requirements and approved military aircraft incident and mutual-aid SOPs',
      'Current aircraft-type and operator information and competent military, explosive-ordnance, hazardous-material and investigation specialists'
    ],
    body: `
      <p class="caution"><strong>DRAFT NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This is not a military-aircraft approach or ordnance procedure.</p>
      <h3>Coordination and information</h3>
      <p>Section 12.8 <em>(pp. 146–147)</em> describes potential military assistance, including fire, explosive-ordnance, environmental, medical, investigation, security, communications, legal and equipment resources. It also identifies witness observations of time, flight direction, weather, possible parachutes and possible airborne events as potentially relevant to an investigation. Actual notifications, resources and evidence arrangements depend on the current local plan and responsible authorities.</p>
      <h3>Aircraft-specific hazards</h3>
      <p>The source discusses specialised fuels, a possible emergency power system using hydrazine, and armaments exposed to fire. Not every military aircraft has these systems or materials; their absence cannot be assumed either. Do not infer the configuration, operational status or safe response from the aircraft's category. Use current aircraft and operator information and competent military and hazardous-material specialists.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Validate South African military notification, specialist availability and evidence coordination; verify fuel, power-unit and armament descriptions for relevant aircraft types.</div>
    `
  },

  'aaff-c12-s7': {
    id: 'aaff-c12-s7',
    chapter: 12,
    order: 7,
    title: 'Casualty management and uncertainty',
    minutes: 20,
    sme: false,
    brief: 'Understand the potential scale and variability of medical needs without inferring survival or prescribing triage and transport.',
    source: 'Course manual §12.9, pp. 147–148',
    points: [
      'An aircraft incident may involve people with different or evolving medical needs, including occupants, other affected people and responders.',
      'The source discusses triage, treatment and transport, but its scheme and sequencing are not adopted in this lesson.',
      'The manual’s claim that a high-impact crash is unlikely to require emergency medical services is unsafe and must not guide decisions.',
      'Impact labels, visible damage and apparent movement do not establish a person’s condition, survival or need for assessment.',
      'Medical assessment, protective measures, patient movement and transport are governed by current authorised medical guidance and approved plans.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 12 §12.9, pp. 147–148',
      'Current applicable South African health and aviation authority requirements, approved aerodrome emergency plan and medical incident SOPs',
      'Current authorised emergency medical and mass-casualty guidance and competent medical and incident command specialists'
    ],
    body: `
      <p class="caution"><strong>DRAFT NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson does not prescribe triage, treatment, patient movement or transport.</p>
      <h3>Do not predict casualties from impact</h3>
      <p>Section 12.9 <em>(pp. 147–148)</em> discusses the organisation of medical care after aircraft accidents. Its claim that a high-impact crash is unlikely to need emergency medical services is <strong>unsafe and not approved instruction</strong>. Neither impact category nor observed damage establishes survival, injury, the number of people affected or medical resource needs. The situation and information may change.</p>
      <h3>Medical coordination</h3>
      <p>The manual addresses assessment, triage, treatment, transport, responder protection and possible weather-related needs. This draft does not reproduce its colour scheme, movement order, treatment-area location or transport assumptions. These decisions require current authorised medical guidance, the approved emergency plan and competent medical and incident command oversight. Flight crew, if available and able, may contribute aircraft and occupant information; their availability or knowledge is not guaranteed.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Remove any implication that damage predicts survival; validate casualty assessment, medical resources, infection prevention and information flow with current South African health authorities and medical SMEs.</div>
    `
  },

  'aaff-c12-s8': {
    id: 'aaff-c12-s8',
    chapter: 12,
    order: 8,
    title: 'Emergency planning, welfare and logistics',
    minutes: 20,
    sme: false,
    brief: 'Explore emergency-plan resources, coordination and respectful care without fixed locations or transport and isolation rules.',
    source: 'Course manual §12.9, p. 148',
    points: [
      'Time, weather, location and resource availability can influence the incident and the support needed.',
      'The manual discusses communications, lighting, water, food, rest facilities, blankets and medical supplies as planning considerations.',
      'Medical services, responder welfare, investigation and mortuary arrangements involve different responsible organisations.',
      'People affected by an incident may need privacy and support; the source’s isolation proposal is not a rule in this lesson.',
      'Transport resources, care locations and communications arrangements depend on current authorised plans and the actual incident.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 12 §12.9, p. 148',
      'Current applicable South African aviation and health authority requirements, approved aerodrome emergency plan and mutual-aid arrangements',
      'Current medical, welfare, investigation and mortuary agency plans and competent incident-management advice'
    ],
    body: `
      <p class="caution"><strong>DRAFT NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson is not a transport, treatment-area or isolation plan.</p>
      <h3>Resources and coordination</h3>
      <p>Section 12.9 <em>(p. 148)</em> identifies time, season, location and resource availability as factors affecting casualty management. Its emergency-planning examples include communications, portable lighting, drinking water, food, rest facilities, blankets, medical supplies and mortuary services. The appropriate resources and responsibilities depend on the current approved plan, participating agencies and the incident.</p>
      <h3>People and information</h3>
      <p>The source discusses support for affected people and protection from unwanted intrusion. Respectful privacy and welfare arrangements require the responsible agencies' current guidance; the manual's isolation proposal is not adopted as a rule. It also notes that flight crew may hold useful aircraft and occupant information when able to assist. Do not assume a fixed treatment-area position, means of transport or availability of any individual or resource.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Validate current South African emergency-plan requirements, resource and agency responsibilities, privacy, welfare, medical transport and communications arrangements with the relevant specialists.</div>
    `
  }

});
