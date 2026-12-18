/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 2 — Types of Aircraft
   ============================================================================

   Loaded after programme-lessons.js. All lessons here are DRAFTS against
   AM RISK's own controlled course manual (AARFF Issue 1 – 2021), pp. 22–29.

   FIGURE NOTE: the manual's Chapter 2 photographs (Figures 12–20) depict
   specific aircraft and are likely third-party stock images embedded in the
   manual. They are CITED in the lessons but NOT shipped in this build. If the
   operator confirms the rights, they can be added to media/ and PHOTOS.
   ========================================================================= */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c2-s1': {
    id: 'aaff-c2-s1',
    chapter: 2,
    order: 1,
    title: 'Aircraft classification',
    minutes: 15,
    sme: false,
    brief: 'Why aircraft are grouped by size, purpose, engines and passengers — and how the group changes the agent quantity and the evacuation problem.',
    source: 'Course manual pp. 22–23',
    points: [
      'The chapter exists to familiarise ARFF personnel with aircraft classifications and construction so rescue operations can be performed in the quickest, safest manner.',
      'ARFF must exercise extreme caution when working in and around aircraft.',
      'Aircraft are categorised by size, purpose, number and types of engines and passengers.',
      'The categories bear on the amount of extinguishing agent needed for control and evacuation.',
      "The manual's eight families: commercial transport/multi jet, commuter/regional, cargo (including combination aircraft), general aviation, business/corporate, military, rotary wing, and other.",
      'Classification is a planning tool — use it to anticipate the fleet at your aerodrome, not to replace the AIP and aerodrome manual.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 2 introduction, pp. 22–23',
      'ICAO Annex 14 Volume I — Aerodromes, Table 9-1 (aerodrome category based on aircraft length and maximum fuselage width)',
      'Your AIP entry and aerodrome manual (aircraft types regularly using the aerodrome)'
    ],
    body: `
      <h3>Why classify at all</h3>
      <p>The manual states the purpose directly <em>(p. 22)</em>:</p>
      <blockquote>
        <p>This chapter provides information to familiarize aircraft rescue and
        firefighting (ARFF) personnel with aircraft classifications and aircraft
        construction. The enhanced knowledge of the aircraft that operate in and around
        your airport helps ensure that rescue operations can be performed in the
        quickest, safest manner. ARFF must exercise extreme caution when working in and
        around aircraft.</p>
      </blockquote>
      <p>And the reason the groups matter <em>(p. 22)</em>:</p>
      <blockquote>
        <p>Aircraft are categorized according to size, purpose, number and types of
        engines and passengers. These categories are important and has bearing on the
        amount of extinguishing agents needed for for control and evacuation purposes.</p>
      </blockquote>
      <p>That is the operational chain: <strong>type → size and passengers → agent
      quantity and evacuation task</strong>. You do not classify aircraft to pass an
      exam; you classify them so that the first appliance rolls with the right amount
      of water and foam and the right rescue plan.</p>

      <h3>The manual's eight families</h3>
      <blockquote>
        <p>Classifications of aircraft generally include the following:</p>
        <p>• Commercial transport/Multi jet<br>
        • Commuter/regional<br>
        • Cargo, including combination aircraft<br>
        • General aviation<br>
        • Business/ corporate aviation<br>
        • Military aviation<br>
        • Rotary wing (Helicopters)<br>
        • Other</p>
      </blockquote>
      <p>Learn these as a checklist against your own aerodrome. Which of the eight
      actually turn up? A regional turboprop and a wide-body transport present very
      different problems, and the "other" category is where the unusual aircraft in
      §2.6's closing list live.</p>

      <p class="caution">The manual's classification list is a teaching aid, not the
      regulatory category table. Do not confuse it with the ICAO Annex 14 Table 9-1
      aerodrome category you met in §1.1 — one describes the aircraft family, the
      other sets the level of protection the aerodrome must provide. Keep the two
      separate.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) that the eight-family list matches the ATO's approved TPM
        wording; (b) that the link between aircraft type and agent quantity is taught
        consistently with the current ICAO Annex 14 Chapter 9 and your aerodrome
        category; (c) that the aircraft families actually using your aerodrome are
        correct in the current AIP entry.
      </div>
    `
  },

  'aaff-c2-s2': {
    id: 'aaff-c2-s2',
    chapter: 2,
    order: 2,
    title: 'Light single-engine propeller aircraft',
    minutes: 15,
    sme: false,
    brief: 'Fabric-covered or light metal, 90–200 hp, up to 1 600 kg and up to 400 L of Avgas — what a light single brings to the scene.',
    source: 'Course manual p. 23 · Figure 12 (cited, not shipped)',
    points: [
      'Used for training, light reconnaissance and general aviation.',
      'Fuselage is of light metal construction or a metal frame with fabric covering.',
      'Powered by reciprocating engines of 90 to 200 horsepower and weigh up to 1 600 kg.',
      'Carry up to 400 L of aviation gasoline (Avgas).',
      'Fabric covering behaves differently from metal under fire and under forcible-entry tools — check the construction before cutting.',
      'A light aircraft is still an aircraft: the same caution in and around it applies (Chapter 2 introduction).'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 2 §2.1 and Figure 12, p. 23',
      'ICAO Annex 14 Volume I — Aerodromes, Table 9-1 (category is driven by the largest aircraft regularly using the aerodrome)',
      'Your aerodrome manual and AIP entry (general aviation types based at the aerodrome)'
    ],
    body: `
      <h3>The smallest category, still an aircraft</h3>
      <p>The manual's §2.1 is short <em>(p. 23)</em>:</p>
      <blockquote>
        <p>These are used for training, light reconnaissance and general aviation.</p>
        <p>The fuselage is of light metal construction or metal frame with fabric
        covering.</p>
        <p>They are powered by reciprocating engines of 90 to 200 horsepower and weigh
        up to 1600kg.</p>
        <p>They carry up 400L of aviation gasoline (Avgas)</p>
      </blockquote>
      <p>Four facts, three of them operational. The <strong>fuel</strong> is Avgas, not
      Jet A — that changes the vapour and ignition hazard. The <strong>fabric
      covering</strong> means the skin will not behave like sheet metal when the fire
      takes hold or when a tool goes through it. The <strong>low mass</strong> means the
      aircraft can be moved by the impact in ways a transport cannot.</p>

      <p class="caution">Figure 12 in the manual shows a Spitfire. That photograph is
      cited here but not reproduced in this build — its rights have not been
      confirmed. The teaching point does not depend on the photograph: the construction
      and fuel facts above are what matter.</p>

      <h3>What to carry forward</h3>
      <p>When the Duty Crew is told "light single, engine fire, Avgas", the classification
      tells you the likely fuel and the likely structure before you see the aircraft.
      It does not tell you the aircraft's condition. Approach with the caution the
      chapter demands, and confirm the actual type from the AIP or the pilot if you can.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the power, mass and fuel figures against the current manual and
        the ATO's approved TPM; (b) the forcible-entry implications of fabric-covered
        structure with the practical instructor — the manual does not spell them out,
        so do not invent a technique; (c) that Figure 12's rights status is checked
        before any image is added to this lesson.
      </div>
    `
  },

  'aaff-c2-s3': {
    id: 'aaff-c2-s3',
    chapter: 2,
    order: 3,
    title: 'Two- and four-engine propeller aircraft',
    minutes: 20,
    sme: false,
    brief: 'From air taxis to cargo transports — pressurisation, heavier structure, turboprops and the passenger/fuel figures the manual gives.',
    source: 'Course manual pp. 23–25 · Figures 13–15 (cited, not shipped)',
    points: [
      'Twin-engine propeller aircraft are used for training, reconnaissance, military transport, air evacuation and air taxis.',
      'Some are pressurised and built of heavier material, making forcible entry harder; some carry up to 60 passengers and up to 2 000 L of Jet A or Avgas.',
      'Aircraft with turbine engines are commonly called turboprops; the manual describes them as built to withstand high speed and pressurisation, with passenger loads from 5 to 150.',
      'Four-engine propeller aircraft serve commercial carriers, local and cross-country passenger and cargo services, and military passenger and cargo roles.',
      'Four-engine reciprocating aircraft are being replaced by three- and four-engine turbine-powered aircraft.',
      'The manual gives two different passenger-load ranges for propeller aircraft — confirm which applies to which type before teaching a number.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 2 §§2.2–2.3 and Figures 13–15, pp. 23–25',
      'ICAO Annex 14 Volume I — Aerodromes, Table 9-1',
      'Your aerodrome manual and AIP entry (turboprop and four-engine types using the aerodrome)'
    ],
    body: `
      <h3>Two-engine propeller aircraft</h3>
      <p>The manual's §2.2 <em>(p. 23)</em>:</p>
      <blockquote>
        <p>These are used for training, reconnaissance, military transportation, air
        evacuation, air taxi’s etc.</p>
        <p>Some are equipped for pressurized flying and are constructed of heavier
        materials, which is more resistant to forcible entry.</p>
        <p>Some have passenger loads of up to 60 persons.</p>
        <p>Some of these aircraft have new improved evacuation devices installed.</p>
        <p>They carry up to 2000L of aviation fuel ‘Jet A’ or Aviation gasoline (Avgas).</p>
      </blockquote>
      <p>Three things change from the light single: <strong>pressurisation</strong>
      (heavier structure, harder entry), <strong>passengers</strong> (an evacuation
      problem), and <strong>possible Jet A</strong> instead of Avgas. The mention of
      improved evacuation devices is a prompt to check the actual type in your fleet —
      you cannot learn every device from a manual, but you can know which ones to
      expect.</p>

      <h3>Turboprops</h3>
      <blockquote>
        <p>Aircraft equipped with the turbine engines are commonly called turboprops.</p>
        <p>These aircraft are constructed to withstand high speed and pressurization.</p>
        <p>Passenger loads from 5 to 150 persons.</p>
      </blockquote>
      <p class="caution">The manual gives "up to 60 persons" for some two-engine
      propeller aircraft and "5 to 150 persons" for turboprops in the same section.
      These are not necessarily contradictory — they describe different aircraft — but
      the section does not explain the distinction. Do not teach either number as a
      universal limit; ask the SME which types at your aerodrome the figures refer to.</p>

      <h3>Four-engine propeller aircraft</h3>
      <p>The manual's §2.3 <em>(p. 24)</em>:</p>
      <blockquote>
        <p>These are used for commercial carrier agencies, local and cross-
        country passengers and cargo services.</p>
        <p>They are also used by the military for passengers and cargo.</p>
        <p>The four-engine reciprocating powered aircraft are being replaced by
        the three and four engine turbine powered aircraft.</p>
      </blockquote>
      <p>The last sentence is the useful one: a four-engine <em>reciprocating</em>
      aircraft is increasingly a legacy type. If your aerodrome still sees one, it is
      worth a specific familiarisation visit — the crew may not meet it often enough
      to recognise its layout under stress.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the passenger-load and fuel figures and the distinction between
        them against the controlled manual and the ATO's TPM; (b) the turbine versus
        reciprocating descriptions for the types actually based at your aerodrome;
        (c) the rights status of Figures 13–15 before any image is added; (d) that the
        forcible-entry implications of pressurised structure are covered in the
        practical syllabus (Chapter 5), not invented here.
      </div>
    `
  },

  'aaff-c2-s4': {
    id: 'aaff-c2-s4',
    chapter: 2,
    order: 4,
    title: 'Military jet-powered aircraft',
    minutes: 20,
    sme: false,
    brief: 'Stronger than other aircraft by design — and the reason an ARFF crew must anticipate armaments, explosive ejection seats and liquid oxygen.',
    source: 'Course manual p. 26 · Figure 16 (cited, not shipped)',
    points: [
      'Types range from single-engine fighters to multi-engine transports; bombers serve a variety of functions.',
      'Extreme altitude, speed, instrumentation and armament demand a stronger aircraft than other types.',
      'ARFF should anticipate dealing with some type of armaments, explosive ejection seats and liquid oxygen.',
      'The manual names the hazards; it does not give procedures for them — defer to the AEP, the military liaison and the SME.',
      'A stronger structure changes forcible-entry and penetration expectations.',
      'Do not treat a military aircraft as a civil type with a different paint scheme.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 2 §2.4 and Figure 16, p. 26',
      'Your aerodrome emergency plan (military aircraft, armament and explosive hazards, liaison contacts)',
      'Military liaison / explosive ordnance procedures held by the aerodrome — obtain the current controlled version'
    ],
    body: `
      <h3>Why the manual flags this type</h3>
      <p>The manual's §2.4 <em>(p. 26)</em>:</p>
      <blockquote>
        <p>Types range from single engine fighters to multi engine transport.
        Bombers are used for a variety of functions.</p>
        <p>The extreme altitude, speed, instrumentation and armourment required by the
        military in the performance of these functions demands that the aircraft be
        stronger than other aircraft.</p>
        <p>ARFF should anticipate dealing with some type of armaments, explosive ejection
        seats, liquid oxygen etc.</p>
      </blockquote>
      <p>Read the last sentence as a <strong>hazard warning</strong>, not an instruction.
      The manual tells you what may be present. It does not tell you what to do about
      it, and this lesson will not invent a procedure.</p>

      <p class="caution">Safety-critical boundary: armaments, explosive ejection seats
      and liquid oxygen are specialist hazards. The response to them must come from
      your current AEP, the military liaison arrangements at your aerodrome and an SME
      who holds the controlled procedures. Do not teach a handling technique from this
      draft. If your aerodrome has no military liaison procedure, that is an open item
      to raise with the ATO — not something to fill in from a textbook.</p>

      <h3>The structural point you can use</h3>
      <p>The middle sentence is usable without special procedures: a military aircraft
      is built stronger than other aircraft because of the demands placed on it. That
      changes what you expect from forcible entry and from a crash. Bring the assumption
      to the familiarisation visit: look at the structure, the canopy and the ejection
      seat warning areas, and ask the liaison officer what the crew is trained to do.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the armament/ejection-seat/liquid-oxygen hazard list against the
        current AEP and military liaison procedures; (b) whether your ATO's TPM
        requires any response technique to be taught here, and supply the controlled
        wording — none is invented in this draft; (c) the rights status of Figure 16
        before any image is added; (d) the manual's spelling "armourment" is quoted
        verbatim and may need the ATO's preferred term.
      </div>
    `
  },

  'aaff-c2-s5': {
    id: 'aaff-c2-s5',
    chapter: 2,
    order: 5,
    title: 'Multi-engine jet-powered aircraft',
    minutes: 20,
    sme: false,
    brief: 'From business jets to the A380 — where magnesium and titanium sit, and why the metals matter to a responder.',
    source: 'Course manual p. 27 · Figures 17–18 (cited, not shipped)',
    points: [
      'Multi-engine jets range from small business aircraft to giant transports such as the Boeing 747 and Airbus A380.',
      'Weight, pressurisation and stress requirements call for extensive use of magnesium and titanium in structural members and the skin.',
      'The same metals are used in wheels, engine mountings, cover plates, landing gear and other points of stress or heat.',
      'The list of locations is more useful than the list of metals: it tells you where to expect the special-metal hazard.',
      'Chapter 3 covers the materials and their hazards in detail — this section only flags where to expect them.',
      'Do not infer a firefighting technique from a metal name; defer to the controlled procedures.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 2 §2.5 and Figures 17–18, p. 27',
      'Chapter 3 of the same manual — Aircraft Construction and Structural Materials',
      'ICAO Annex 14 Volume I — Aerodromes, Table 9-1'
    ],
    body: `
      <h3>The range</h3>
      <p>The manual's §2.5 <em>(p. 27)</em>:</p>
      <blockquote>
        <p>These range from small business aircraft to the giant transport such as
        Boeing 747 and Airbus A380.</p>
      </blockquote>
      <p>That range is the point. "Multi-engine jet" is not one size: the agent
      quantity and the evacuation task for a business jet and a wide-body differ
      enormously. Use the aerodrome category and the AIP, not the label alone.</p>

      <h3>Where the special metals are</h3>
      <blockquote>
        <p>The weight, pressurization and stress requirements for these aircraft
        call for the extensive use of magnesium and titanium both in the structural
        members and the skin of the aircraft.</p>
        <p>These metals are also used in the wheels, engine mountings, cover
        plates, landing gear and other points of stress or heat on the aircraft.</p>
      </blockquote>
      <p>The second sentence is the one to keep. Magnesium and titanium are not spread
      evenly through the aircraft: the manual puts them where the load and the heat
      are — wheels, engine mounts, cover plates, landing gear. When you are looking at
      an involved aircraft, those are the areas to flag to the SME and to the crew
      doing the entry.</p>

      <p class="caution">This section tells you <em>where</em> the materials are, not
      <em>how to fight a fire involving them</em>. The hazards and the correct agents
      belong to Chapter 3 of the manual and to your controlled procedures. Do not
      carry a rule of thumb from this paragraph into an incident.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the material locations against the current manual and the ATO's
        TPM; (b) that the treatment of magnesium and titanium in Chapter 3 matches the
        current controlled text — the 2021 manual must be checked before teaching;
        (c) the rights status of Figures 17–18 before any image is added.
      </div>
    `
  },

  'aaff-c2-s6': {
    id: 'aaff-c2-s6',
    chapter: 2,
    order: 6,
    title: 'Rotary-wing aircraft',
    minutes: 20,
    sme: false,
    brief: 'Helicopters collapse, trap occupants and burn — the structural and fuel facts that make them a distinct rescue problem.',
    source: 'Course manual pp. 28–29 · Figures 19–20 (cited, not shipped)',
    points: [
      'Rotary-wing aircraft range from small types to large transports carrying up to 50 passengers.',
      'They have vertical take-off and landing ability.',
      'They are not built as strongly as fixed-wing aircraft, so an accident tends to collapse the structure and trap occupants.',
      'The probability of fire is great if a helicopter crashes.',
      'They may have piston or gas-turbine engines, with fuel capacities from 280 L to 4 000 L.',
      'Fuel tanks sit under the cargo floor and may have rubber bladders; auxiliary tanks may be inside the main cabin or outside the aircraft.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 2 §2.6 and Figures 19–20, pp. 28–29',
      'ICAO Annex 14 Volume I — Aerodromes, Table 9-1',
      'Your aerodrome manual and AIP entry (helicopter types and heliport/helipad locations)'
    ],
    body: `
      <h3>Why helicopters get their own section</h3>
      <p>The manual's §2.6 <em>(p. 28)</em>:</p>
      <blockquote>
        <p>Rotary wing aircraft or helicopters can range from small to large transports
        capable carrying up to 50 passengers.</p>
        <p>It has a vertical takeoff and landing ability.</p>
        <p>Because they are not built as strong as fixed wing aircraft, if involved
        in an accident, they tend to collapse and trap the occupants.</p>
        <p>The probability of fire is great if a helicopter crashes.</p>
      </blockquote>
      <p>Four sentences, and every one of them changes the rescue plan. A collapse
      means <strong>entrapment</strong>; a high fire probability means you arrive
      expecting fire, not hoping to avoid it; vertical take-off means the aircraft can
      be put down in places a fixed-wing aircraft cannot reach.</p>

      <h3>The fuel is inside the cabin area</h3>
      <blockquote>
        <p>Helicopters may have piston engines or gas turbine with fuel
        capacities ranging from 280L to 4000L. The fuel tanks are situated
        under the cargo floor and may have rubber bladders, while auxiliary
        tanks may be either located inside the main cabin or to the outside
        of the aircraft.</p>
      </blockquote>
      <p>Under the cargo floor, with rubber bladders, and auxiliary tanks possibly
      inside the main cabin: the fuel is close to the people. That combination —
      collapse, fire probability and fuel in the occupied area — is why the manual
      treats rotary wing as a separate problem rather than a small fixed-wing one.</p>

      <p class="caution">The paragraph above describes where the manual says the tanks
      are. It does not give a rescue or extrication technique. Chapter 5 covers tools
      and Chapter 9 covers operations; use those controlled sections and the practical
      instructor for technique, not this classification lesson.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the passenger, fuel and tank-location figures against the current
        manual and your aerodrome's helicopter types; (b) the collapse and fire
        probability statements with the practical instructor so they are taught as
        risk factors, not as absolute predictions; (c) the rights status of Figures
        19–20 before any image is added.
      </div>
    `
  },

  'aaff-c2-s7': {
    id: 'aaff-c2-s7',
    chapter: 2,
    order: 7,
    title: 'Other aircraft you may meet',
    minutes: 15,
    sme: false,
    brief: 'Vintage, lighter-than-air, tilt-rotor, ultralight, experimental, agricultural, skydiver, aerobatic and medical-evacuation aircraft.',
    source: 'Course manual p. 29',
    points: [
      'Many airports are home to aircraft types not covered by the main categories.',
      'ARFF personnel must be familiar with the types in and around their airport.',
      'The manual lists: vintage, lighter-than-air (blimps or hot-air balloons), tilt-rotor, ultra-light, experimental/amateur, agricultural spraying, skydiver transport, aerobatics and medical evacuation aircraft.',
      'Unusual types are a familiarisation task: find out what is based at or regularly visits your aerodrome.',
      'A medical-evacuation aircraft may have oxygen and patient systems that change the interior hazard.',
      "Do not assume a type is harmless because it is small or unusual — apply the chapter's caution to all of them."
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 2 closing list, p. 29',
      'Your aerodrome manual and AIP entry (based aircraft and occasional visitors)',
      'Local aeroclub / operator liaison for unusual types using the aerodrome'
    ],
    body: `
      <h3>The "other" category is real</h3>
      <p>The manual closes the chapter with a warning and a list <em>(p. 29)</em>:</p>
      <blockquote>
        <p>Many airports are home to different types of aircraft or aviation type
        aircraft not mentioned in the categories above. ARFF personnel
        must be familiar with the type of aircraft in and around their airport.
        The following list includes some types of aircraft that might be part
        of any airport:</p>
        <p>• Vintage aircraft.<br>
        • Lighter than crafts (Blimps or Hot-Air balloons).<br>
        • Tilt-Rotor Aircraft.<br>
        • Ultra-light Aircraft.<br>
        • Experimental aircraft/Amateur aircraft.<br>
        • Agricultural spraying aircraft.<br>
        • Skydiver transport aircraft.<br>
        • Aerobatics aircraft.<br>
        • Medical evacuation aircraft.</p>
      </blockquote>
      <p>That list is not a set of procedures — it is a prompt. The one instruction in
      it is the important one: <strong>be familiar with the types at your airport</strong>.
      A vintage fabric-covered aircraft, a hot-air balloon and a medical-evacuation
      aircraft share almost nothing except the need to know what you are approaching.</p>

      <h3>Turn the list into a local exercise</h3>
      <p>Walk the list against your own aerodrome. Which of these actually appear?
      For each one that does, find out who operates it, where it is kept, and whether
      it carries anything unusual — oxygen in a medevac aircraft, chemicals in a
      spraying aircraft, a fabric structure in a vintage one. Record the answers in
      the station familiarisation file and check them when the fleet changes.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the list against the ATO's approved TPM wording; (b) which of
        these types actually use your aerodrome, from the AIP and operator liaison;
        (c) that any local hazard detail added to the station file is reviewed by the
        SME before it is taught as fact.
      </div>
    `
  }

});
