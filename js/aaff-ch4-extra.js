/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 4 — Aircraft Engines
   ============================================================================

   Loaded after programme-lessons.js. All lessons here are DRAFTS against
   AM RISK's own controlled course manual (AARFF Issue 1 – 2021), pp. 40–45.

   SAFETY-CRITICAL: the approach distances, blast velocity and engine heat
   persistence in §§4.7–4.9 are quoted verbatim and gated with SME checks.
   They are not operational authority until the ATO's controlled procedure
   confirms them. Figures 24–29 are cited but not shipped (rights unconfirmed).
   ========================================================================= */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c4-s1': {
    id: 'aaff-c4-s1',
    chapter: 4,
    order: 1,
    title: 'Engine types and methods of propulsion',
    minutes: 15,
    sme: false,
    brief: 'Reciprocating, gas turbine and rocket — the three propulsion families and what each one actually does to make thrust.',
    source: 'Course manual pp. 40–41',
    points: [
      'The manual names two basic aircraft engine types: the internal combustion reciprocating engine and the gas turbine or jet engine.',
      'The piston engine is a normal reciprocating engine, similar to an automobile engine.',
      'There are three basic types of jet engine; all take in air, expand it and exhaust it from the back.',
      'Rocket engines do not take in air — they use the expansion of burning liquids or solids out of the back for thrust.',
      'Rocket engines appear again in §4.10 as auxiliary/JATO engines, so treat this as the family overview.',
      'Knowing the family tells you what to expect at the intake and the exhaust before you approach.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 4 §§4.1–4.2, pp. 40–41',
      'Chapter 2 of the same manual (which aircraft carry which engines)',
      'Your ATO\'s controlled familiarisation material for aircraft types at your aerodrome'
    ],
    body: `
      <h3>The two basic types</h3>
      <p>The manual’s §4.1 is a single sentence <em>(p. 40)</em>:</p>
      <blockquote>
        <p>There are two basic types of engines that are used to power aircraft. They
        are the internal combustion reciprocating engine and the gas turbine or jet
        engine.</p>
      </blockquote>
      <p>Everything else in the chapter is a variation on these two, plus the rocket
      family that §4.2 introduces separately.</p>

      <h3>Three methods of propulsion</h3>
      <p>The manual’s §4.2 <em>(p. 40)</em>:</p>
      <blockquote>
        <p>The piston engine is a normal reciprocating engine similar to the
        automobile engine.</p>
        <p>There are three basic types of jet engines, they all take in air,
        expand it and exhaust it from the back.</p>
        <p>Rocket engines do not take in air, but they utilize the expansion of
        burning liquids or solids out the back to provide thrust.</p>
      </blockquote>
      <p>The distinction that matters to a responder is the <strong>air</strong>. A jet
      needs air in the front and pushes it out the back — hence the intake and blast
      hazards in §4.8. A rocket carries what it burns, so it does not depend on air in
      the same way. A piston engine drives a propeller — hence §4.9.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the engine-family descriptions against the current controlled
        manual and the ATO's TPM; (b) that the aircraft at your aerodrome are covered
        by the engine families taught here; (c) that the rocket material is taught
        consistently with §4.10 and your AEP.
      </div>
    `
  },

  'aaff-c4-s2': {
    id: 'aaff-c4-s2',
    chapter: 4,
    order: 2,
    title: 'Piston and reciprocating engines',
    minutes: 20,
    sme: false,
    brief: 'How a piston engine turns fuel into propeller thrust, why it carries an oil tank, and why its vibration creates a fire hazard.',
    source: 'Course manual pp. 40–41',
    points: [
      'The piston engine was the first basic means of propulsion; power goes through a reduction gear system to a propeller.',
      'It weighs less than an automobile engine and has no muffler.',
      'It uses large amounts of oil, requiring an oil tank next to the engine.',
      'Reciprocating engines cause vibration that damages connections, wiring and lines, producing a fire hazard.',
      'Method 1: air is mixed with fuel in the carburettor, burned in cylinders, and the expansion drives the pistons — geared to the propeller.',
      'Method 2: turbine wheels in the exhaust recover extra energy to boost propeller power through a gear system.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 4 §§4.3–4.4, pp. 40–41',
      'Chapter 2 §2.1 of the same manual (light single-engine propeller aircraft)',
      'Your ATO\'s controlled practical material for reciprocating-engine aircraft'
    ],
    body: `
      <h3>The engine and its hazards</h3>
      <p>The manual’s §4.3 <em>(p. 40)</em>:</p>
      <blockquote>
        <p>The piston engine was the first basic means of propulsion, it
        produces power, which is transmitted through a reduction gear
        system to a propeller.</p>
        <p>They weigh less than an automobile engine and do not have a
        muffler. They use large amounts of oil which in turn requires an oil
        tank next to the engine.</p>
        <p>Reciprocating engines cause vibrations which in turn cause
        damage to the connections, wiring and lines to produce a fire
        hazard.</p>
      </blockquote>
      <p>The last sentence is the one a responder uses. Vibration is not just a
      maintenance issue: it damages <strong>connections, wiring and lines</strong>, and
      damaged lines in an engine bay with an oil tank nearby are a fire source. When
      you look at a reciprocating-engine aircraft after an incident, the oil tank and
      the wiring are the areas the manual points you towards.</p>

      <h3>How it makes thrust</h3>
      <p>The manual gives two methods <em>(pp. 40–41)</em>:</p>
      <blockquote>
        <p><strong>Method 1</strong> — Air is taken into the carburetor and mixed with fuel.
        The mixture is burned in cylinders and the expansion forces the piston in each
        cylinder to move. This movement is geared to the propeller which pulls the
        aircraft through the air.</p>
        <p><strong>Method 2</strong> — This engine uses more than one method of delivering
        propulsive effort. Turbine wheels, which resemble windmills are placed in the
        exhaust of the piston engine. The exhaust gas hits turbine wheel blades and
        expands causing the wheel to turn, which in turn helps to rotate the crankshaft
        through a gear system. This extra energy boosts the propeller power.</p>
      </blockquote>
      <p>Method 2 is worth knowing because it looks like a jet at the exhaust but is
      still a piston engine driving a propeller. Do not assume the propulsion family
      from the shape of one exhaust part — look at what actually drives the propeller.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the engine descriptions and fire-hazard statement against the
        current controlled manual; (b) whether Method 2 needs a different name in the
        ATO's TPM; (c) that any fire-cause inference stays within the manual’s wording
        — no technique is invented here.
      </div>
    `
  },

  'aaff-c4-s3': {
    id: 'aaff-c4-s3',
    chapter: 4,
    order: 3,
    title: 'Jet engines',
    minutes: 20,
    sme: false,
    brief: 'Air in, compression, fuel, ignition, exhaust — the four gas-turbine types and the two uses of the power they produce.',
    source: 'Course manual pp. 41–42 · Figure 24 (cited, not shipped)',
    points: [
      'There are four types of gas turbine engine: turbojet, turbofan, turboprop and turboshaft.',
      'Air is drawn in through the front, compressed, mixed with fuel and ignited, then exhausted out the back.',
      'The power from rapid expansion drives the aircraft by high-speed exhaust gases, or drives a propeller or motor.',
      'Air is compressed and accelerated by rotating blades in the compressor section at the front.',
      'Some compressed air is bled off to pressurise and air-condition the cabin.',
      'Hot air can be ducted to the leading edge of the wing and engines to prevent ice accumulation.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 4 §4.5 and Figure 24, pp. 41–42',
      'Chapter 4 §4.8 of the same manual (blast danger area)',
      'Your ATO\'s controlled familiarisation material for jet aircraft at your aerodrome'
    ],
    body: `
      <h3>The four types and the cycle</h3>
      <p>The manual’s §4.5 <em>(p. 41)</em>:</p>
      <blockquote>
        <p>There are four types of gas turbine engines: turbojet, turbofan,
        turboprop and turboshaft.</p>
        <p>With jet engines air is drawn in through the front of the jet engine,
        where it gets compressed, mixed with fuel and ignited, and then
        exhausted out the back. The engine power is generated by the rapid
        expansion of the fuel/air mixture when ignited and is used for one
        of two purposes:</p>
        <p>To drive the aircraft by expelling high speed exhaust gases.</p>
        <p>To drive a propeller or motor.</p>
      </blockquote>
      <p>The sequence — <strong>intake, compression, fuel, ignition, exhaust</strong> —
      is the mental model for every gas turbine in the chapter. The four types differ
      in what they do with the power, not in the basic cycle.</p>

      <h3>The compressor and bled air</h3>
      <blockquote>
        <p>Air is drawn in into the compressor section at the front of the engine
        where it is compressed and accelerated by rotating blades.</p>
        <p>Some air is bled from the compressor section and used to
        pressurize and air condition the cabin and, when necessary, hot air
        can be ducted to the leading edge of the wing and engines to keep
        them from accumulating ice.</p>
      </blockquote>
      <p>That second sentence explains why a jet aircraft has more than one air system
      to consider. The same compressed air that feeds the engine also feeds the cabin
      and the anti-ice system — a point worth remembering when you are working near
      bleed-air ducts after an incident.</p>

      <p class="caution">Figure 24 in the manual shows the internal operation of a
      turboprop engine. It is cited but not shipped; its rights have not been
      confirmed. The text above carries the teaching point without it.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the four engine types and the cycle description against the
        current controlled manual; (b) the bleed-air explanation with the ATO's
        technical instructor; (c) the rights status of Figure 24 before any image is
        added.
      </div>
    `
  },

  'aaff-c4-s4': {
    id: 'aaff-c4-s4',
    chapter: 4,
    order: 4,
    title: 'Turbofan and turboprop engines',
    minutes: 25,
    sme: false,
    brief: 'The fan on a large jetliner, the prop on a turboprop — and the manual’s hard warning about the rear, residual heat and vapour ignition.',
    source: 'Course manual pp. 42–43 · Figures 25–26 (cited, not shipped)',
    points: [
      'Turbofan gas turbine engines are the most common on large jetliners; a large front fan increases total airflow and thrust.',
      'Turboprops are propellers driven by jet engines, with power taken from the jet exhaust through a gear reduction.',
      'The manual says turboprops develop undesirable thrust velocities like jet engines and should not be approached from the rear.',
      'After an accident the engine may continue to run if fuel or ignition is not shut off.',
      'The manual states turboprop engines retain enough heat to ignite spilled fuel for up to 20 minutes after shutdown.',
      'Engine rotation may draw in vapours from spilled fuel and ignite them.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 4 §§4.6–4.7 and Figures 25–26, pp. 42–43',
      'Chapter 4 §4.8 of the same manual (blast danger area)',
      'Your ATO\'s controlled procedure for engine shutdown and approach — obtain the current version'
    ],
    body: `
      <h3>Turbofan</h3>
      <p>The manual’s §4.6 <em>(p. 42)</em>:</p>
      <blockquote>
        <p>Turbofan gas turbine engine are most commonly found on a large
        jetliner today. It has a large fan in front of the engine. This fan helps
        increase the engines thrust by increasing the total airflow of the
        engine.</p>
      </blockquote>
      <p>The big fan at the front is the visual identifier. It also tells you where the
      intake hazard is — a large amount of air is being pulled in.</p>

      <h3>Turboprop — and the warning</h3>
      <p>The manual’s §4.7 <em>(pp. 42–43)</em>:</p>
      <blockquote>
        <p>Turboprops are propellers which are driven by jet engines. The
        power for turbo-driven propellers is from the jet exhaust system
        through a gear reduction.</p>
        <p>Turboprop engines develop undesirable thrust velocities like jet
        engines. Therefore, they should not be approached from the rear.
        After an accident the jet engine may continue to run if the fuel or
        ignition is not shut off. The turboprop engines retain enough heat to
        ignite spilled fuel for up to 20 minutes after shutdown. The rotation
        of the engine may draw in vapors from spilled fuel and ignite them.</p>
      </blockquote>
      <p>That paragraph is the operational heart of the chapter. Three separate
      hazards sit in it: <strong>rear thrust</strong>, <strong>residual heat that can
      ignite spilled fuel for up to 20 minutes</strong>, and <strong>vapour drawn into a
      turning engine</strong>. A turboprop looks less threatening than a jetliner engine
      because you can see the propeller, but the manual treats the rear as a jet-blast
      area.</p>

      <p class="caution">Safety-critical: the 20-minute heat-persistence figure and
      the "do not approach from the rear" instruction are quoted exactly from the 2021
      manual. They are not an operational rule until the SME confirms them against the
      ATO's current procedure. Never infer a safe approach time from this draft.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 20-minute figure, the rear-approach prohibition and the vapour
        ignition statement against the current controlled manual and ATO procedure;
        (b) the actual engine types at your aerodrome; (c) the rights status of Figures
        25–26 before any image is added.
      </div>
    `
  },

  'aaff-c4-s5': {
    id: 'aaff-c4-s5',
    chapter: 4,
    order: 5,
    title: 'Jet blast and intake danger areas',
    minutes: 25,
    sme: false,
    brief: 'Ear protection, superheated high-velocity exhaust, loose objects as missiles, a 30 ft exclusion and the rule to assume all engines are running.',
    source: 'Course manual pp. 43–45 · Figures 27–28 (cited, not shipped)',
    points: [
      'ARFF personnel working in and around jet aircraft must wear ear protection because of excessive noise.',
      'Jet exhaust or blast is superheated and may approach velocities of over 1 287 km/h.',
      'Loose objects on the ground become potential missiles and can be thrown a considerable distance.',
      'The manual says personnel should stay at least 30 feet away from the front and sides of the engine, and always avoid jet blast areas.',
      'With several aircraft operating, it is difficult to tell which engines are running — especially with ear protection — so assume all engines are working.',
      'Watch for objects that could be drawn into the engines — foreign object debris (FOD).'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 4 §4.8 and Figures 27–28, pp. 43–45',
      'Your ATO\'s controlled aircraft-approach and hearing-protection procedure',
      'Your aerodrome manual (engine-running areas and blast restrictions)'
    ],
    body: `
      <h3>Noise, heat and velocity</h3>
      <p>The manual’s §4.8 <em>(p. 43)</em>:</p>
      <blockquote>
        <p>When ARFF personnel work in and around jet aircraft they must
        wear ear protection because of the excessive noise that comes from
        jet engines. The jet engine exhaust or blast is superheated and may
        approach velocities of over 1287km/h.</p>
      </blockquote>
      <p>Ear protection is not comfort equipment: it is what makes the noise survivable
      and, as the manual later notes, it also makes it harder to hear which engine is
      running. That trade-off is why the visual rule below exists.</p>

      <h3>The 30 feet rule and missiles</h3>
      <blockquote>
        <p>The jet engine blast causes loose objects lying around on the
        ground to become potential missiles and be thrown a considerable
        distance. ARFF personnel should stay at least 30 feet away from
        the front and the sides of the engine. Therefore, one should always
        avoid jet blast areas.</p>
      </blockquote>
      <p class="caution">Safety-critical: the 30 feet distance and the 1 287 km/h
      figure are quoted verbatim from the 2021 manual. Do not treat them as the current
      approved exclusion zone until the SME confirms them against the ATO's controlled
      procedure and the aircraft manufacturer's data. Different engine types may
      require very different distances.</p>

      <h3>Assume every engine is running</h3>
      <blockquote>
        <p>When several jet aircraft are operating in an area it is difficult for
        personnel to distinguish which engines are operating and which
        ones are not especially if they are wearing ear protection, therefore
        personnel should assume that all the engines are working.</p>
        <p>Personnel working in and around jet aircraft must always be on the
        lookout for objects that could be drawn into the engines, this is
        called FOD or foreign objects debris.</p>
      </blockquote>
      <p>"Assume all engines are working" is a safe default precisely because hearing
      protection removes one of your senses. The second half — FOD — cuts the other
      way: it is not just the engine hurting you, it is your equipment being drawn into
      the engine.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 30 ft distance and blast velocity against the ATO's current
        controlled procedure and manufacturer data; (b) the hearing-protection policy
        and the "assume all engines running" rule; (c) the FOD control procedure at
        your aerodrome; (d) the rights status of Figures 27–28 before any image is added.
      </div>
    `
  },

  'aaff-c4-s6': {
    id: 'aaff-c4-s6',
    chapter: 4,
    order: 6,
    title: 'Propeller dangers',
    minutes: 15,
    sme: false,
    brief: 'A fast propeller is nearly invisible, the aircraft can move forward without warning, and the manual sets a 15 ft clearance.',
    source: 'Course manual p. 44',
    points: [
      'A propeller rotating at high speed is difficult to see.',
      'Personnel must be especially careful approaching a rotating propeller from the front because the aircraft could suddenly move forward without warning.',
      'The manual says personnel must remain at least 15 feet from propellers.',
      'The front is the dangerous side for both the propeller and unexpected aircraft movement.',
      'This rule applies to piston and turboprop aircraft alike (see §4.7).',
      'The 15 ft figure is safety-critical and needs SME confirmation against the current controlled procedure.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 4 §4.9, p. 44',
      'Your ATO\'s controlled aircraft-approach procedure',
      'Chapter 4 §4.7 of the same manual (turboprop rear-approach hazard)'
    ],
    body: `
      <h3>The warning, verbatim</h3>
      <p>The manual’s §4.9 <em>(p. 44)</em>:</p>
      <blockquote>
        <p>It is difficult to see a propeller when it is rotating at high speed.
        Personnel must be especially careful when approaching a rotating
        propeller from the front as the aircraft could suddenly move forward
        without warning. Personnel must remain at least 15 feet from
        propellers.</p>
      </blockquote>
      <p>Two hazards are packed into one sentence. The propeller itself is hard to see
      when turning. Separately, the aircraft can <strong>move forward without
      warning</strong> — so even a clear propeller arc is not a guarantee that the
      space in front of it is safe.</p>

      <p class="caution">Safety-critical: the 15 feet clearance is quoted exactly from
      the 2021 manual. Confirm it against the ATO's current controlled approach
      procedure before teaching or applying it. Do not assume the same clearance
      applies to every propeller type.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 15 ft clearance against the current ATO procedure and
        manufacturer data; (b) that the front-approach warning is taught consistently
        with the turboprop rear-approach warning in §4.7; (c) that any practical
        exercise uses the controlled approach route for the actual aircraft type.
      </div>
    `
  },

  'aaff-c4-s7': {
    id: 'aaff-c4-s7',
    chapter: 4,
    order: 7,
    title: 'Rocket engines and JATO',
    minutes: 20,
    sme: false,
    brief: 'Auxiliary rocket thrust, the manual’s instruction not to extinguish an ignited rocket engine, and hypergolic fuels that ignite on contact.',
    source: 'Course manual p. 45',
    points: [
      'Some civilian and military aircraft carry auxiliary rocket engines for standby thrust in emergencies or jet-assisted take-offs.',
      'If fire surrounds a rocket engine, the manual says extra caution is needed and no attempt should be made to extinguish the engine fire if it ignites.',
      'Rocket engines burn very intensely for a short period; ignition is caused by impulse rather than heat or fire.',
      'The marking “JATO” stands for “Jet Assisted Take Off”.',
      'Hypergolic mixtures are fuels and oxidisers that ignite on contact, without an ignition source.',
      'Hypergolic handling precautions are in §4.11 — full PPE and SCBA, because standard turnout clothing is not sufficient.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 4 §4.10 (Rocket Engines and Hypergolic Mixtures), p. 45',
      'Your aerodrome emergency plan (military aircraft and JATO hazards)',
      'Military liaison / hazardous-material procedures held by the aerodrome — current controlled version only'
    ],
    body: `
      <h3>Auxiliary rocket engines</h3>
      <p>The manual’s §4.10 (Rocket Engines) <em>(p. 45)</em>:</p>
      <blockquote>
        <p>Some civilian and military aircraft are equipped with auxiliary rocket
        engines to provide standby thrust for emergencies of jet assisted
        take offs.</p>
        <p>If a fire surrounds the rocket engine, extra caution must be taken
        when approaching the area and no attempt should be made to
        extinguish the engine fire if they do ignite.</p>
        <p>They only burn very intensely for a short period of time. The ignition
        is caused by impulse rather than heat or fire. The rocket type engine
        bears the marking “JATO” which stands for “Jet Assisted Take Off”.</p>
      </blockquote>
      <p class="caution">Safety-critical: "no attempt should be made to extinguish the
      engine fire" is a quoted instruction, not a technique this lesson explains or
      extends. The manual gives no extinguishing method, and none is invented here.
      Confirm the current procedure with the AEP and the military liaison before any
      responder acts on a JATO incident.</p>

      <h3>Hypergolic mixtures</h3>
      <p>The manual has a second subsection also numbered §4.10 <em>(p. 45)</em>:</p>
      <blockquote>
        <p>The fuel which is used to propel missiles and rockets is called
        Hypergolic mixtures which is certain fuels and oxidizers which are
        mixed. Hypergolic fuels will ignite on contact without an ignition
        source.</p>
      </blockquote>
      <p>The teaching point is the absence of an ignition source. A spark is not needed:
      contact between the fuel and oxidiser is enough. That is why the PPE paragraph in
      §4.11 is so emphatic — standard firefighting clothing does not protect against
      these agents.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the JATO no-extinguishment instruction and the impulse-ignition
        statement against the current controlled manual and AEP; (b) the duplicate §4.10
        numbering with the ATO — this draft preserves the manual’s numbering but flags
        the error; (c) the hypergolic definition and §4.11 PPE against the current
        hazardous-material procedure. Do not infer an extinguishing technique.
      </div>
    `
  },

  'aaff-c4-s8': {
    id: 'aaff-c4-s8',
    chapter: 4,
    order: 8,
    title: 'Hypergolic precautions',
    minutes: 20,
    sme: false,
    brief: 'Full protection and SCBA against oxidiser and fuel fires — frostbite, poisoning and chemical burns, and why turnout gear is not enough.',
    source: 'Course manual p. 45',
    points: [
      'ARFF personnel should be fully protected and must use self-contained breathing apparatus when combating fires involving oxidisers and fuels.',
      'The manual names frostbite, poisoning and chemical burns as health hazards.',
      'Standard firefighting protective clothing is not sufficient against these agents.',
      'Hypergolic fuels ignite on contact without an ignition source (§4.10) — protection cannot depend on keeping away from sparks.',
      'This is a specialist hazardous-material problem; defer to the current AEP and qualified HazMat support.',
      'Do not infer a specific agent or technique from this section — the manual gives none.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 4 §4.11, p. 45',
      'Your aerodrome emergency plan (hazardous materials and specialist support)',
      'Your service\'s chemical-protective clothing and SCBA procedures — current controlled versions'
    ],
    body: `
      <h3>The manual’s requirement, verbatim</h3>
      <p>The manual’s §4.11 <em>(p. 45)</em>:</p>
      <blockquote>
        <p>ARFF personnel should be fully protected and must utilize self-
        contained breathing apparatus when combating fires involving
        oxidizers and fuels. A health hazard includes frostbite, poisoning
        and chemical burns. The standard firefighting protective clothing is
        not sufficient enough against these types of agents.</p>
      </blockquote>
      <p>Three health hazards in one short sentence — <strong>frostbite, poisoning and
      chemical burns</strong> — and an explicit statement that standard turnout gear is
      not enough. That combination tells you this is not a normal aircraft fire.</p>

      <p class="caution">Safety-critical boundary: the manual states the protection
      requirement and the hazards but gives no agent, no distance and no tactic. Do not
      fill the gap from general knowledge. Hypergolic incidents belong to the current
      AEP, qualified hazardous-material support and the SME. This lesson is a
      recognition and hazard-awareness lesson only.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the PPE and SCBA requirement against the ATO's current controlled
        procedure; (b) what "fully protected" means in your service's chemical-protective
        clothing standard; (c) the named HazMat contacts and equipment in the AEP;
        (d) that this draft makes no claim to be an operational procedure.
      </div>
    `
  }

});
