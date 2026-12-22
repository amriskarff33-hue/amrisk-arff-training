/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 10 — Aircraft Firefighting
   and Rescue Operations
   ============================================================================

   Loaded after programme-lessons.js. Draft source: Advanced Aircraft Rescue and
   Fire Fighting Course Manual (AARFF Issue 1 – 2021), actual pp. 121–135.
   Every lesson is SME-unapproved. This is descriptive learning, not an incident
   procedure. Use current approved SOPs, aircraft-type-specific manufacturer
   information and competent SME and incident-command oversight.

   Source timings, legal authority, safety claims and illustrated tactics are
   unresolved issues, not instructions. Figures 89–100 are cited, not shipped;
   image and text provenance and rights require review. No ICAO, NFPA or IATA
   material is knowingly reproduced; check the source and rights before use.
   ========================================================================== */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c10-s1': {
    id: 'aaff-c10-s1',
    chapter: 10,
    order: 1,
    title: 'Aircraft and structural fires: time and rescue context',
    minutes: 25,
    sme: false,
    brief: 'Explore the source’s urgency and rescue themes while treating its unverified times and priorities as unresolved claims.',
    source: 'Course manual §§10.1–10.4, pp. 121–122',
    points: [
      'The manual introduces differences between aircraft and structural fires, but §10.1 contains a heading without an explanation.',
      'Aircraft design, fuel, occupancy and the incident environment can make comparisons with structural incidents context-dependent.',
      'Section 10.2 gives regulatory, burn-through and evacuation time claims without sufficient authority or conditions in the excerpt.',
      'The source emphasises training, decision-making and occupant rescue; urgency does not validate a fixed sequence or unsafe shortcut.',
      'The source emphasises rescue and also discusses fire control supporting rescue; the relationship between them requires SME review.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §§10.1–10.4, pp. 121–122',
      'Current approved aerodrome emergency plan, response and rescue SOPs',
      'Current applicable aerodrome response requirements and aircraft-type-specific emergency response information'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson does not set a response time, survival limit, tactical priority or rescue sequence.</p>
      
      {{photo:art16-training-live-fire-night-033}}
<h3>Comparisons and urgency</h3>
      <p>Section 10.1 <em>(p. 121)</em> contains only a heading about differences between aircraft and structural fires. Section 10.3 stresses training and decision-making under time pressure. Aircraft configuration, occupants, fuel, fire development and available resources vary, so the heading does not establish a universal contrast or tactic. Section 10.4 <em>(pp. 121–122)</em> emphasises rescue and discusses protecting occupied spaces. Its suggestion that resources turn to firefighting only after rescue sits uneasily with its discussion of fire control enabling rescue. This safety-relevant inconsistency and its statement that firefighting is incidental are not adopted as fixed priorities.</p>
      <h3>Unverified times and missing authority</h3>
      <p class="caution">Section 10.2 <em>(p. 121)</em> asserts response and discharge, fuselage burn-through and evacuation times. The excerpt does not establish current legal authority, test conditions or evidence for those claims. Their figures are withheld pending review; they are <strong>not operational limits, deadlines, survival predictions or approved requirements</strong>. Actual conditions and applicable requirements must be verified independently.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Identify the legal authority, applicability and measurement conditions for the response claim; verify the burn-through and evacuation assertions and their evidence. Review the rescue/firefighting priority language and the unelaborated §10.1 against current approved SOPs and aircraft-specific information.</div>
    `
  },

  'aaff-c10-s2': {
    id: 'aaff-c10-s2',
    chapter: 10,
    order: 2,
    title: 'Response information and first-appliance aims',
    minutes: 20,
    sme: false,
    brief: 'Identify information and broad considerations in the manual’s account of an anticipated or unexpected aircraft emergency.',
    source: 'Course manual §§10.5–10.6, p. 122',
    points: [
      'The manual discusses standby for an anticipated landing and response to an unexpected accident, fire or other incident.',
      'Listed information includes aircraft type, emergency nature, fuel, occupants, runway, critical cargo and wind.',
      'Protective clothing, vehicle readiness and communications are elements of the source’s response discussion.',
      'The source links rescue conditions, fire control and escape routes, but does not establish a universally safe route or tactic.',
      'Incomplete or changing information and available resources affect incident-specific decisions.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §§10.5–10.6, p. 122',
      'Current approved aerodrome emergency plan, alerting, standby and response SOPs',
      'Aircraft-type-specific emergency response information and local communications arrangements'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson does not prescribe a response position, discharge or escape route.</p>
      <h3>Information and readiness</h3>
      <p>Section 10.5 <em>(p. 122)</em> describes responding to an anticipated landing or an unexpected event and mentions protective clothing and standby arrangements. Its information list covers aircraft type, nature of the emergency, fuel quantity, number of passengers, runway, critical cargo location and wind direction and speed. Reports can be incomplete, uncertain or change as the event develops.</p>
      <h3>First-appliance aims in the source</h3>
      <p>Section 10.6 <em>(p. 122)</em> relates rescue conditions to fire near occupied spaces and to escape routes. These are considerations, not proof that a route is safe or that one vehicle can establish it. Actual response, protection, resource use and command decisions depend on current approved SOPs, the aircraft and incident conditions.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Validate information flow, standby, protective clothing and initial response arrangements with the aerodrome and operational SMEs; check aircraft-specific and current local procedures rather than adopting the source’s assumed first-appliance role.</div>
    `
  },

  'aaff-c10-s3': {
    id: 'aaff-c10-s3',
    chapter: 10,
    order: 3,
    title: 'Size-up, communications and vehicle positioning',
    minutes: 25,
    sme: false,
    brief: 'Consider changing incident information, command and vehicle access without adopting the manual’s fixed approach rules.',
    source: 'Course manual §§10.7.1–10.7.2, pp. 123–125',
    points: [
      'The manual links size-up to reports, an incident plan, command coordination and requests for resources.',
      'Vehicle and crew capability, terrain, visibility, wreckage, people and fuel hazards affect the scene picture.',
      'Access for other responders and the ability to reposition are among the factors discussed.',
      'The manual’s fixed separation distance and directional approach suggestions lack verified authority and are not universal safety rules.',
      'Agent conservation and firefighter safety require assessment under the approved local procedure.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §§10.7.1–10.7.2, pp. 123–125',
      'Current approved incident command, aircraft incident access and vehicle positioning SOPs',
      'Local vehicle capability information and aircraft-type-specific emergency response guidance'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No approach direction, distance, vehicle placement or ordered priority is established here.</p>
      <h3>Size-up and coordination</h3>
      <p>Section 10.7.1 <em>(p. 123)</em> discusses reporting conditions, coordinating a plan, establishing incident command, additional resources, agent availability and firefighter safety. Information, hazards and resources may change; the source’s fixed ordering of priorities and assumptions about the first vehicle’s position are not incident commands.</p>
      <h3>Approach and placement factors</h3>
      <p>Section 10.7.2 <em>(pp. 123–125)</em> considers road and terrain conditions, darkness and visibility, debris, people, spilled fuel, wreckage, vehicle and crew capabilities, access for other responders and repositioning. The source proposes a fixed separation distance and particular approach directions. Their authority and applicability are unverified; <strong>neither is an approved safe distance or universal approach</strong>. Wind, ground and aircraft hazards must be assessed together under current SOPs and incident command.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Resolve the fixed-distance and directional claims; review local reporting, command, responder access, resource use and vehicle positioning against current approved SOPs and aircraft-specific guidance.</div>
    `
  },

  'aaff-c10-s4': {
    id: 'aaff-c10-s4',
    chapter: 10,
    order: 4,
    title: 'Initial firefighting, search and rescue considerations',
    minutes: 25,
    sme: false,
    brief: 'Examine the source’s interconnected fire, occupant and search concerns without prescribing application or rescue actions.',
    source: 'Course manual §§10.7.3–10.7.4, pp. 125–126',
    points: [
      'The source considers occupied aircraft areas, buildings, fire, fuel and routes for occupants together.',
      'It mentions vehicle monitors, handlines, foam and supporting appliances, but their use is incident- and product-specific.',
      'The source’s suggestions to delay line use or leave certain fires for later are unresolved, not approved rules.',
      'People or wreckage may be inside, outside or dispersed from the aircraft; apparent damage does not determine who is present.',
      'Casualty movement and destination depend on the hazards, medical assessment and approved coordinated arrangements.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §§10.7.3–10.7.4, pp. 125–126',
      'Current approved aircraft firefighting, search, rescue and casualty management SOPs',
      'Aircraft-type-specific emergency response information and current agent and equipment documentation'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No fire attack, agent choice, search pattern or casualty movement sequence is prescribed.</p>
      
      {{photo:1-436-110-arff-3}}
      {{video:own-tswalu-drill}}
<h3>Fire and occupied areas</h3>
      <p>Section 10.7.3 <em>(pp. 125–126)</em> discusses occupied fuselage sections, buildings, external fire and equipment such as monitors, handlines, foam and supporting appliances. Its specific placement, discharge, foam and deferral suggestions are not adopted. In particular, the claims about delaying handline use and leaving fires for later are unresolved and must not be taught as defaults.</p>
      <h3>People in and around the scene</h3>
      <p>Section 10.7.4 <em>(p. 126)</em> discusses search in and around wreckage, nearby buildings and the aircraft’s ground path, including the possibility that people move away from the immediate scene. A casualty location or condition cannot be assumed. The manual proposes a wind- and slope-based destination; this is not a universally safe location. Rescue and medical arrangements depend on actual conditions, qualified assessment and approved procedures.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Review the deferred-line and fire-deferral claims, agent compatibility, search coordination, casualty movement and destinations with operational and medical SMEs using current approved and aircraft-specific procedures.</div>
    `
  },

  'aaff-c10-s5': {
    id: 'aaff-c10-s5',
    chapter: 10,
    order: 5,
    title: 'Wind, terrain and wreckage',
    minutes: 20,
    sme: false,
    brief: 'Review interacting factors that can affect vehicle capability, the movement of fuel and the scene assessment.',
    source: 'Course manual §10.8, pp. 126–127 · Figures 89–90 (cited, not shipped)',
    points: [
      'Wind can influence smoke, heat, visibility and agent movement, but does not alone determine a safe position.',
      'Soft ground, slopes, gullies, rocks and fuel migration may affect vehicle access and ground stability.',
      'Wreckage may be intact, fragmented, overturned or distributed across an area.',
      'The location of occupied spaces and people requires assessment; it must not be inferred solely from a wreckage fragment.',
      'Vehicle number and placement depend on the incident, resources, current SOPs and command assessment.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §§10.8.1–10.8.3, pp. 126–127; Figures 89–90, p. 127',
      'Current approved aircraft incident and vehicle access and positioning SOPs',
      'Aircraft-type-specific emergency response information and local terrain and vehicle capability data'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. The factors below do not establish a safe approach, vehicle position or number of appliances.</p>
      <h3>Environmental factors</h3>
      <p>Sections 10.8.1–10.8.2 <em>(pp. 126–127)</em> discuss wind, smoke and heat, and the effects of soft or sloping ground, gullies and rocks. Fuel may migrate with terrain. The manual’s broad claims about the benefits of operating with the wind are not guarantees: wind and ground conditions interact with other hazards. Figures 89–90 depict a remote site and rough terrain; they are cited, not shipped.</p>
      <h3>Wreckage and occupants</h3>
      <p>Section 10.8.3 <em>(p. 127)</em> compares intact, broken, fragmented and overturned aircraft and discusses separated occupied sections. Wreckage and people may be dispersed, obscured or difficult to identify. The source’s proposed equipment placement and targeting are not approved tactical directions in this draft.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Validate terrain and wind assessment, wreckage identification and vehicle capability with incident and aircraft SMEs; confirm figure provenance and rights before using them.</div>
    `
  },

  'aaff-c10-s6': {
    id: 'aaff-c10-s6',
    chapter: 10,
    order: 6,
    title: 'Accident reporting, scene control and investigation',
    minutes: 20,
    sme: false,
    brief: 'Distinguish the source’s historical legal claims from jurisdiction-specific reporting and investigation arrangements.',
    source: 'Course manual §10.9, pp. 127–128',
    points: [
      'The manual discusses accident reporting, scene access, guarding wreckage and preserving marks and evidence.',
      'It names transport, aviation and police authorities but does not identify a current jurisdiction-specific legal source in the excerpt.',
      'Its claims about access, release, offences and the authority over wreckage are unverified and must not be treated as current law.',
      'Rescue, safety and investigation needs may interact; the relevant authority and current procedures determine arrangements.',
      'Agency names, contact details, powers and evidence responsibilities vary by jurisdiction.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §10.9, pp. 127–128',
      'Current applicable jurisdiction-specific accident reporting and investigation law and competent authority guidance',
      'Current approved aerodrome emergency plan, scene control and evidence-preservation procedures'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME and legal review and local approval are required. This lesson is not legal advice or a rule on scene access, reporting or moving wreckage.</p>
      
      {{photo:china-airlines-in-hangars-2}}
<h3>Reporting and preservation</h3>
      <p>Section 10.9 <em>(pp. 127–128)</em> discusses notification to transport, civil aviation and police bodies, guarding wreckage, preserving marks and controlling access. It also asserts particular powers to control or release the scene and describes violations as offences. The excerpt does not provide the specific legislation, jurisdiction, current offices or authority for these assertions. None is adopted as a current legal requirement.</p>
      <p>Rescue and safety needs may affect the scene and subsequent investigation. Reporting, access, evidence preservation, movement of wreckage and release must be resolved through current applicable law, the competent investigation authority and approved local arrangements; the historical text does not settle their relationship.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Obtain legal and investigation-authority review of jurisdiction, reporting recipients and timing, powers, permitted access, scene preservation, rescue exceptions and release. Replace historical office names only after verification.</div>
    `
  },

  'aaff-c10-s7': {
    id: 'aaff-c10-s7',
    chapter: 10,
    order: 7,
    title: 'Casualties, environmental effects and evidence',
    minutes: 25,
    sme: false,
    brief: 'Consider casualty care, fuel migration, evidence and respectful management of remains as coordinated specialist concerns.',
    source: 'Course manual §10.10, pp. 128–129 · Figures 91 and 94 (cited, not shipped)',
    points: [
      'The manual discusses casualty treatment and movement, firefighting, fuel movement and preservation of evidence.',
      'Its suggestion to enlist onlookers for moving injured people is unresolved and is not approved instruction.',
      'Triage, treatment and movement depend on current medical protocols, qualified personnel and incident conditions.',
      'Fuel entering drainage or water may have environmental consequences; reporting bodies and obligations require local verification.',
      'Identification, human remains and personal effects require authorised, respectful handling and investigation coordination.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §10.10, pp. 128–129; Figure 91, p. 129; Figure 94, p. 132',
      'Current approved casualty management, hazardous materials, environmental reporting and evidence-preservation SOPs',
      'Current medical, investigation, forensic and jurisdiction-specific authority guidance'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME and local approval are required. No triage order, casualty movement method, fire stream or evidence-handling procedure is prescribed.</p>
      <h3>Casualties and the environment</h3>
      <p>Section 10.10 <em>(pp. 128–129)</em> discusses injured people, treatment and movement, fuel, wind and fire streams. Its suggestion to enlist onlookers to carry injured people is <strong>unresolved and not approved instruction</strong>; the competence, safety and medical implications need review. Triage and movement are determined by current medical protocols, qualified personnel and incident circumstances. Figure 94 <em>(p. 132)</em> concerns triage and is cited, not shipped.</p>
      <p>The source raises fuel entering drains and water and names a water board as a reporting recipient. Environmental risks and the appropriate authorities and reporting obligations depend on the jurisdiction and local system; the named recipient is not verified here. Specific foam-branch and water-stream directions are not adopted.</p>
      <h3>Evidence, remains and effects</h3>
      <p>The manual discusses limiting unnecessary disturbance, aircraft controls, identifying remains and personal effects, and preventing unauthorised removal. Figure 91 <em>(p. 129)</em> is cited, not shipped. Handling, identification, documentation and custody require current authorised forensic and investigation arrangements; the source’s proposed association or assembly of effects is not a procedure.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Obtain medical review of the onlooker and casualty movement claims; verify environmental contacts and legal duties, respectful remains and property handling, evidence custody and rights to Figures 91 and 94.</div>
    `
  },

  'aaff-c10-s8': {
    id: 'aaff-c10-s8',
    chapter: 10,
    order: 8,
    title: 'Preparedness, resources and multi-agency coordination',
    minutes: 25,
    sme: false,
    brief: 'Explore the equipment, communications, staffing and partner-agency planning described by the manual.',
    source: 'Course manual §10.11, p. 130 · Figure 93, p. 131 (cited, not shipped)',
    points: [
      'The source discusses agent and equipment availability, lighting, lifting and cutting equipment, vehicles and personnel.',
      'Fuel vapour and ignition sources can affect equipment choices; no tool or method is assumed safe.',
      'Extended or dispersed incidents may require communications, personnel management and resupply planning.',
      'Medical, ambulance, hospital, police, investigation, heavy equipment and specialist services are among the partners mentioned.',
      'Command, notification and casualty coordination are determined by current local agreements, not the source’s historical agency roles.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §10.11, p. 130; Figure 93, p. 131',
      'Current approved aerodrome emergency plan, mutual-aid, communications and resupply arrangements',
      'Current equipment manufacturer safety information and local medical and specialist response plans'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. Equipment and partner lists are planning topics, not a dispatch or equipment-use order.</p>
      <h3>Equipment and sustained capability</h3>
      <p>Section 10.11 <em>(p. 130)</em> identifies foam supplies, lighting, lifting and cutting equipment, personnel, appliances and portable communications. Lighting may also be relevant within a dark aircraft. Fuel and other hazards affect tool selection; a low-spark description does not guarantee ignition safety. Longer or geographically dispersed incidents can raise staffing, communications and resource-supply concerns. Figure 93 <em>(p. 131)</em> concerns resupply and is cited, not shipped.</p>
      <h3>Partners and casualty coordination</h3>
      <p>The manual names hospitals, medical teams, blood and transfusion services, mortuary, police, accident investigation, heavy equipment, explosive-ordnance and ambulance resources, and discusses casualty evacuation coordination. Their actual availability, notification, responsibilities and command arrangements are local and incident-specific. The source’s historical police and senior-officer role claims do not establish a command transfer or fixed agency hierarchy.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Review local mutual-aid contacts, staffing, resupply, communication, command, medical and specialist arrangements; verify equipment hazards and manufacturer information and Figure 93 rights.</div>
    `
  },

  'aaff-c10-s9': {
    id: 'aaff-c10-s9',
    chapter: 10,
    order: 9,
    title: 'Potential escape openings and ignition sources',
    minutes: 20,
    sme: false,
    brief: 'Recognise the manual’s examples of openings and possible ignition sources without assuming an opening is usable or safe.',
    source: 'Course manual §§10.12–10.13, p. 131 · Figure 92 (cited, not shipped)',
    points: [
      'The source lists normal doors and emergency exits as possible openings, depending on the aircraft and incident.',
      'It also mentions demarcated cutting areas and crash-created holes; neither is established as safe or available.',
      'Aircraft-specific configuration, damage, fire, smoke and other hazards can affect access or evacuation.',
      'The source lists hot metal, friction and electrical sparks, static electricity, exhaust and engine induction flames as potential ignition sources.',
      'Fuel and vapour hazards and any opening or access decision require current SOPs and aircraft-specific guidance.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 §§10.12–10.13, p. 131; Figure 92, p. 131',
      'Current approved aircraft access, evacuation, fuel-spill and ignition-control SOPs',
      'Aircraft-type-specific manufacturer emergency response and access information'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. This lesson does not prescribe entry, cutting, evacuation or ignition-control actions.</p>
      <h3>Openings and occupant movement</h3>
      <p>Section 10.12 <em>(p. 131)</em> lists normal and emergency doors, marked cutting areas and holes caused by impact. Their presence, usability and hazards depend on the aircraft and the particular event. Markings or crash damage do not establish a safe opening, cutting location or entry method. Figure 92 concerns evacuation assistance; it is cited, not shipped.</p>
      <h3>Possible ignition sources</h3>
      <p>Section 10.13 <em>(p. 131)</em> lists hot metal contacting fuel or vapour, friction sparks, electrical short-circuit sparks, static electricity and flames at exhaust or engine induction systems. The list illustrates possible sources, not proof that ignition will or will not occur. Aircraft and fuel conditions require incident-specific assessment under the approved procedure.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Validate aircraft-specific exit and access information, cutting-area assumptions, ignition hazards and Figure 92 rights; confirm the lesson does not imply a universally safe opening or sequence.</div>
    `
  },

  'aaff-c10-s10': {
    id: 'aaff-c10-s10',
    chapter: 10,
    order: 10,
    title: 'Illustrated scenarios and the chapter summary',
    minutes: 20,
    sme: false,
    brief: 'Read the source’s scenario illustrations and position/attack/control/rescue summary as historical examples, not tactical templates.',
    source: 'Course manual pp. 132–135 · Figures 94–100 (cited, not shipped)',
    points: [
      'Figure 94 concerns patient triage; Figures 95–100 depict different aircraft fire vehicle and equipment arrangements.',
      'The illustrated examples vary in direction, number of appliances, handlines and supporting equipment.',
      'The source’s diagrams and captions do not demonstrate that a side, route, placement, agent or vehicle count is universally safe.',
      'The unnumbered page 135 summary groups material under position, attack, control and rescue.',
      'Its fixed positioning, foam, staffing and entry-order claims are unverified and are not approved procedures.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 10 Figures 94–100, pp. 132–135, and unnumbered summary, p. 135',
      'Current approved aircraft firefighting, rescue, casualty management and incident command SOPs',
      'Aircraft-type-specific manufacturer emergency response information and current equipment documentation'
    ],
    body: `
      <p class="caution"><strong>DRAFT — NOT APPROVED FOR OPERATIONAL USE.</strong> SME review and local approval are required. No diagram or summary in the source authorises a tactical template, rescue order, staffing level or agent choice.</p>
      
      {{photo:china-airlines-in-hangars-5}}
<h3>Scenario figures</h3>
      <p>Figure 94 <em>(p. 132)</em> concerns triage. Figures 95–100 <em>(pp. 132–135)</em> illustrate aircraft incidents with different directions, numbers of vehicles and combinations of lines and support. These are source examples only: aircraft configuration, fire, occupants, terrain, wind and resources vary. They do not prove any fixed side, position, exit or agent is safe. All figures are cited, not shipped.</p>
      <h3>Unnumbered summary</h3>
      <p>The page 135 summary uses the headings position, attack, control and rescue. It proposes specific positioning, extinguishing, foam, staffing and entry-order rules. These claims and the illustrated tactical assumptions are <strong>unresolved and not approved instruction</strong>. In particular, no exit or forced-entry sequence or minimum crew composition is adopted; actual choices belong to current approved SOPs and aircraft-specific incident assessment.</p>
      <div class="lesson-note"><strong>SME check before use:</strong> Review all illustrated assumptions and the summary’s positioning, agent, staffing and entry-order claims against current approved SOPs and aircraft-specific information. Verify the figures’ and summary’s provenance and reproduction rights, including any third-party standards material.</div>
    `
  }

});
