/* =========================================================================
   AM RISK AND TRAINING — COHERENCE & COMPLIANCE REGISTER
   -------------------------------------------------------------------------
   WHAT THIS FILE IS FOR

   A course is not "compliant" because it has lessons. It is compliant when
   every lesson can be traced to four things:

     1. a learning outcome the learner must meet;
     2. a South African obligation (CAR / SA-CATS) that requires it;
     3. an ICAO standard or guidance reference that defines the practice; and
     4. an assessment that proves the outcome was met.

   This file holds that trace — the coherence matrix — and the short course
   introductions that sit above it. It is deliberately honest: where a link
   has not been verified by an SME, the row says so.

   SOURCES USED, AND THEIR STATUS
   ------------------------------
   SA-CATS 141 (Ver 3.1, 3 March 2020) — syllabus/curriculum definition
     (141.01.2) and the curriculum approval requirements (141.01.21). The
     copy held is a proposal for substitution, so the clause text is quoted
     but its in-force status must be confirmed with SACAA.
   CAR 139.02.7 and SA-CATS 139 — the ARFF obligation and the technical
     standard it delegates to. The SA-CATS 139 copy held is a 2015 Notice of
     Proposed Amendment; the operator must confirm the consolidated version.
   ICAO Annex 14 Vol I, Chapter 9 §9.2 and Attachment A §18.2 — the RFF
     standard and the training curriculum areas. Quoted by reference only.
   ICAO Doc 9137 Part 1 — guidance. Not held locally; cited as guidance.
   NFPA standards — reference only. Titles are cited, never reproduced, and
     the edition must be confirmed by the SME.

   WHAT THIS FILE DOES NOT DO
   --------------------------
   It does not replace the controlled TPM, the approved courseware, the
   training records, or the SME. It is the map that shows where those things
   are, and where they are still missing.
   ========================================================================= */

'use strict';

/* ------------------------------------------------------------------ SACAA */

/* SA-CATS 141.01.21, paragraphs 4(b), 4(c) and 4(d). Each item is a thing an
   approved curriculum must contain. `app` says where this platform records it;
   `gap` marks something that only the controlled TPM can satisfy. */
const CURRICULUM_REQUIREMENTS = [
  { ref: '141.01.21 4(b)(i)',    group: 'Administration', item: 'Air operator / ATO name',                    app: 'AM Risk and Training (Pty) Ltd — ATO SACAA/1596/ATO' },
  { ref: '141.01.21 4(b)(ii)',   group: 'Administration', item: 'Type of aircraft (if applicable)',            app: 'Stated in the course record where the course is type-specific' },
  { ref: '141.01.21 4(b)(iii)',  group: 'Administration', item: 'Duty position (if applicable)',               app: 'Stated in the course record (responder, driver, officer)' },
  { ref: '141.01.21 4(b)(iv)',   group: 'Administration', item: 'Title of curriculum / segment and category',  app: 'OpSpec title reproduced exactly; programme family is the category' },
  { ref: '141.01.21 4(b)(v)',    group: 'Administration', item: 'Consecutive page numbers',                    app: 'Digital equivalent: ordered module IDs and lesson sequence' },
  { ref: '141.01.21 4(b)(vi)',   group: 'Administration', item: 'List of effective pages',                     app: 'Course review status and per-lesson SME flags; controlled TPM remains master' },
  { ref: '141.01.21 4(b)(vii)',  group: 'Administration', item: 'Page revision control dates and numbers',     app: 'Git commit and cache version; controlled TPM revision remains master' },
  { ref: '141.01.21 4(c)(i)',    group: 'Curriculum',     item: 'Prerequisites for enrolment',                 app: 'Course `prerequisites` field' },
  { ref: '141.01.21 4(c)(ii)',   group: 'Curriculum',     item: 'Objectives of the whole curriculum and each segment', app: 'Course `outcomes` plus the module coherence matrix' },
  { ref: '141.01.21 4(c)(iii)',  group: 'Curriculum',     item: 'Training devices, mock-ups and aids requiring approval', app: 'Held in the controlled TPM — not duplicated here', gap: true },
  { ref: '141.01.21 4(c)(iv)',   group: 'Curriculum',     item: 'Normal, abnormal and emergency manoeuvres and procedures', app: 'Lesson bodies where authored; scaffold rows where not' },
  { ref: '141.01.21 4(c)(v)',    group: 'Curriculum',     item: 'Outline of every training module',            app: 'Course `modules` and the coherence matrix' },
  { ref: '141.01.21 4(c)(vi)',   group: 'Curriculum',     item: 'Training hours per segment and total',        app: 'Course `minutes`; practical hours held in the TPM' },
  { ref: '141.01.21 4(c)(vii)',  group: 'Curriculum',     item: 'Checking and qualification requirements for course completion', app: 'Course `assessment` plus the practical evaluation' },
  { ref: '141.01.21 4(d)(1)',    group: 'Supporting',     item: 'Description of facilities',                   app: 'Held in the controlled TPM', gap: true },
  { ref: '141.01.21 4(d)(2)',    group: 'Supporting',     item: 'List of instructors and their qualifications', app: 'Held in the controlled TPM', gap: true },
  { ref: '141.01.21 4(d)(3)',    group: 'Supporting',     item: 'Description of simulators and training devices', app: 'Held in the controlled TPM', gap: true },
  { ref: '141.01.21 4(d)(4)',    group: 'Supporting',     item: 'Minimum student qualifications and prerequisites', app: 'Course `prerequisites` field' },
  { ref: '141.01.21 4(d)(5)',    group: 'Supporting',     item: 'Training forms and records',                  app: 'Learner record on this device; formal records in the controlled TPM' },
  { ref: '141.01.21 4(d)(6)',    group: 'Supporting',     item: 'Samples of courseware, lesson plans and instructor guides', app: 'This platform is the courseware sample; the controlled set remains the master' }
];

/* --------------------------------------------------------------- ICAO RFF */

/* ICAO Annex 14 Vol I, Attachment A, §18.2. The twelve areas the RFF
   training curriculum must include, initial and recurrent. These are the
   spine of the matrix: every course must land on at least one of them. */
const ICAO_RFF_AREAS = [
  { id: 'a', ref: 'Att A §18.2(a)', title: 'Airport familiarisation',                         courses: ['aircraft-familiarisation'] },
  { id: 'b', ref: 'Att A §18.2(b)', title: 'Aircraft familiarisation',                        courses: ['aircraft-familiarisation'] },
  { id: 'c', ref: 'Att A §18.2(c)', title: 'Rescue and firefighting personnel safety',        courses: ['ppe-scba'] },
  { id: 'd', ref: 'Att A §18.2(d)', title: 'Emergency communications systems',                courses: ['communications'] },
  { id: 'e', ref: 'Att A §18.2(e)', title: 'Hoses, nozzles, turrets and appliances',          courses: ['foam-systems', 'vehicles-appliances', 'firefighting-tactics', 'rover-vehicles'] },
  { id: 'f', ref: 'Att A §18.2(f)', title: 'Application of extinguishing agents',             courses: ['extinguishing-agents', 'levels-agents-rates'] },
  { id: 'g', ref: 'Att A §18.2(g)', title: 'Emergency aircraft evacuation assistance',        courses: ['rescue-extrication'] },
  { id: 'h', ref: 'Att A §18.2(h)', title: 'Firefighting operations',                         courses: ['firefighting-tactics', 'aircraft-engine-fires', 'wildfire-interface'] },
  { id: 'i', ref: 'Att A §18.2(i)', title: 'Adaptation of structural equipment to ARFF',      courses: ['vehicles-appliances', 'rover-vehicles'] },
  { id: 'j', ref: 'Att A §18.2(j)', title: 'Dangerous goods',                                 courses: ['dangerous-goods', 'lithium-batteries'] },
  { id: 'k', ref: 'Att A §18.2(k)', title: 'Duties under the aerodrome emergency plan',       courses: ['emergency-planning', 'emergency-command', 'emergency-contingency'] },
  { id: 'l', ref: 'Att A §18.2(l)', title: 'Protective clothing and respiratory protection',  courses: ['ppe-scba'] }
];

/* ------------------------------------------------------------ course intros */

/* A short, human introduction for every course: what it is, who it is for,
   what the learner will be able to do, and how it is assessed. The detailed
   outcome list stays in curriculum.js; this is the door into it. */
const COURSE_INTROS = {
  'arff-foundations': {
    intro: 'Start here. This course explains what an aerodrome rescue and firefighting service is for, who is accountable for it, and how the South African regulatory chain fits together.',
    whoFor: 'New ARFF recruits, airport operations staff moving into ARFF, and supervisors who need the framework before the detail.',
    prerequisites: 'None beyond the ATO entry requirements. Medical fitness is required where practical training is included.',
    delivery: 'Self-paced theory on this device; practical sign-off at the ATO.',
    sacaa: ['CAR 139.02.7(1)–(2)', 'SA-CATS 139', 'CAR 141.01.2'],
    icao: ['Annex 14 Vol I §9.2', 'Annex 14 Vol I Att A §18.2']
  },
  'level-determination': {
    intro: 'Why an airport needs the level of protection it has. You will work through the category-to-level method, then the judgement calls that sit around it.',
    whoFor: 'ARFF officers, aerodrome planners and compliance staff who defend the level to an auditor.',
    prerequisites: 'ARFF Foundations, or equivalent service experience.',
    delivery: 'Self-paced theory with worked examples; tutorial support at the ATO.',
    sacaa: ['CAR 139.02.7(2)–(3)', 'SA-CATS 139 classification matrix'],
    icao: ['Annex 14 Vol I §9.2.3–§9.2.7', 'Annex 14 Vol I Table 9-1']
  },
  'levels-agents-rates': {
    intro: 'What each aerodrome category actually obliges you to hold and deliver: water, foam, complementary agents, vehicles and discharge performance.',
    whoFor: 'ARFF officers, equipment planners and anyone who signs for the service capability.',
    prerequisites: 'Level Determination, or equivalent planning experience.',
    delivery: 'Self-paced theory with the tables and worked calculations.',
    sacaa: ['CAR 139.02.7(2)', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.8–§9.2.25', 'Annex 14 Vol I Table 9-2']
  },
  'extinguishing-agents': {
    intro: 'Foam, water and dry chemical — what each agent does, where it fails, and why the agent in your tank is not interchangeable with the agent on the shelf.',
    whoFor: 'Every ARFF responder, and the officers who specify and stock agents.',
    prerequisites: 'None beyond the ATO entry requirements.',
    delivery: 'Self-paced theory; agent application is practised in the practical phase.',
    sacaa: ['CAR 139.02.7(2)', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.8–§9.2.25', 'Annex 14 Vol I Att A §18.2(f)']
  },
  'foam-systems': {
    intro: 'The hardware between the concentrate and the fire: proportioners, chambers, turbines, large-capacity systems and the tests that prove they still work.',
    whoFor: 'Drivers, equipment officers and maintenance staff who keep foam delivery trustworthy.',
    prerequisites: 'Extinguishing Agents, or equivalent operational experience.',
    delivery: 'Self-paced theory; system checks demonstrated in the practical phase.',
    sacaa: ['CAR 139.02.7(2)', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.18', 'Annex 14 Vol I Att A §18.2(e)']
  },
  'vehicles-appliances': {
    intro: 'Every appliance on the inventory: what it must be able to do, what it may not be used for, and the pre-use checks that decide whether it rolls.',
    whoFor: 'Drivers, crew members and fleet staff responsible for RFF vehicles.',
    prerequisites: 'None beyond the ATO entry requirements; a driving licence is required for driver training.',
    delivery: 'Self-paced theory plus vehicle familiarisation and practical checks.',
    sacaa: ['CAR 139.02.7(2), (4)–(11)', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.31–§9.2.41', 'Annex 14 Vol I Att A §18.2(e), (i)']
  },
  'ppe-scba': {
    intro: 'Your protective envelope: what it protects against, when it stops protecting you, how to check it, and when the right answer is not to enter.',
    whoFor: 'Every responder who wears structural or ARFF protective clothing and SCBA.',
    prerequisites: 'Medical fitness for wearing breathing apparatus.',
    delivery: 'Self-paced theory; donning, doffing and wearer checks in the practical phase.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.46', 'Annex 14 Vol I Att A §18.2(c), (l)']
  },
  'personnel-training': {
    intro: 'The training and competency system the service owes its responders: initial, recurrent, live fire, records and the standard you are entitled to expect.',
    whoFor: 'Supervisors, training officers and responders who want to know what good looks like.',
    prerequisites: 'None beyond the ATO entry requirements.',
    delivery: 'Self-paced theory with a review of the service training record.',
    sacaa: ['CAR 141.01.2', 'SA-CATS 141.01.2 and 141.01.21'],
    icao: ['Annex 14 Vol I §9.2.42–§9.2.45', 'Annex 14 Vol I Att A §18.2']
  },
  'emergency-command': {
    intro: 'Who is in charge, how command transfers, and how ARFF fits into a unified command with ATC, the airline and the emergency services.',
    whoFor: 'ARFF officers, incident commanders and supervisors who may take command.',
    prerequisites: 'ARFF Foundations and operational experience.',
    delivery: 'Self-paced theory with command scenarios and practical exercises.',
    sacaa: ['CAR 139.02.7(3)(e)', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2', 'Annex 14 Vol I Att A §18.1, §18.2(k)']
  },
  'rescue-extrication': {
    intro: 'Getting to the occupants and getting them out: doors, panels, jettison, stabilisation and the extrication method matched to the airframe in front of you.',
    whoFor: 'ARFF crews and rescue technicians who may have to open an aircraft.',
    prerequisites: 'PPE and SCBA, or equivalent operational qualification.',
    delivery: 'Self-paced theory; access and extrication practised on the training airframe.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.26', 'Annex 14 Vol I Att A §18.2(g)']
  },
  'aircraft-familiarisation': {
    intro: 'The aircraft you will actually meet: layouts, materials, fuel systems, where the hazards are and where they are not.',
    whoFor: 'ARFF crews, airport operations staff and anyone who responds airside.',
    prerequisites: 'None beyond the ATO entry requirements.',
    delivery: 'Self-paced theory with aircraft visits and practical familiarisation.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I Att A §18.2(a), (b)']
  },
  'fuel-handling': {
    intro: 'What you are standing next to every day: the fuel, the hazards it carries, safe working around refuelling, and how to handle a spill.',
    whoFor: 'ARFF crews, fuel operators and airside staff who work around refuelling.',
    prerequisites: 'None beyond the ATO entry requirements.',
    delivery: 'Self-paced theory; spill response practised in the practical phase.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I Att A §18.2(f)'],
    nfpa: ['NFPA 407 — Aircraft Fuel Servicing']
  },
  'dangerous-goods': {
    intro: 'Read the declaration, recognise the hazard, and respond to a dangerous goods incident without making it worse.',
    whoFor: 'ARFF crews, cargo and ramp staff, and supervisors who may receive a DG incident.',
    prerequisites: 'None beyond the ATO entry requirements.',
    delivery: 'Self-paced theory; DG identification and response practised in the practical phase.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139', 'CAR Part 92'],
    icao: ['Annex 14 Vol I Att A §18.2(j)', 'ICAO Annex 18', 'ICAO Doc 9284 (Technical Instructions)']
  },
  'lithium-batteries': {
    intro: 'The hazard that behaves unlike everything else: thermal runaway, re-ignition days later, and water as an ally rather than an enemy.',
    whoFor: 'ARFF crews, cargo staff and cabin crew who may face a battery fire.',
    prerequisites: 'Dangerous Goods, or equivalent operational experience.',
    delivery: 'Self-paced theory with battery-fire scenarios.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139', 'CAR Part 92'],
    icao: ['Annex 14 Vol I Att A §18.2(j)', 'ICAO Doc 9284 (Technical Instructions)']
  },
  'aircraft-engine-fires': {
    intro: 'The fires you are most likely to meet — engine, APU and fuel-fed fire — and why each one is attacked differently.',
    whoFor: 'ARFF crews and officers who run the initial attack.',
    prerequisites: 'Extinguishing Agents and PPE/SCBA, or equivalent operational qualification.',
    delivery: 'Self-paced theory; engine and wheel fire practicals at the ATO.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I Att A §18.2(h)']
  },
  'firefighting-tactics': {
    intro: 'How to actually put it out: attack selection, positioning, technique and the discipline of applying the right agent effectively.',
    whoFor: 'ARFF crews and officers who direct the attack.',
    prerequisites: 'Extinguishing Agents, or equivalent operational experience.',
    delivery: 'Self-paced theory; live fire and positioning practicals.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I Att A §18.2(e), (f), (h)', 'Annex 14 Vol I §9.2.27–§9.2.30']
  },
  'rover-vehicles': {
    intro: 'The vehicles that get to the aircraft first and clean up afterwards — their correct use, and why misusing them costs capability.',
    whoFor: 'Drivers and crews of rover, spot fire and follow-up appliances.',
    prerequisites: 'Vehicles and Appliances, or equivalent driver qualification.',
    delivery: 'Self-paced theory; vehicle drills in the practical phase.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I Att A §18.2(e), (i)']
  },
  'communications': {
    intro: 'Being told, and being able to tell: the alerting system, radio discipline, and coordinating with ATC and the flight deck when every second matters.',
    whoFor: 'ARFF crews, watchroom operators, ATC and airport operations staff.',
    prerequisites: 'None beyond the ATO entry requirements.',
    delivery: 'Self-paced theory with radio and alerting exercises.',
    sacaa: ['CAR 139.02.7(4)–(5)', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I Att A §18.2(d)', 'Annex 14 Vol I §9.2.39–§9.2.40']
  },
  'emergency-planning': {
    intro: 'The plan, the people, the exercise and the corrective actions — because a plan that has never been tested is a document, not a capability.',
    whoFor: 'ARFF officers, airport emergency planners and aerodrome management.',
    prerequisites: 'Emergency Command, or equivalent planning experience.',
    delivery: 'Self-paced theory; table-top and full-scale exercise participation.',
    sacaa: ['CAR 139.02.7(3)(e)', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.1', 'Annex 14 Vol I Att A §18.1, §18.2(k)']
  },
  'emergency-contingency': {
    intro: 'The responses that are not in the plan: the second event, the off-airport crash, the spill on the taxiway, the day you have less than you need.',
    whoFor: 'ARFF officers and commanders who have to make the call when the plan runs out.',
    prerequisites: 'Emergency Command and Emergency Planning, or equivalent experience.',
    delivery: 'Self-paced theory with decision-making scenarios.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2', 'Annex 14 Vol I Att A §18.2(k)']
  },
  'adverse-weather': {
    intro: 'Heat, cold, rain, wind, dust and lightning — how weather changes your response, and the conditions under which operations must pause.',
    whoFor: 'Every responder who works airside in South African conditions.',
    prerequisites: 'None beyond the ATO entry requirements.',
    delivery: 'Self-paced theory with weather decision scenarios.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.30']
  },
  'wildfire-interface': {
    intro: 'Fires in and around the airfield: grass, scrub and bush, the aircraft and the aerodrome they threaten, and the awkward interface problems they create.',
    whoFor: 'ARFF crews and airside operations staff who face vegetation fires.',
    prerequisites: 'Basic firefighting, or equivalent operational experience.',
    delivery: 'Self-paced theory; vegetation fire practicals where available.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I Att A §18.2(h)']
  },
  'off-airport-response': {
    intro: 'Beyond the boundary: access problems, no hydrants, no comms, unknown terrain, and the coordination that gets you there in time.',
    whoFor: 'ARFF crews and mutual-aid responders who may be dispatched off-airport.',
    prerequisites: 'Vehicles and Appliances, or equivalent operational qualification.',
    delivery: 'Self-paced theory with off-airport access scenarios.',
    sacaa: ['CAR 139.02.7(6)–(7)', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.34–§9.2.36']
  },
  'emergency-medical': {
    intro: 'Caring for occupants and responders: first aid, triage, working a casualty in wreckage, and the handover to medical services.',
    whoFor: 'Every responder who may be first to a casualty.',
    prerequisites: 'Current first aid certificate, or the ATO equivalent.',
    delivery: 'Self-paced theory; casualty care practicals and assessment.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I Att A §18.2(g)']
  },
  'water-supply': {
    intro: 'The water is the whole operation: hydrant layout, flow and pressure, sustainability for a long response, and what to do when the supply fails.',
    whoFor: 'Drivers, officers and planners who depend on water supply.',
    prerequisites: 'Levels, Agents and Rates, or equivalent planning experience.',
    delivery: 'Self-paced theory with hydrant and water-supply exercises.',
    sacaa: ['CAR 139.02.7', 'SA-CATS 139'],
    icao: ['Annex 14 Vol I §9.2.16, §9.2.22–§9.2.25']
  }
};

/* ------------------------------------------------------------- coherence */

/* Course-level trace. `areas` are the ICAO Att A §18.2 training areas the
   course delivers. `status` is deliberately conservative: every one of the
   25 courses is a scaffold until an SME signs the body text. */
const COHERENCE = {
  'arff-foundations':       { sacaa: ['CAR 139.02.7(1)–(2)', 'SA-CATS 139', 'CAR 141.01.2'], icao: ['Annex 14 Vol I §9.2', 'Att A §18.2'], areas: ['a', 'k'], status: 'scaffold' },
  'level-determination':    { sacaa: ['CAR 139.02.7(2)–(3)', 'SA-CATS 139'],                  icao: ['Annex 14 Vol I §9.2.3–§9.2.7', 'Table 9-1'], areas: ['a'], status: 'scaffold' },
  'levels-agents-rates':    { sacaa: ['CAR 139.02.7(2)', 'SA-CATS 139'],                      icao: ['Annex 14 Vol I §9.2.8–§9.2.25', 'Table 9-2'], areas: ['f'], status: 'scaffold' },
  'extinguishing-agents':   { sacaa: ['CAR 139.02.7(2)', 'SA-CATS 139'],                      icao: ['Annex 14 Vol I §9.2.8–§9.2.25', 'Att A §18.2(f)'], areas: ['f'], status: 'scaffold' },
  'foam-systems':           { sacaa: ['CAR 139.02.7(2)', 'SA-CATS 139'],                      icao: ['Annex 14 Vol I §9.2.18', 'Att A §18.2(e)'], areas: ['e'], status: 'scaffold' },
  'vehicles-appliances':    { sacaa: ['CAR 139.02.7(2), (4)–(11)', 'SA-CATS 139'],             icao: ['Annex 14 Vol I §9.2.31–§9.2.41', 'Att A §18.2(e), (i)'], areas: ['e', 'i'], status: 'scaffold' },
  'ppe-scba':               { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I §9.2.46', 'Att A §18.2(c), (l)'], areas: ['c', 'l'], status: 'scaffold' },
  'personnel-training':     { sacaa: ['CAR 141.01.2', 'SA-CATS 141.01.2', 'SA-CATS 141.01.21'], icao: ['Annex 14 Vol I §9.2.42–§9.2.45', 'Att A §18.2'], areas: ['k'], status: 'scaffold' },
  'emergency-command':      { sacaa: ['CAR 139.02.7(3)(e)', 'SA-CATS 139'],                   icao: ['Annex 14 Vol I Att A §18.1, §18.2(k)'], areas: ['k'], status: 'scaffold' },
  'rescue-extrication':     { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I §9.2.26', 'Att A §18.2(g)'], areas: ['g'], status: 'scaffold' },
  'aircraft-familiarisation': { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                       icao: ['Annex 14 Vol I Att A §18.2(a), (b)'], areas: ['a', 'b'], status: 'scaffold' },
  'fuel-handling':          { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I Att A §18.2(f)'], areas: ['f'], status: 'scaffold', nfpa: ['NFPA 407'] },
  'dangerous-goods':        { sacaa: ['CAR 139.02.7', 'SA-CATS 139', 'CAR Part 92'],           icao: ['Annex 14 Vol I Att A §18.2(j)', 'ICAO Annex 18', 'ICAO Doc 9284'], areas: ['j'], status: 'scaffold' },
  'lithium-batteries':      { sacaa: ['CAR 139.02.7', 'SA-CATS 139', 'CAR Part 92'],           icao: ['Annex 14 Vol I Att A §18.2(j)', 'ICAO Doc 9284'], areas: ['j'], status: 'scaffold' },
  'aircraft-engine-fires':  { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I Att A §18.2(h)'], areas: ['h'], status: 'scaffold' },
  'firefighting-tactics':   { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I Att A §18.2(e), (f), (h)', '§9.2.27–§9.2.30'], areas: ['e', 'f', 'h'], status: 'scaffold' },
  'rover-vehicles':         { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I Att A §18.2(e), (i)'], areas: ['e', 'i'], status: 'scaffold' },
  'communications':         { sacaa: ['CAR 139.02.7(4)–(5)', 'SA-CATS 139'],                   icao: ['Annex 14 Vol I Att A §18.2(d)', '§9.2.39–§9.2.40'], areas: ['d'], status: 'scaffold' },
  'emergency-planning':     { sacaa: ['CAR 139.02.7(3)(e)', 'SA-CATS 139'],                   icao: ['Annex 14 Vol I §9.1', 'Att A §18.1, §18.2(k)'], areas: ['k'], status: 'scaffold' },
  'emergency-contingency':  { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I §9.2', 'Att A §18.2(k)'], areas: ['k'], status: 'scaffold' },
  'adverse-weather':        { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I §9.2.30'], areas: ['h'], status: 'scaffold' },
  'wildfire-interface':     { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I Att A §18.2(h)'], areas: ['h'], status: 'scaffold' },
  'off-airport-response':   { sacaa: ['CAR 139.02.7(6)–(7)', 'SA-CATS 139'],                   icao: ['Annex 14 Vol I §9.2.34–§9.2.36'], areas: ['a'], status: 'scaffold' },
  'emergency-medical':      { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I Att A §18.2(g)'], areas: ['g'], status: 'scaffold' },
  'water-supply':           { sacaa: ['CAR 139.02.7', 'SA-CATS 139'],                         icao: ['Annex 14 Vol I §9.2.16, §9.2.22–§9.2.25'], areas: ['f'], status: 'scaffold' }
};

/* --------------------------------------------------- programme courses */

/* Courses that sit in a programme family but are not part of the 25-course
   ARFF Foundations catalogue. Each one is approved on the OpSpec and is being
   authored chapter by chapter against its controlled manual. */
const PROGRAMME_COURSES = {
  'advanced-aircraft-firefighting': {
    id: 'advanced-aircraft-firefighting',
    code: 'AFF-01',
    title: 'Advanced Aircraft Firefighting',
    programme: 'firefighting-core',
    approved: '31/10/2021',
    status: 'build',
    tpm: 'TPM 001 Rev 1 — course 3, pages 1–119, Revision 0, 03 March 2021',
    source: 'Advanced Aircraft rescue and fire fighting course manual (AARFF Issue 1 — 2021), 148 pages',
    duration: '10 days / 80 hours — 40 hours theory and 40 hours practical (course manual)',
    assessment: 'Final examination: 120 objective questions, pass mark 80%. Practical evaluation: pass mark 100%.',
    prerequisites: 'Medically fit to undergo the practical training (course manual). Confirm the ATO entry requirements in the controlled TPM.',
    aim: 'Equip airport firefighters, and municipal firefighters who may respond to an aircraft accident, with the knowledge and practical skills to perform aircraft rescue and firefighting tasks using structural and specialised ARFF equipment.',
    whoFor: 'Qualified airport firefighters and municipal firefighters who may respond to an aircraft accident or incident. The course manual also addresses military aircraft and dangerous goods.',
    outcomes: [
      'Describe airport layout, traffic patterns, runway and taxiway numbering, lighting, markings and signs, and explain why airport familiarisation decides response time.',
      'Identify the aircraft types using the airport and the construction materials that change how a fire behaves.',
      'Explain aircraft engines, fuel, electrical, hydraulic, oxygen, escape and cut-in systems, and the hazards each presents to a responder.',
      'Apply forcible entry, stability, lifting and pulling tools correctly at an aircraft accident.',
      'Explain fuelling operations, bonding and grounding, spill types and ignition sources.',
      'Select and apply foam, water, dry chemical and carbon dioxide correctly, and explain agent compatibility.',
      'Size up an aircraft accident, position appliances, make the initial attack and support search and rescue.',
      'Describe post-incident isolation, notification of investigating authorities and post-accident discipline.',
      'Identify dangerous goods, interpret markings, select protective clothing and manage victims and cargo compartments.'
    ],
    chapters: [
      { n: 1,  title: 'Airport Familiarisation', pages: '11–21', icao: ['Att A §18.2(a)', '§9.2.1'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'All 11 sections drafted (§§1.1–1.11) — draft, SME pending. Reproduced ICAO category table, numeric figures and local variations withheld or cited by title only.' },
      { n: 2,  title: 'Types of Aircraft', pages: '22–29', icao: ['Att A §18.2(b)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'All 7 sections drafted — draft, SME pending. Performance/capacity figures withheld; aircraft illustrations cited, not shipped.' },
      { n: 3,  title: 'Aircraft Construction and Structural Materials', pages: '30–39', icao: ['Att A §18.2(b)', 'Att A §18.2(i)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'All 9 sections drafted — draft, SME pending. Temperature, PPE, decontamination and operational instructions withheld pending SME review.' },
      { n: 4,  title: 'Aircraft Engines', pages: '40–45', icao: ['Att A §18.2(b)', 'Att A §18.2(h)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'All 8 sections drafted — draft, SME pending. Approach distances, blast velocities, residual-heat periods and extinguishing directions withheld.' },
      { n: 5,  title: 'Forcible Entry Tools', pages: '46–56', icao: ['Att A §18.2(e)', 'Att A §18.2(i)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'All 10 sections drafted — draft, SME pending. Equipment pressures/capacities withheld; contradictory §5.10 spark-free statement flagged and not adopted.' },
      { n: 6,  title: 'Aircraft System Standardized Coding', pages: '57–72', icao: ['Att A §18.2(b)', 'Att A §18.2(c)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'All 14 lessons drafted (pp. 57–72) — draft, SME pending. Fuel figures, LOX/hydraulic procedures, jettison distances and ejection-seat sequences withheld.' },
      { n: 7,  title: 'Fueling Operations', pages: '73–76', icao: ['Att A §18.2(f)', 'Att A §18.2(j)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'All 5 lessons drafted (pp. 73–76) — draft, SME pending. Inconsistent spill thresholds, flame distance and fuelling directives withheld or referred to current procedures.' },
      { n: 8,  title: 'Extinguishing Agents', pages: '77–99', icao: ['Att A §18.2(f)', '§9.2.8–§9.2.25'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Sixteen draft lessons; SME review pending. Questionable agent and fire-class claims withheld, and ICAO material referenced by title only.' },
      { n: 9,  title: 'Types of Aircraft Incidents', pages: '100–120', icao: ['Att A §18.2(g)', 'Att A §18.2(h)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Twelve draft lessons cover the introduction and §§9.1–9.29; SME review pending. Conflicting wheel temperatures and disputed operational claims are flagged, not approved.' },
      { n: 10, title: 'Aircraft Fire Fighting and Rescue Operations', pages: '121–135', icao: ['Att A §18.2(h)', 'Att A §18.2(k)', '§9.2.27–§9.2.30'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Ten draft lessons cover §§10.1–10.13 and source figures/summary; SME and legal review pending. Source §10.1 has a heading but no explanatory text.' },
      { n: 11, title: 'Post Incident Operations', pages: '136–138', icao: ['Att A §18.1', '§9.3'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Five draft lessons cover the introduction and §§11.1–11.3; SME and current investigating authority review pending.' },
      { n: 12, title: 'Dangerous Goods and Hazards Associated with Aircraft', pages: '139–148', icao: ['Att A §18.2(j)', 'Att A §18.2(l)', '§9.2.46'], sacaa: ['CAR 139.02.7', 'SA-CATS 139', 'CAR Part 92'], status: 'progress', note: 'Eight draft lessons cover the introduction and §§12.1–12.9; SME, medical and dangerous-goods review pending. Third-party classifications and labels not reproduced.' }
    ]
  },
  'breathing-apparatus': {
    id: 'breathing-apparatus',
    code: 'BA',
    title: 'Breathing Apparatus',
    programme: 'firefighting-core',
    approved: '31/10/2021',
    status: 'build',
    tpm: 'OpSpec lists Breathing Apparatus with an entry dated 31/10/2021 (per ATO record, not in the course manual); controlled TPM record to be confirmed. Content is not SME/ATO-approved.',
    source: 'Breathing Apparatus Training manual (Issue 1, 38 pages, 18 modules)',
    duration: '3 days · 24 hours — source states 8 hours practical but its programme table totals 6 hours of practical periods; confirm in the controlled TPM',
    assessment: 'Source states a 30-minute final examination (9 objective questions, 16 points, 80% pass); not an ATO training-approval statement. Practical training/evaluation appears in the programme; criteria confirm in the controlled TPM.',
    prerequisites: 'The source lists earlier firefighter qualifications, physical fitness, service experience and a refresher cadence; these are not adopted here. Confirm ATO entry requirements in the controlled TPM.',
    aim: 'Provide refresher knowledge and supervised practical experience in the testing, operation, maintenance and safe use of breathing apparatus at aircraft and structural incidents.',
    whoFor: 'Learners meeting ATO/controlled TPM entry requirements, working under senior firefighters and fire officers at aircraft and structural incidents.',
    outcomes: [
      'Explain respiration and atmospheric concepts as background, without relying on unverified figures.',
      'Describe the purpose and broad circuit types of breathing apparatus.',
      'Identify the main components of open-circuit compressed-air sets and the role of gauges and warnings.',
      'Explain pressure reduction, demand valves and face-mask types at a conceptual level.',
      'Describe the purpose of guides, personal lines and identification tallies.',
      'Explain the role of entry control boards and BA main control records.',
      'Describe working duration, full duration and safety margin as concepts; the manual’s calculation procedure is withheld as a draft adaptation pending SME/manufacturer verification.',
      'Outline officer, wearer and entry-control roles under current controlled procedures.',
      'Recognise atmospheres requiring breathing apparatus and the need for approved checks, cleaning, distress and search procedures.'
    ],
    chapters: [
      { n: 1,  title: 'Introduction, Respiration and Atmospheric Gases', pages: '7',  icao: ['Att A §18.2(c)', 'Att A §18.2(l)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; breathing-rate and gas-composition figures withheld pending SME review.' },
      { n: 2,  title: 'Purpose of Breathing Apparatus and Circuit Types', pages: '8',  icao: ['Att A §18.2(c)', 'Att A §18.2(l)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; lung-volume figures withheld; circuit descriptions are conceptual only.' },
      { n: 3,  title: 'Open-Circuit Compressed-Air Apparatus: Cylinders and Gauges', pages: '9',  icao: ['Att A §18.2(c)', 'Att A §18.2(l)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; cylinder, warning-pressure and remaining-time figures withheld.' },
      { n: 4,  title: 'Reducing Valves, Demand Valves and Face Masks', pages: '10', icao: ['Att A §18.2(c)', 'Att A §18.2(l)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; first-stage pressure figure withheld; component awareness only.' },
      { n: 5,  title: 'Guides, Personal Lines and BA Identification Tallies', pages: '11', icao: ['Att A §18.2(g)', 'Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; tally dimensions and attachment details withheld.' },
      { n: 6,  title: 'Main Guideline Tallies', pages: '12', icao: ['Att A §18.2(g)', 'Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; tally size and fixing details withheld.' },
      { n: 7,  title: 'Branch Guideline Tallies and Entry Control Boards', pages: '13–14', icao: ['Att A §18.2(g)', 'Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; tally coding, board dimensions and capacity figures withheld.' },
      { n: 8,  title: 'BA Main Control Board and Cylinder Care', pages: '15', icao: ['Att A §18.2(i)', 'Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; pressure-test intervals and maintenance specifics withheld.' },
      { n: 9,  title: 'Working Duration Concepts', pages: '16', icao: ['Att A §18.2(c)', 'Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; formula, consumption rate, worked examples and tables withheld.' },
      { n: 10, title: 'Duties of Officers in Charge and BA Wearers', pages: '17–18', icao: ['Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; minimum starting-pressure figure withheld; roles only.' },
      { n: 11, title: 'Entry Control Points and Stage I Control', pages: '19', icao: ['Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; Stage I numeric criteria withheld.' },
      { n: 12, title: 'Stage I Entry Control Officer Duties', pages: '20', icao: ['Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; whistle-time calculation and emergency thresholds withheld.' },
      { n: 13, title: 'Stage II Entry Control Officer Duties', pages: '21', icao: ['Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; Stage II thresholds, rank and staffing figures withheld.' },
      { n: 14, title: 'BA Main Control Procedure', pages: '22', icao: ['Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; rank, tabard and procedural specifics withheld.' },
      { n: 15, title: 'Atmospheres Requiring BA and Apparatus Checks', pages: '23', icao: ['Att A §18.2(c)', 'Att A §18.2(l)', '§9.2.46'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; oxygen threshold and pressure-test figures withheld.' },
      { n: 16, title: 'Cleaning, Disinfecting and Operational Hazards', pages: '24–25', icao: ['Att A §18.2(c)', 'Att A §18.2(l)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; cleaning steps and relief-time figures withheld.' },
      { n: 17, title: 'Entrapped Procedures and Line Signals', pages: '26', icao: ['Att A §18.2(g)', 'Att A §18.2(k)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; entrapped self-help actions and line-signal code table withheld.' },
      { n: 18, title: 'Search and Rescue Awareness', pages: '27–37', icao: ['Att A §18.2(g)', 'Att A §18.2(h)'], sacaa: ['CAR 139.02.7', 'SA-CATS 139'], status: 'progress', note: 'Draft; step-by-step search tactics and figures withheld; illustrations cited, not shipped.' }
    ]
  }
};

/* ------------------------------------------------------------- helpers */

function courseIntro(course) {
  const i = COURSE_INTROS[course.id] || {};
  return {
    intro: i.intro || course.summary,
    whoFor: i.whoFor || 'ARFF personnel and airport staff who need this course.',
    prerequisites: i.prerequisites || 'As per the ATO approved TPM.',
    delivery: i.delivery || 'Self-paced theory on this device; practical sign-off at the ATO.',
    sacaa: i.sacaa || (COHERENCE[course.id] || {}).sacaa || [],
    icao: i.icao || (COHERENCE[course.id] || {}).icao || [],
    nfpa: i.nfpa || (COHERENCE[course.id] || {}).nfpa || []
  };
}

function coherenceFor(course) {
  const base = COHERENCE[course.id] || {};
  return {
    sacaa: base.sacaa || [],
    icao: base.icao || [],
    nfpa: base.nfpa || [],
    areas: base.areas || [],
    status: base.status || course.review || 'scaffold',
    rows: (course.modules || []).map((m, i) => ({
      id: m.id,
      title: m.title,
      outcome: course.outcomes[i] || course.outcomes[course.outcomes.length - 1] || 'Supports the course outcomes.',
      sacaa: base.sacaa || [],
      icao: base.icao || [],
      assessment: `Module check; final assessment ${course.assessment.pass}%`,
      status: base.status || course.review || 'scaffold'
    }))
  };
}

function programmeCourseById(id) {
  return PROGRAMME_COURSES[id] || null;
}

function icaoArea(id) {
  return ICAO_RFF_AREAS.find((a) => a.id === id) || null;
}

function complianceSummary() {
  const reviewed = CURRICULUM.filter((c) => c.review === 'reviewed').length;
  const withSacaa = CURRICULUM.filter((c) => (COHERENCE[c.id] || {}).sacaa && COHERENCE[c.id].sacaa.length).length;
  const withIcao = CURRICULUM.filter((c) => (COHERENCE[c.id] || {}).icao && COHERENCE[c.id].icao.length).length;
  const covered = new Set();
  for (const c of CURRICULUM) for (const a of ((COHERENCE[c.id] || {}).areas || [])) covered.add(a);
  return {
    courses: CURRICULUM.length,
    reviewed,
    scaffold: CURRICULUM.length - reviewed,
    withSacaa,
    withIcao,
    areasCovered: covered.size,
    areasTotal: ICAO_RFF_AREAS.length,
    gaps: ICAO_RFF_AREAS.filter((a) => !covered.has(a.id)).map((a) => a.ref + ' ' + a.title)
  };
}
