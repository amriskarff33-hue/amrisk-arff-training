/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 9 — Aircraft Incidents
   ============================================================================

   Loaded after programme-lessons.js. Draft source: AM RISK's Advanced Aircraft
   Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), pp. 100–120.
   Every lesson is SME-unapproved. This is descriptive learning, not an incident
   procedure. Use current approved incident SOPs and aircraft-type-specific
   manufacturer guidance, with competent SME and incident-command oversight.

   Manual inconsistencies and potentially unsafe claims are open SME issues,
   not instructions. Figures 76–88 are cited only, not shipped; rights have not
   been confirmed. No ICAO, NFPA or IATA material is reproduced here.
   ========================================================================== */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c9-s1': {
    id: 'aaff-c9-s1',
    chapter: 9,
    order: 1,
    title: 'Incident information, positioning and wreckage',
    minutes: 25,
    sme: false,
    brief: 'Recognise the information and scene variables that inform an aircraft incident assessment; positioning and rescue decisions remain incident-specific.',
    source: 'Course manual pp. 100–102 · Figures 76–77 (cited, not shipped)',
    points: [
      'The introduction identifies aircraft type, fuel, occupants, runway, cargo, emergency nature and estimated arrival as information for the response.',
      'Positioning considerations include wind, terrain, fuel vapour, wreckage, occupants, vehicle access and changing conditions.',
      'Available appliances, their capabilities and personnel resources affect the options available to incident command.',
      'Wreckage condition and occupant locations can affect assessment of rescue and firefighting priorities; neither should be assumed.',
      'The manual discusses exits, slides and access points, but does not establish a universally safe approach or entry.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 introduction and §§9.1–9.4, pp. 100–102; Figures 76–77, p. 102',
      'Current approved aerodrome emergency plan and incident positioning and rescue SOPs',
      'Current aircraft-type-specific emergency response information and manufacturer guidance'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson describes assessment factors, not a positioning, approach or entry procedure.</p>
      
      {{photo:art10-recovery-saa-bogged-009}}
<h3>Information for the response</h3>
      <p>The Chapter 9 introduction <em>(p. 100)</em> lists the aircraft type, fuel on board, number and location of passengers and crew, intended runway, cargo nature and location, nature of the emergency and estimated time of arrival. Information can be incomplete or change; communicate and update it through the approved incident arrangements.</p>
      <h3>Scene and resource picture</h3>
      <p>Sections 9.1–9.3 <em>(pp. 100–101)</em> consider terrain and slope, wind, vapour, fire, wreckage, people, vehicle capability, available personnel, access for other responders, visibility and the possibility of repositioning. These are competing factors, not a fixed vehicle placement or discharge plan. Wreckage may be intact, broken or inverted; its condition and the location of people require assessment rather than inference.</p>
      <h3>Occupants and access</h3>
      <p>Section 9.4 <em>(p. 102)</em> discusses occupants, aircraft exits, slides and access points. Their availability and risks depend on the aircraft and incident. Figures 76–77 illustrate terrain and wreckage hazards; they are cited, not shipped.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Validate the information flow with the tower and incident commander; review local vehicle-positioning and rescue SOPs, type-specific access arrangements and figure rights. Do not teach the manual's fixed windward positioning or foam-discharge suggestions as universal rules.</div>
    `
  },

  'aaff-c9-s2': {
    id: 'aaff-c9-s2',
    chapter: 9,
    order: 2,
    title: 'Incident types and impact descriptions',
    minutes: 20,
    sme: false,
    brief: 'Explore ground and in-flight emergencies, damage patterns and the limits of the manual’s impact and event labels.',
    source: 'Course manual pp. 103–104 · Figures 78–79 (cited, not shipped)',
    points: [
      'The manual distinguishes ground and in-flight emergencies and uses accident and incident labels.',
      'Its simplified event definitions and low- and high-impact descriptions are not authoritative classifications for reporting or response.',
      'Damage, dispersed wreckage, fuel, fire, occupants and evidence may all be relevant regardless of the label.',
      'Occupant survival, injury and search needs cannot be inferred from apparent impact or damage.',
      'Ground emergency examples include wheel, fuel, engine, APU, uncontained engine and cabin events.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §§9.5–9.8, pp. 103–104; Figures 78–79, pp. 103–104',
      'Current approved aerodrome emergency plan and incident reporting and evidence-preservation procedures',
      'Current applicable reporting authority definitions and investigation arrangements'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. Labels in the source are teaching descriptions, not approved classifications or predictions.</p>
      
      {{photo:china-airlines-crash3-2}}
<h3>Ground, in-flight and impact descriptions</h3>
      <p>Sections 9.5–9.7 <em>(pp. 103–104)</em> discuss ground and in-flight events and use low- and high-impact crash descriptions. Their simplified accident/incident definitions, suggested damage patterns and statements about likelihood of survival are not a basis for classification or for deciding who may be alive. Use current applicable authority definitions and assess each event on its evidence.</p>
      <p>Fuel, fire, dispersed debris, occupant location and investigation evidence may affect the response in different combinations. Search, rescue and evidence preservation are coordinated under current incident and investigation arrangements; neither a label nor apparent damage determines their outcome.</p>
      <h3>Ground emergencies</h3>
      <p>Section 9.8 <em>(p. 104)</em> identifies overheated wheels, wheel or tyre failure, combustible metal, fuel leaks or spills, engine or APU fire, uncontained engine failure and cabin fire. Figures 78–79 are cited, not shipped.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Check local alerting, search and evidence-preservation arrangements and current reporting definitions. Remove any interpretation that impact labels predict survival or dictate a response; confirm image rights before use.</div>
    `
  },

  'aaff-c9-s3': {
    id: 'aaff-c9-s3',
    chapter: 9,
    order: 3,
    title: 'Belly landings and helicopter crashes',
    minutes: 20,
    sme: false,
    brief: 'Consider landing-gear, fuel and rotor hazards without treating any position or approach as universally safe.',
    source: 'Course manual pp. 105–107 · Figures 80–82 (cited, not shipped)',
    points: [
      'A wheels-up landing may involve damaged fuel systems, friction, ignition sources and heat; a fire is not inevitable.',
      'Heated wheel and tyre assemblies can present pressure and fragmentation hazards; fusible plugs are not assured to function.',
      'Helicopter incidents may involve damaged structure, fuel, engines, rotating or damaged rotors and debris.',
      'The manual’s rotor approach and posture claim is unresolved, not approved instruction.',
      'Aircraft-specific information and the current approved incident SOP govern assessment and response.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §§9.9–9.10, pp. 105–107; Figures 80–82, pp. 105–107',
      'Current approved aerodrome aircraft and helicopter incident SOPs',
      'Aircraft-type-specific manufacturer emergency response guidance and rotorcraft SME review'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. There is no universally safe approach, posture, agent or entry in this lesson.</p>
      <h3>Wheels-up or belly landings</h3>
      <p>Section 9.9 <em>(pp. 105–106)</em> discusses possible fuel-system damage, friction and ignition, as well as heat and pressure hazards around wheels. A fire is possible but not inevitable. Plug function cannot be presumed. The manual's specific wheel approach and cooling claims require type-specific review and are not procedures; its conflicting fusible-plug temperatures are recorded in the wheel-and-brake lesson.</p>
      <h3>Rotorcraft</h3>
      <p>Section 9.10 <em>(pp. 106–107)</em> describes structural damage, engine and fuel hazards, rotor movement and broken-rotor debris. The manual's rotor approach and posture claim is <strong>unresolved and not approved instruction</strong>. Do not infer a safe direction, distance or movement from it. Figures 80–82 are cited, not shipped.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Review wheel and rotor hazards against current type-specific manufacturer information and local incident SOPs, including aircraft status confirmation and crew coordination. Resolve the rotor approach claim and figure rights before teaching.</div>
    `
  },

  'aaff-c9-s4': {
    id: 'aaff-c9-s4',
    chapter: 9,
    order: 4,
    title: 'No-fire and water crashes',
    minutes: 20,
    sme: false,
    brief: 'A scene without visible fire can change; water introduces fuel, buoyancy and specialist rescue uncertainties.',
    source: 'Course manual pp. 107–108 · Figure 83 (cited, not shipped)',
    points: [
      'The absence of visible fire does not rule out damaged fuel systems, ignition hazards or later fire.',
      'The manual discusses personnel control, protective equipment, fuel migration and preservation of wreckage.',
      'Its battery-disconnection claim is unresolved and is not approved instruction.',
      'Water incidents may involve floating fuel, fire, changing buoyancy and unstable aircraft wreckage.',
      'The manual’s submerged-entry claim is unresolved; no entry position or opening is established as safe.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §§9.11–9.12, pp. 107–108; Figure 83, p. 108',
      'Current approved no-fire aircraft incident, fuel spill and water rescue SOPs',
      'Aircraft-type-specific electrical isolation guidance and water rescue specialist arrangements'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. Neither absence of fire nor aircraft buoyancy establishes a safe scene or access method.</p>
      
      {{photo:art10-recovery-saa-bogged-018}}
<h3>No visible fire</h3>
      <p>Section 9.11 <em>(pp. 107–108)</em> considers fuel leakage, ignition sources, protective clothing, control of personnel and preservation of aircraft parts. The manual's battery-disconnection claim is <strong>unresolved and not approved instruction</strong>; electrical configurations and isolation hazards are type- and incident-specific. Its suggestions concerning fuel lines and foam are not procedures in this draft. Figure 83 is cited, not shipped.</p>
      <h3>Water and changing buoyancy</h3>
      <p>Section 9.12 <em>(p. 108)</em> discusses fuel on water, possible ignition and air trapped within wreckage. A change in openings or loading may affect stability or buoyancy. The manual's submerged-entry claim is <strong>unresolved and not approved instruction</strong>; this lesson does not select an entry location or prescribe an opening. Consult the approved water-rescue SOP, specialist rescue resources and aircraft-specific guidance.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Resolve the battery and submerged-entry claims with electrical, aircraft and water-rescue specialists; check fuel, scene preservation and environmental arrangements and Figure 83 rights.</div>
    `
  },

  'aaff-c9-s5': {
    id: 'aaff-c9-s5',
    chapter: 9,
    order: 5,
    title: 'Nosedive, building and hillside crash scenes',
    minutes: 20,
    sme: false,
    brief: 'Explore the additional terrain, structural, utility and environmental concerns at complex crash scenes.',
    source: 'Course manual pp. 109–111 · Figures 84–85 (cited, not shipped)',
    points: [
      'A ground impact may create a crater and conceal or disperse wreckage, fuel and people.',
      'A building impact can introduce unstable structures, utilities, scattered fuel and people in or around property.',
      'Fuel migration into drains or enclosed spaces is an environmental and fire concern.',
      'The manual’s drain-flushing claim is unresolved and is not approved instruction.',
      'Hillsides and rough terrain can complicate access, communications, water supply and locating dispersed wreckage.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §§9.13–9.15, pp. 109–111; Figures 84–85, pp. 109 and 111',
      'Current approved aircraft, structural collapse, hazardous-material and environmental response SOPs',
      'Local mutual-aid, utility isolation, terrain rescue and drainage arrangements'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No impact pattern justifies a presumption about survival, access or resource needs.</p>
      <h3>Impact and terrain</h3>
      <p>Sections 9.13 and 9.15 <em>(pp. 109–111)</em> discuss craters, fuel, wreckage and difficult terrain. Debris and people may be concealed or dispersed; ground conditions and access must be assessed. The source's flooding and foam suggestions are not approved instructions in this draft.</p>
      <h3>Buildings, utilities and drains</h3>
      <p>Section 9.14 <em>(pp. 109–110)</em> describes structural instability, fire spread, fuel, gas and electrical hazards, as well as people in and around buildings. The manual's drain-flushing claim is <strong>unresolved and not approved instruction</strong>: fuel movement, environmental consequences and drainage systems require specialist assessment under the current incident SOP. Figures 84–85 are cited, not shipped.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Review search and rescue assumptions, structural and utility coordination, terrain access, drainage and environmental response with responsible specialists; resolve the drain-flushing claim and image rights.</div>
    `
  },

  'aaff-c9-s6': {
    id: 'aaff-c9-s6',
    chapter: 9,
    order: 6,
    title: 'Wheels, brakes and fusible plugs',
    minutes: 25,
    sme: false,
    brief: 'Examine wheel and brake heat, pressure and fragmentation hazards and an explicit source conflict over fusible-plug temperatures.',
    source: 'Course manual §§9.9, 9.16–9.18, pp. 105, 111–113 · Figure 86 (cited, not shipped)',
    points: [
      'Brake heat, wheel or tyre pressure, grease and hydraulic fluid can contribute to a complex landing-gear incident.',
      'The manual discusses jetliner braking heat and fusible plugs but reports that plugs can fail.',
      'Section 9.9, §9.18 and Figure 86 give conflicting plug temperatures; none is an operational threshold.',
      'The manual’s positive-pressure ventilator suggestion for hot wheels is unresolved and not approved instruction.',
      'Approach, cooling, monitoring and any agent selection require current type-specific guidance and an approved SOP.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §9.9, p. 105; §§9.16–9.18, pp. 111–113; Figure 86, p. 113',
      'Current approved wheel, brake and tyre incident SOP',
      'Aircraft and wheel manufacturer type-specific emergency response guidance; wheel and brake SME review'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No temperature, approach direction, cooling method or plug operation can be assumed from this source.</p>
      
      {{photo:aaff-hot-wheel}}
<h3>Heat and pressure</h3>
      <p>Sections 9.16–9.18 <em>(pp. 111–113)</em> discuss brake heat, pressurised tyres, wheel fragmentation, grease, hydraulic fluid and the particular braking environment of jetliners. Some wheel designs have fusible plugs; the manual also acknowledges failures. Deflation or plug operation does not establish that a wheel is safe.</p>
      <h3>Conflicting source values — not operational thresholds</h3>
      <p class="caution">The manual gives <strong>149 °C</strong> in §9.9 <em>(p. 105)</em>, <strong>205 °C</strong> in §9.18 <em>(p. 112)</em>, and <strong>177–205 °C</strong> in Figure 86 <em>(p. 113)</em>. These conflict and are reproduced only to identify the unresolved source discrepancy, <strong>not as limits, defaults or operating instructions</strong>. Do not select, average or apply one. Consult the actual wheel and aircraft manufacturer and the approved SOP.</p>
      <p>The §9.16 positive-pressure ventilator claim is <strong>unresolved and not approved instruction</strong>. The manual also proposes particular approach and cooling methods; these are not endorsed here. Figure 86 is cited, not shipped.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Reconcile the three plug-temperature statements against the specific aircraft and wheel documentation; review failure modes, the wheel PPV claim, cooling, agent compatibility and local isolation/monitoring procedures. Resolve figure rights.</div>
    `
  },

  'aaff-c9-s7': {
    id: 'aaff-c9-s7',
    chapter: 9,
    order: 7,
    title: 'Hydraulic fluids, hot wheels and combustible metals',
    minutes: 25,
    sme: false,
    brief: 'Recognise fluid decomposition, wheel thermal stress and metal-fire hazards without prescribing agents or cooling tactics.',
    source: 'Course manual pp. 113–115',
    points: [
      'Hydraulic systems may contain different fluids; fire, heat and decomposition products require substance-specific assessment.',
      'The source notes potential respiratory and eye irritation from decomposition products and discusses respiratory protection.',
      'The manual discusses hot-wheel thermal stress and limited cooling effects of some agents; its tactics and timings are not adopted.',
      'Magnesium and titanium are discussed as examples of combustible metals with challenging fire behaviour.',
      'The manual’s metal-agent compatibility claims are unresolved and are not approved instruction.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §§9.19–9.23, pp. 113–115',
      'Current approved hazardous materials, wheel fire and combustible-metal incident SOPs',
      'Aircraft and agent manufacturer compatibility information, current safety data sheets and specialist advice'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This is not agent-selection, exposure-control or cooling instruction.</p>
      
      {{photo:aaff-wheel-hazard}}
<h3>Hydraulic systems and hot wheels</h3>
      <p>Section 9.19 <em>(pp. 113–114)</em> discusses different hydraulic fluids, possible fire and irritating decomposition products. Actual fluid identity, exposure and respiratory protection need the applicable safety data and approved SOP. Sections 9.20–9.22 <em>(p. 114)</em> discuss thermal stress from rapid cooling and the differing properties of extinguishing media. The manual's agent choices, water restrictions and application timings are not adopted here.</p>
      <h3>Combustible metals</h3>
      <p>Section 9.23 <em>(pp. 114–115)</em> describes magnesium and titanium as metals that may burn and create difficult fire conditions. The manual's claims that particular agents are suitable for these metals are <strong>unresolved and not approved instruction</strong>; do not infer product compatibility, classification or a substitute. Obtain current manufacturer and specialist guidance for the material, agent and actual incident.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Verify the aircraft's fluids, exposure controls and respiratory protection; independently resolve wheel-cooling assertions and metal-agent compatibility against current manufacturer information and the approved local SOP.</div>
    `
  },

  'aaff-c9-s8': {
    id: 'aaff-c9-s8',
    chapter: 9,
    order: 8,
    title: 'Ground cabin fires and ventilation',
    minutes: 20,
    sme: false,
    brief: 'Understand cabin materials, concealed fire and the possible consequences of changing airflow; no ventilation tactic is prescribed.',
    source: 'Course manual pp. 115–116 · Figure 87 (cited, not shipped)',
    points: [
      'Cabin contents and systems may contribute to fire and smoke, including fires concealed behind liners or other surfaces.',
      'Fire development depends on materials, air movement, oxygen, detection and other incident conditions.',
      'Opening or ventilating an aircraft can change fire behaviour and expose people to heat, smoke or other hazards.',
      'The manual’s positive-pressure ventilation claims and structural-fire analogy are unresolved, not approved instruction.',
      'Entry, respiratory protection, access and ventilation require coordinated, approved and type-specific incident decisions.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §§9.24–9.25, pp. 115–116; Figure 87, p. 116',
      'Current approved aircraft interior fire, respiratory protection and ventilation SOPs',
      'Aircraft-type-specific emergency response information and fire behaviour SME review'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No opening, entry or ventilation method is asserted to be universally safe.</p>
      <h3>Cabin fire environment</h3>
      <p>Section 9.24 <em>(p. 115)</em> discusses cabin upholstery, liners, paper, electrical insulation and fires in concealed aircraft systems. Heat, smoke and a change in air supply can create rapidly changing hazards. The manual discusses respiratory protection; the applicable protection and entry arrangements are governed by the current approved SOP and incident assessment.</p>
      <h3>Airflow is a decision, not a default</h3>
      <p>Section 9.25 <em>(pp. 115–116)</em> compares aircraft ventilation with structural ventilation and proposes positive-pressure ventilation. Those claims, including the assumed benefits of PPV, are <strong>unresolved and not approved instruction</strong>. Opening, cutting or forcing airflow may affect fire development; do not infer a ventilation method, sequence or safe condition from this lesson. Figure 87 is cited, not shipped.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Review the structural analogy and PPV claims with aircraft fire behaviour and operational SMEs; validate entry, airflow coordination, respiratory protection and Figure 87 rights against current controlled guidance.</div>
    `
  },

  'aaff-c9-s9': {
    id: 'aaff-c9-s9',
    chapter: 9,
    order: 9,
    title: 'Fuel leaks and spills',
    minutes: 20,
    sme: false,
    brief: 'Consider spill characteristics, occupancy, ignition, drainage and available resources as a changing incident picture.',
    source: 'Course manual pp. 116–117',
    points: [
      'Fuel may be leaking or spilled without having ignited; the situation can change.',
      'The manual discusses fuel supply, ignition sources, occupants, personnel protection, containment and firefighting readiness.',
      'Spill extent, terrain, weather, liquid type, occupancy and available equipment and personnel influence assessment.',
      'Drainage and environmental effects require local specialist and incident-plan coordination.',
      'No fixed vehicle position, fuel-system action or foam use is prescribed by this lesson.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §9.26, pp. 116–117',
      'Current approved aerodrome fuel-spill, environmental and aircraft incident SOPs',
      'Aircraft-type-specific fuel system information and fuel operator emergency arrangements'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No fuel-system manipulation, product use, placement or evacuation rule is supplied here.</p>
      <h3>Assessment factors</h3>
      <p>Section 9.26 <em>(pp. 116–117)</em> discusses fuel leakage and spills, potential ignition sources, occupants, nonessential personnel, protective clothing and readiness. It identifies spill extent, terrain, weather, liquid type, occupancy and resources as relevant variables. Information about drains, basements and other potential migration pathways can matter to the incident and environmental response.</p>
      <p>The manual also discusses valves, containment, foam and vehicle placement. These are not universal instructions: decisions depend on the current approved incident SOP, the substance, the actual aircraft and qualified command and specialist input.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Verify local fuel-operator coordination, spill assessment, occupant protection, drainage and environmental procedures; review aircraft-specific fuel-system and agent guidance. Do not adopt a default upwind/uphill placement or foam application.</div>
    `
  },

  'aaff-c9-s10': {
    id: 'aaff-c9-s10',
    chapter: 9,
    order: 10,
    title: 'Engine and auxiliary power unit fires',
    minutes: 20,
    sme: false,
    brief: 'Recognise engine, APU and tailpipe fire concerns and the need to verify aircraft-specific system behaviour.',
    source: 'Course manual pp. 117–118 · Figure 88 (cited, not shipped)',
    points: [
      'Engine and auxiliary power unit incidents can involve onboard fire protection systems and require communication with the flight crew.',
      'Heat, moving components, trapped liquids, cowlings and fire outside the aircraft can affect the incident assessment.',
      'The manual describes tailpipe fire and burning fuel reaching the ground; circumstances and system behaviour vary.',
      'Its aircraft system shutdown and automatic isolation claims are unresolved and not approved instruction.',
      'Do not assume an APU location, extinguishing system or crew action is the same on every aircraft.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §9.27, pp. 117–118; Figure 88, p. 118',
      'Current approved engine and APU emergency incident SOPs',
      'Aircraft-type-specific manufacturer emergency response guidance and operator/flight-crew coordination'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No shutdown, cowling opening or extinguishing method is prescribed.</p>
      
      {{video:own-pilatus-approach}}
<h3>Engine and APU context</h3>
      <p>Section 9.27 <em>(pp. 117–118)</em> discusses onboard fire protection, engine and APU fires, hot or burning liquids near cowlings, and tailpipe fire with possible burning liquid on the ground. Onboard systems, controls and APU location vary by aircraft; the figure's example should not be treated as a universal configuration. Figure 88 is cited, not shipped.</p>
      <h3>System claims require verification</h3>
      <p>The manual's claims about engine or APU shutdown and automatic electrical, hydraulic and pneumatic system isolation are <strong>unresolved and not approved instruction</strong>. Arming or operating a system must not be assumed to produce a particular shutdown or isolation outcome. Confirm aircraft-specific information and coordinate with the flight crew and incident command under the approved SOP.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Resolve shutdown and automatic isolation claims for each relevant aircraft type; review engine hazards, flight-crew coordination, onboard protection, access and figure rights with manufacturer and operational SMEs.</div>
    `
  },

  'aaff-c9-s11': {
    id: 'aaff-c9-s11',
    chapter: 9,
    order: 11,
    title: 'Aircraft interior smoke and concealed fire',
    minutes: 25,
    sme: false,
    brief: 'Trace possible sources and indications of interior fire while recognising uncertainty about detectors, access and airflow.',
    source: 'Course manual pp. 118–120',
    points: [
      'Reports of smoke, odour or overheating may indicate a problem in the cabin, systems or other aircraft areas.',
      'The manual identifies lighting, galleys, lavatories, cockpit, cargo and electrical or avionics areas as possible sources or locations.',
      'Fire can be concealed behind interior surfaces; exterior changes and thermal indications may contribute to an assessment but are not conclusive.',
      'Detection and alerting arrangements vary; the manual’s lavatory detector claim must not be generalised.',
      'Opening, entry and PPV claims are unresolved as universal tactics; airflow, smoke, heat and steam may increase risk.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §9.28, pp. 118–120',
      'Current approved aircraft smoke, interior fire, rescue and ventilation SOPs',
      'Aircraft-type-specific detection, access and emergency response information'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. Observations alone do not establish a safe entry, ventilation plan or absence of fire.</p>
      
      {{photo:china-airlines-in-hangars-8}}
<h3>Reports, indications and concealed spaces</h3>
      <p>Section 9.28 <em>(pp. 118–119)</em> discusses reports of smoke or burning odours and possible sources including lighting, food preparation areas, lavatories, cockpit, cargo, electrical and avionics equipment. Heat or fire may be concealed behind liners. Discolouration, blistering and thermal indications may help build a picture but cannot by themselves determine fire extent or a safe condition.</p>
      <p>The source describes a particular lavatory alarm arrangement. Detection and crew alerting vary with aircraft configuration; that statement is not a general rule. Follow the applicable type-specific information and incident SOP.</p>
      <h3>Access and changing conditions</h3>
      <p>Section 9.28 <em>(pp. 119–120)</em> discusses access restrictions, occupants and baggage, changing airflow, smoke, heat and steam. Its immediate-entry, structural-fire analogy and PPV claims are <strong>unresolved and not approved instruction</strong>. Entry and ventilation are coordinated incident decisions, not automatic consequences of a report or the absence of visible evacuation.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Verify aircraft-specific detector and alerting arrangements, concealed-fire assessment, crew coordination, entry and ventilation guidance. Resolve the immediate-entry and PPV claims against current controlled procedures.</div>
    `
  },

  'aaff-c9-s12': {
    id: 'aaff-c9-s12',
    chapter: 9,
    order: 12,
    title: 'In-flight emergencies and the ground response',
    minutes: 20,
    sme: false,
    brief: 'Identify reported in-flight problems and the information and coordination needed as an incident develops toward landing.',
    source: 'Course manual p. 120',
    points: [
      'In-flight reports may concern hydraulic or other system failures, engine problems, flight controls or landing gear.',
      'Other examples include loss of cabin pressure, onboard fire, bird strike, structural damage, fuel concerns and adverse weather.',
      'A warning, report or apparent lack of symptoms does not by itself establish the actual condition or severity.',
      'Air traffic control, flight crew and responders exchange information and coordinate under approved local arrangements.',
      'The ground response may change after landing as better information becomes available.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 9 §9.29, p. 120',
      'Current approved aerodrome emergency plan, alerting, standby and aircraft incident SOPs',
      'Current operator and aircraft-type-specific emergency response information'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson does not classify an emergency or prescribe standby positions or response levels.</p>
      
      {{photo:china-airlines-in-hangars-5}}
<h3>Reports and uncertainty</h3>
      <p>Section 9.29 <em>(p. 120)</em> lists hydraulic and other system problems, engine failure or fire, flight-control or landing-gear problems, cabin pressure loss, onboard fire, bird strike, structural failure, fuel concerns and weather-related hazards such as lightning, turbulence, wind shear and icing. A warning may have different causes; do not assume a fault is minor, false, confirmed or resolved without current information.</p>
      <h3>Transition to ground operations</h3>
      <p>The source discusses notification by air traffic control, standby and the possible need for a ground response following landing. The appropriate alert, resource commitment and positions are determined by the current approved local plan and incident command, with updated information from the flight crew and tower.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Validate alert and standby terminology, communications, resource decisions and the transition to ground operations with the aerodrome, operator and incident command. Confirm no source example is taught as a default response or severity classification.</div>
    `
  }

});
