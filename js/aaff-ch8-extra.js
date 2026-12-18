/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 8 — Extinguishing Agents
   ============================================================================

   Loaded after programme-lessons.js. All lessons here are DRAFTS against
   AM RISK's own controlled course manual (AARFF Issue 1 – 2021), pp. 77–99.

   ICAO BOUNDARY: §§8.3–8.4 and §8.17 of the manual reproduce ICAO Annex 14
   tables and performance criteria. Those tables, numbers and formulas are
   NOT reproduced here — they are CITED BY NAME ONLY. Use the controlled
   ICAO Annex 14 Volume I, Chapter 9 and Attachment A, and your aerodrome's
   approved category determination. The manual's own §§8.1–8.2 and 8.5–8.19
   are quoted verbatim with SME gates. Figures 68–75 are cited, not shipped.
   ========================================================================= */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c8-s1': {
    id: 'aaff-c8-s1',
    chapter: 8,
    order: 1,
    title: 'Conditions of flammability at a crash',
    minutes: 20,
    sme: false,
    brief: 'Impact damage, fuel mist and an easily ignited fireball — cover the saturated area with foam immediately.',
    source: 'Course manual p. 77',
    points: [
      'An aircraft crash damages components, including the fuel system; the presence of fuel and vapour makes this extremely dangerous.',
      'Sparks from friction, electrical short circuits or hot engine parts can prove fatal to passengers and ARFF personnel.',
      'Any aircraft accident or incident must be approached with extreme caution even if it is not burning.',
      'Fuel and fuel vapour mix quickly with air and form a mist; regardless of fuel type, this mist can ignite and produce a fireball.',
      'The manual says ARFF must immediately cover the saturated area with a foam blanket to contain fuel vapours.',
      'This is the chapter’s opening safety case: the fireball risk exists before flames are visible.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.1, p. 77',
      'Chapter 6 of the same manual (fuel characteristics and mist hazard)',
      'Your ATO’s controlled initial-attack procedure'
    ],
    body: `
      <h3>Approach with caution, even without fire</h3>
      <p>The manual's §8.1 <em>(p. 77)</em>:</p>
      <blockquote>
        <p>Should an aircraft crash, the impact of that aircraft damage certain
        components, of which the fuel system is one? This damage can be
        extremely dangerous because of the presence of fuel and fuel vapors.
        Any ignition source such as sparks caused by friction, electrical short circuits
        or hot engine parts can prove fatal to the passengers and ARFF personnel.
        Any aircraft accident/incident must be approached with extreme caution
        even if it is not burning.</p>
      </blockquote>
      <p>The clause "even if it is not burning" is the one to remember. Absence of
      flame is not absence of hazard — the mist may be there already.</p>

      <h3>The mist and the fireball</h3>
      <blockquote>
        <p>The fuel and the fuel vapors that are given off mix very quickly with the air
        and form a mist. Regardless of the type of fuel, this mist can be easily
        ignited and result in a fireball occurring. ARFF must immediately cover the
        saturated area with a foam blanket in order to contain any fuel vapors.</p>
      </blockquote>
      <p class="caution">The instruction to cover the saturated area with foam is
      quoted from the 2021 manual. How much foam, from which vehicle, and under what
      protection are controlled-procedure matters — confirm them with the SME and the
      practical instructor. This lesson does not invent an application technique.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the mist/fireball description against the current controlled
        manual; (b) that the initial-attack foam instruction matches the ATO's current
        procedure and Chapter 10; (c) that no expectation is created that crews apply
        foam before stabilising the aircraft (Chapter 5 §5.1) — reconcile the ordering
        with the practical instructor.
      </div>
    `
  },

  'aaff-c8-s2': {
    id: 'aaff-c8-s2',
    chapter: 8,
    order: 2,
    title: 'Agents and their application',
    minutes: 25,
    sme: false,
    brief: 'Two-dimensional and three-dimensional fires, flashback, metal fires, and what a good foam blanket must do.',
    source: 'Course manual pp. 77–78',
    points: [
      'ARFF personnel must know the agents on hand and their application; foam combats two-dimensional fires in hydrocarbon fuels.',
      'Primary agents applied in sufficient quantity are effective on flammable liquid fires; running fuel can create three-dimensional fires needing auxiliary agents such as dry powder for quick knockdown.',
      'Dry powder knocks down quickly but the fire still needs cooling to prevent flashback; some primary and auxiliary agents are incompatible.',
      'Fires involving magnesium and titanium require a combustible-metal extinguishing agent such as MET-L-X or Purple-K.',
      'Hydrocarbon burning is controlled by cooling and by a foam blanket that seals vapours from air and oxygen.',
      'A good blanket is a homogeneous mass of minute bubbles that resists wind, thermal draft, flame and hydrocarbon attack, reseals when disturbed, and flows around objects.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.2, pp. 77–78',
      'Chapter 3 of the same manual (magnesium and titanium in the airframe)',
      'Your ATO’s controlled agent-compatibility procedure'
    ],
    body: `
      <h3>Know what you carry</h3>
      <p>The manual's §8.2 <em>(p. 77)</em>:</p>
      <blockquote>
        <p>ARFF personnel must know the extinguishing agents that they have on
        hand as well as their application. Foam is used to combat two dimensional
        fires in hydrocarbon fuels such as gasoline, kerosene etc.</p>
        <p>If the primary agent is applied in enough quantities, they are effective in
        extinguishing flammable liquid fires. Sometimes three-dimensional fires
        occur where fuel flows away, this may require the use of auxiliary agents
        such as Dry Powder which has a quick knockdown, but the fire still requires
        to be cooled down to prevent a flashback.</p>
        <p>Some primary agents are not compatible with auxiliary agents and this can
        cause either one of the agents not to work effectively. The main drawback
        when using auxiliary agents is that it is prone to flashback.</p>
      </blockquote>
      <p>The shape of the fire decides the agent: <strong>two-dimensional pool → foam;
      three-dimensional running fuel → quick knockdown, then cooling</strong>. The
      compatibility warning is explicit — using the wrong pair can defeat both agents.</p>

      <h3>Metal fires</h3>
      <blockquote>
        <p>Fires that involve combustible materials such as magnesium and titanium
        must be extinguished using a combustible metal extinguishing agent such
        as MET-L-X or Purple –K.</p>
      </blockquote>
      <p class="caution">This is the only place the manual names a metal-fire agent.
      It is quoted, not expanded. Confirm availability, compatibility and the current
      controlled technique with the SME — Chapter 3 identifies where these metals sit,
      but does not authorise a cutting or extinguishing tactic.</p>

      <h3>What a foam blanket must do</h3>
      <blockquote>
        <p>The burning of hydrocarbons is controlled by cooling – excluding the blanket
        of foam which seals the volatile flammable vapors from access to air and
        oxygen.</p>
        <p>A good quality foam blanket should be a homogeneous mass of minute
        bubbles that will: resist disruption due to wind, thermal draft, flame and
        hydrocarbon attack. It is capable of resealing itself in the event of
        disturbance to the foam blanket. It must be able to flow around objects to
        gain access to and cover areas difficult to reach.</p>
        <p>It must be remembered that when foam is applied, it breaks down, and its
        water content vaporizes due to the heat and flames. As a result of the water
        loss through evaporation the foam must be continued to be applied to the
        burning surface in enough volumes.</p>
      </blockquote>
      <p>Foam is not a one-time application. Heat removes water from it, so the blanket
      has to be maintained. That is the reason for the manual's next concept: the
      practical critical area, where a fire-resistant blanket must be held long enough
      for rescue.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the agent descriptions and MET-L-X / Purple-K reference against
        the current manual and your ATO's agent list; (b) all agent compatibility and
        application techniques against the controlled procedure; (c) that the foam
        breakdown explanation is consistent with Chapter 8 §§8.5–8.12 of the current
        manual.
      </div>
    `
  },

  'aaff-c8-s3': {
    id: 'aaff-c8-s3',
    chapter: 8,
    order: 3,
    title: 'Practical critical area and agent quantity — ICAO reference only',
    minutes: 20,
    sme: false,
    brief: 'The manual’s §§8.3–8.4 reproduce ICAO Annex 14 category tables and formulas. The concept is explained here; the ICAO numbers are not reproduced.',
    source: 'Course manual pp. 78–88 · ICAO Annex 14 Volume I, Chapter 9 and Attachment A (cited, not reproduced)',
    points: [
      'The manual defines a practical critical area as the area around the fuselage that must be extinguished or controlled long enough for ARFF to rescue trapped or immobilised occupants.',
      'It states that large quantities of foam are needed to form a fire-resistant blanket in that area.',
      'The manual then reproduces ICAO aerodrome-category tables, agent-amount tables and critical-area calculations (Tables 8.3A–8.3D).',
      'Those ICAO tables, their numbers and formulas are NOT reproduced in this training app — consult the controlled ICAO Annex 14 Volume I and your aerodrome’s approved category determination.',
      'Your aerodrome category and vehicle agent quantities are controlled operational data — never derive them from this lesson.',
      'SME must confirm the current ICAO edition and the SACAA-approved category for your aerodrome.'
    ],
    refs: [
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (Rescue and Fire Fighting) and Attachment A — cited by name only, not reproduced',
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §§8.3–8.4, pp. 78–88',
      'Your aerodrome manual / AIP — approved RFF category and vehicle agent scale',
      'Current consolidated SA-CATS 139 — obtain from SACAA'
    ],
    body: `
      <h3>The concept the manual teaches</h3>
      <p>The manual's §8.2 <em>(p. 78)</em> defines the operational idea <em>(quoted)</em>:</p>
      <blockquote>
        <p>There is a specific area around the fuselage which must be extinguished or
        brought under control long enough for ARFF personnel to rescue trapped or
        immobilized occupants. This known as the Practical Critical Area. ARFF
        personnel must throw large quantities of foam to form a fire-resistant blanket.</p>
      </blockquote>
      <p>That is the teaching point you can take from this chapter: the aim is not to
      extinguish every flame everywhere. It is to hold a survivable area beside the
      fuselage long enough to get people out.</p>

      <h3>Why the tables are not copied here</h3>
      <p class="caution">Manual §§8.3–8.4 reproduce material from <strong>ICAO Annex 14
      Volume I, Chapter 9 and Attachment A</strong> — aerodrome categories, minimum
      usable amounts of extinguishing agents, critical-area dimensions and formulas.
      Those tables, numbers and formulas are deliberately <strong>not reproduced</strong>
      in this app. ICAO material is reference-only. Use your controlled copy of ICAO
      Annex 14 and the category determination approved for your aerodrome. Do not
      calculate a vehicle load or an response category from this lesson.</p>

      <p>The manual also includes examples that change category based on aircraft
      movements and fuselage width, and a reduction for all-cargo operations. Those are
      ICAO provisions. Ask the SME to teach them from the current controlled ICAO text
      and your aerodrome manual, not from a summary here.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the current ICAO edition and amendment state held by the ATO;
        (b) your aerodrome's approved RFF category and vehicle agent quantities from
        the aerodrome manual / AIP; (c) how the current consolidated SA-CATS 139
        applies — the copy held locally is a proposal and is not authority; (d) that no
        ICAO table or number is added to this lesson in a later edit.
      </div>
    `
  },

  'aaff-c8-s4': {
    id: 'aaff-c8-s4',
    chapter: 8,
    order: 4,
    title: 'Principal and complementary agents — ICAO reference only',
    minutes: 15,
    sme: false,
    brief: 'What principal and complementary agents do, and why your vehicle scale must come from controlled ICAO and aerodrome data.',
    source: 'Course manual pp. 82–85 · ICAO Annex 14 Volume I, Chapter 9 (cited, not reproduced)',
    points: [
      'The manual says both principal and complementary agents should normally be provided at an airport.',
      'Principal agents produce permanent control — several minutes or longer; complementary agents give rapid suppression but transient control during application.',
      'The manual names foam performance levels A, B and C and dry chemical powders as principal/complementary options.',
      'Its detailed agent-amount tables (Table 8.3C) and recalculation tables (Table 8.3D) are ICAO material — cited only, not reproduced here.',
      'Agent compatibility between dry chemical and foam must be checked from the controlled data.',
      'What is on your vehicles is determined by your aerodrome category — never by this lesson.'
    ],
    refs: [
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 — cited by name only, not reproduced',
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.3, pp. 82–85',
      'Your ARFF vehicle agent manifest and aerodrome manual'
    ],
    body: `
      <h3>The distinction that matters</h3>
      <p>The manual's §8.3 <em>(p. 82)</em> states the difference <em>(quoted)</em>:</p>
      <blockquote>
        <p>Both principal and complementary agents should normally be provided at an
        airport. Principal agents produce a permanent control, i.e., for a period of
        several minutes or longer. Complementary agents have rapid fire suppression
        capability but offer a “transient” control which is usually only available during
        application.</p>
      </blockquote>
      <p>That is the whole operational idea: <strong>permanent control versus control
      only while you are applying</strong>. It explains why a quick knockdown with a
      complementary agent is not the end of the job — you still need the principal
      agent to hold the fire.</p>

      <p class="caution">The manual's foam performance levels A/B/C, minimum agent
      quantities, discharge rates and substitution ratios come from ICAO Annex 14.
      They are <strong>cited, not reproduced</strong> in this app. Your vehicle's actual
      water, foam and dry-powder quantities are controlled by your aerodrome category
      and the approved manifest. Ask the SME for the current controlled values.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the principal/complementary distinction against the current
        controlled manual; (b) the foam performance levels and agent quantities from
        the current ICAO Annex 14 and your aerodrome manual; (c) the compatibility of
        the foam and dry chemical actually carried at your aerodrome; (d) that no ICAO
        table is reproduced in this lesson.
      </div>
    `
  },

  'aaff-c8-s5': {
    id: 'aaff-c8-s5',
    chapter: 8,
    order: 5,
    title: 'Supply, reserves and response time — ICAO reference only',
    minutes: 20,
    sme: false,
    brief: 'Reserve foam and complementary agent, full vehicle tanks and the operational response-time objective — cited, not copied from ICAO.',
    source: 'Course manual pp. 87–90 · ICAO Annex 14 Volume I, Chapter 9 (cited, not reproduced)',
    points: [
      'The manual sets out reserve supplies of foam concentrate and complementary agent for vehicle replenishment — these are ICAO provisions, cited only.',
      'It states that vehicle foam tanks must be kept full in operational service because partially filled tanks cause stability problems when cornering at speed.',
      'Protein foam concentrate with an air space above it can suffer sludging through oxidation and agitation; the system should be periodically discharged and washed through.',
      'The response-time objective in the manual is ICAO material — two minutes, not exceeding three minutes, under optimum conditions, cited only here.',
      'Low-visibility navigation aids, access routes and convoy guidance are also ICAO provisions — reference only.',
      'Your actual response times and vehicle readiness are controlled by your aerodrome manual and AEP.'
    ],
    refs: [
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 — cited by name only, not reproduced',
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.4 continuation, pp. 87–90',
      'Your aerodrome emergency plan and vehicle readiness procedure'
    ],
    body: `
      <h3>What the manual says about tank discipline</h3>
      <p>This part of §8.4 is operational guidance in the manual, quoted <em>(p. 88)</em>:</p>
      <blockquote>
        <p>Vehicle foam tanks must be kept full at all times when the vehicle is in
        operational service because partially filled tanks will create stability problems
        when the vehicle is cornering at speed. Furthermore, serious sludging problems
        can occur where protein foam is carried through oxidation and agitation if
        there is an air space above the surface of the foam. Where protein foam
        concentrates are used, the entire contents should be periodically discharged
        and the entire system washed through to ensure that the tank does not contain
        stale protein foam.</p>
      </blockquote>
      <p>Two separate reasons for a full tank: <strong>vehicle stability</strong> and
      <strong>foam condition</strong>. Both are crew-level concerns, not just workshop
      matters.</p>

      <h3>The ICAO material in this section</h3>
      <p class="caution">Reserve-supply quantities, the response-time objective and
      the low-visibility navigation provisions in §8.4 come from ICAO Annex 14 Volume I,
      Chapter 9. They are <strong>cited only</strong> — the numbers, percentages and
      times are not reproduced here. Your aerodrome manual and AEP set the actual
      response-time target and readiness requirements. Do not treat a number from this
      lesson as your service's standard.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the full-tank and protein-foam maintenance instructions against
        the current manual and your vehicle procedures; (b) current response-time and
        reserve requirements from the controlled ICAO text and aerodrome manual;
        (c) whether protein foam is still in use at your aerodrome; (d) that no ICAO
        numeric requirement has been copied into this lesson.
      </div>
    `
  },

  'aaff-c8-s6': {
    id: 'aaff-c8-s6',
    chapter: 8,
    order: 6,
    title: 'Foam principles and the foam tetrahedron',
    minutes: 20,
    sme: false,
    brief: 'Concentrate, proportioner, solution and finished foam — four terms that describe one chain.',
    source: 'Course manual p. 91 · Figure 69 (cited, not shipped)',
    points: [
      'Mechanical foams must be proportioned (mixed with water) and aerated (mixed with air) before use.',
      'Good foam requires concentrate, water, air and mechanical aeration blended at the correct ratio.',
      'Foam concentrate is the raw foam liquid as it comes from its storage container.',
      'A foam proportioner introduces concentrate into the water stream to make foam solution.',
      'Foam solution is concentrate and water before air is introduced; foam is the product after air is introduced.',
      'Figure 69 (the foam tetrahedron) is cited but not shipped.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.5, p. 91',
      'Your ATO’s controlled foam-system familiarisation material',
      'Foam concentrate manufacturer data for products in use at your aerodrome'
    ],
    body: `
      <h3>The four terms, verbatim</h3>
      <p>The manual's §8.5 <em>(p. 91)</em>:</p>
      <blockquote>
        <p>The mechanical foams used today must be proportioned (mixed with water)
        and aerated (mixed with air) before it can be used. To produce a good
        quality foam, the concentrate, water, air and the mechanical aeration must
        be present and blended to the correct ratio.</p>
        <p>Foam concentrate- This is the raw foam liquid as it comes in its storage
        containers before the introduction of water.</p>
        <p>Foam proportioner – The device that introduces foam concentrate into the
        water stream to make the foam solution.</p>
        <p>Foam solution – The mixture of foam concentrates and water before the
        introduction of air.</p>
        <p>Foam – The product after air has been introduced into the foam solution.</p>
      </blockquote>
      <p>Learn the chain in order: <strong>concentrate → solution (with water) → foam
      (with air)</strong>. If any stage is missing, what leaves the nozzle is not the
      foam you think you are applying.</p>

      <p>Figure 69 in the manual shows the foam tetrahedron — the four elements that
      must be present together. It is cited but not shipped; its rights have not been
      confirmed.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the four definitions against the current controlled manual and
        the ATO's glossary; (b) the foam system actually fitted to your vehicles;
        (c) the rights status of Figure 69 before any image is added.
      </div>
    `
  },

  'aaff-c8-s7': {
    id: 'aaff-c8-s7',
    chapter: 8,
    order: 7,
    title: 'Fuel classes, foam effectiveness and how foam works',
    minutes: 20,
    sme: false,
    brief: 'Separating, cooling and suppressing — and the manual’s class A/B wording, quoted verbatim and flagged for SME review.',
    source: 'Course manual pp. 91–93 · Figures 70–72 (cited, not shipped)',
    points: [
      'Aeration must produce enough uniform-sized bubbles to form a long-lasting effective blanket.',
      'The foam must match the fuel: the manual says a class A foam cannot be used on a class B fuel fire.',
      'The manual calls polar solvents (alcohol, acetone, lacquer thinners, ketones) class A fires — liquids miscible in water.',
      'It calls hydrocarbons (crude oil, fuel oil, gasoline, benzene, jet fuel) class B fires, suppressed because foam floats on water.',
      'Foam extinguishes by separating fuel from fire, cooling fuel and adjacent surfaces, and suppressing flammable vapour release.',
      'The manual’s class A/B wording should be checked against the ATO’s current glossary — it is quoted here, not reinterpreted.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §§8.5–8.6, pp. 91–93',
      'Your ATO’s controlled glossary and foam-product data',
      'ICAO Annex 14 Volume I — Chapter 9 (foam performance levels, cited only)'
    ],
    body: `
      <h3>Aeration and matching the foam to the fuel</h3>
      <p>The manual's §8.5 continuation <em>(p. 91)</em>:</p>
      <blockquote>
        <p>Aeration should produce enough bubbles to form an effective foam
        blanket. The proper aeration should produce uniform-sized bubbles
        to provide a long-lasting blanket.</p>
        <p>For the foam to be effective it must match the fuel to which it is
        applied. A class A foam cannot be used on a class B fuel fire.</p>
        <p>Class A fires are your polar solvents such as alcohol, acetone,
        lacquer thinners, ketones etc. These are liquids that are miscible in water.</p>
        <p>Class B fires are your hydrocarbons such as crude oil, fuel oil,
        gasoline, benzene, jet fuel etc. The foam is effective at suppressing
        the vapors because it floats on water.</p>
      </blockquote>
      <p class="caution">The class A / class B labels above are quoted exactly from the
      2021 manual. They may not match the terminology in the ATO's current glossary or
      in foam-product data sheets. Do not swap the labels or infer a different agent —
      ask the SME which nomenclature the current course uses and reconcile it with the
      product label before teaching.</p>

      <h3>Three ways foam works</h3>
      <p>The manual's §8.6 <em>(p. 92)</em>:</p>
      <blockquote>
        <p>Foam extinguishes or prevents fire by the following methods:</p>
        <p>Separating – Creating a barrier between the fuel and the fire.</p>
        <p>Cooling – Lowering the temperature of the fuel and adjacent surfaces.</p>
        <p>Suppressing – Preventing the release of flammable vapors and therefore reducing the possibility of reignition.</p>
      </blockquote>
      <p>Three verbs: <strong>separate, cool, suppress</strong>. Figures 70–72 in the
      manual illustrate the film ahead of the blanket and application to class B and
      class A fires. They are cited but not shipped.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the class A/B wording against the current controlled manual and
        the ATO's glossary — this is an open item; (b) the three mechanisms against the
        foam manufacturer's technical data; (c) the rights status of Figures 70–72
        before any image is added.
      </div>
    `
  },

  'aaff-c8-s8': {
    id: 'aaff-c8-s8',
    chapter: 8,
    order: 8,
    title: 'Proportioning and the induction method',
    minutes: 20,
    sme: false,
    brief: 'Correct percentage, matched flow rates, and the restricted-orifice inductor that draws concentrate into the stream.',
    source: 'Course manual pp. 93–94 · Figure 73 (cited, not shipped)',
    points: [
      'Proportioning is the mixing of water with foam concentrate to form a solution.',
      'Most foam concentrates can be mixed with fresh or salt water, but must be proportioned at the percentage for which they were designed.',
      'The percentage is marked on the container; using 6% foam at 3% produces very poor-quality foam.',
      'If the proportioner delivers 380 L/min, the branch or nozzle must also deliver 380 L/min or the foam will not proportion correctly.',
      'The induction method uses pressure energy: water through a restricted diameter creates a pressure differential that draws foam into the stream.',
      'Figure 73 (a typical in-line inductor) is cited but not shipped.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §§8.7–8.8, pp. 93–94',
      'Foam concentrate and proportioner manufacturer data for your vehicles',
      'Your ATO’s controlled foam-system check procedure'
    ],
    body: `
      <h3>Proportioning, verbatim</h3>
      <p>The manual's §8.7 <em>(p. 93)</em>:</p>
      <blockquote>
        <p>The term proportioning is used to describe the mixing of water with the
        foam concentrate to form a solution.</p>
        <p>Most foam concentrates can be mixed with fresh water or salt water. For the
        foam to be effective it must be proportioned correctly at the specific
        percentage for which it was designed.</p>
        <p>The percentage of the foam is clearly marked on the outside of the
        container. If the foam is not proportioned correctly such as trying to use 6%
        foam at 3% concentration will result in a very poor-quality foam.</p>
        <p>If the proportioner is designed to deliver (380 L/min) then the branch or
        nozzle must also deliver (380 L/min) or else the foam will not proportion
        correctly.</p>
      </blockquote>
      <p>The two rules are <strong>match the percentage on the container</strong> and
      <strong>match the nozzle to the proportioner</strong>. Either mismatch gives poor
      foam even when the vehicle appears to be working normally.</p>

      <h3>The induction method</h3>
      <p>The manual's §8.8 (Induction method) <em>(p. 93)</em>:</p>
      <blockquote>
        <p>The induction method of proportioning foam uses the pressure energy
        method in the stream of water to induct the foam concentrate into the fire
        stream.</p>
        <p>This is done by passing a stream of water through a device which called an
        inductor, which has a restricted diameter. Within the restricted area is a
        separate orifice. The pressure differential caused by the water going
        through the restricted area creates a suction or vacuum effect and draws
        the foam into the fire stream.</p>
      </blockquote>
      <p class="caution">The 6%/3% example and the 380 L/min figure are quoted from the
      2021 manual. Use the percentage and flow rating marked on the concentrate and
      equipment at your aerodrome — not these examples — when checking a proportioner.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the proportioning rules against current product data; (b) the
        equipment and flow ratings on your vehicles; (c) the duplicate §8.8 numbering
        in the manual (induction method and types of foam) with the ATO; (d) the rights
        status of Figure 73 before any image is added.
      </div>
    `
  },

  'aaff-c8-s9': {
    id: 'aaff-c8-s9',
    chapter: 8,
    order: 9,
    title: 'Chemical, high-expansion and protein foams',
    minutes: 20,
    sme: false,
    brief: 'Three older or specialist foam families — what they are made from and where the manual says they are used.',
    source: 'Course manual pp. 94–95',
    points: [
      'Chemical foam (fluoroprotein foam, FPF) uses carbon dioxide bubbles from a reaction between sodium bicarbonate and aluminium sulfate with a foam stabiliser.',
      'The manual says this type is no longer widely employed in aircraft firefighting.',
      'High-expansion synthetic foam is a blend of surfactants, stabilisers and freezing-point depressants with very low water content, minimising water damage and runoff.',
      'Its three applications in the manual are concealed spaces, fixed systems for industrial uses such as aircraft hangars, and class A fires.',
      'Protein foam concentrate is made by alkaline or acid hydrolysis of vegetable or animal proteins; salts are added for heat resistance and mechanical stability.',
      'Examples given are soybean and peanut meal, feather, blood, hoof, horn meal and fish scales.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §§8.8–8.10, pp. 94–95',
      'Foam manufacturer data for products in use at your aerodrome',
      'Your ATO’s controlled agent list'
    ],
    body: `
      <h3>Chemical foam (FPF)</h3>
      <p>The manual's §8.8 (Types of foam) <em>(p. 94)</em>:</p>
      <blockquote>
        <p>Chemical foam, in which the bubbles are filled with carbon dioxide gas, it is
        produced by the reaction of solutions of sodium bicarbonate and aluminium
        sulfate in the presence of a foam stabilizer.</p>
        <p>This type of foam is no longer widely employed in aircraft fire fighting
        operations.</p>
      </blockquote>

      <h3>High-expansion synthetic foam</h3>
      <p>The manual's §8.9 <em>(p. 94)</em>:</p>
      <blockquote>
        <p>Synthetic foam liquids are comprised of a blend of specialized synthetic
        surfactants, foam stabilizers and freezing point depressants.</p>
        <p>They have a very low water content, and they minimize water damage. The
        low water content is also useful when runoff is undesirable.</p>
        <p>High expansion foams have three basic applications: in concealed spaces
        such as basements, in coal mines, and in other subterranean spaces; in fixed
        extinguishing systems for specific industrial uses such as aircraft hangers;
        and in class A fire applications.</p>
      </blockquote>

      <h3>Protein-base foam</h3>
      <p>The manual's §8.10 <em>(p. 95)</em>:</p>
      <blockquote>
        <p>Protein foam liquid concentrates are manufactured by the alkaline or
        acid hydrolysis of either vegetable or animal proteins.</p>
        <p>Examples of vegetable proteins are soybean or peanut meal.</p>
        <p>Examples of animal proteins are feather meal, blood hoof, horn meal
        or fish scales.</p>
        <p>Salts are added during manufacture to provide heat resistance and
        mechanical stability to foam bubbles.</p>
      </blockquote>
      <p class="caution">These are identification paragraphs, not a selection guide.
      Which foam your service carries is a controlled decision based on your aircraft
      fleet, environmental rules and manufacturer data — not on this lesson.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the three foam descriptions against the current manual; (b) which
        of these types are actually held at your aerodrome; (c) the current
        environmental and product approvals for each foam in use; (d) the duplicate
        §8.8 numbering with the ATO.
      </div>
    `
  },

  'aaff-c8-s10': {
    id: 'aaff-c8-s10',
    chapter: 8,
    order: 10,
    title: 'Aqueous film forming foam (AFFF)',
    minutes: 20,
    sme: false,
    brief: 'The manual’s recommended agent for hydrocarbon fires — floats, spreads, suppresses vapour and self-seals.',
    source: 'Course manual p. 95',
    points: [
      'The manual says AFFF is extremely effective in ARFF applications and is the recommended extinguishing agent for hydrocarbon fuel fires.',
      'It is the most used foam at airports; synthetically produced from fluorochemical and hydrocarbon surfactants with high-boiling-point solvents, water and stabilisers.',
      'AFFF works with fresh, salt and brackish water.',
      'Its low specific gravity makes it float on hydrocarbon fuel; low viscosity lets it spread quickly into a vapour-suppressing blanket.',
      'A thin aqueous film floats on the fuel surface, prevents vapour escaping and is self-sealing when disturbed.',
      'It resists breakdown by dry chemical agents, allowing a combination of agents.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.11, p. 95',
      'AFFF manufacturer technical data and safety data sheet (current version)',
      'Your aerodrome foam approval and environmental controls'
    ],
    body: `
      <h3>Why the manual recommends it</h3>
      <p>The manual's §8.11 <em>(p. 95)</em>:</p>
      <blockquote>
        <p>This foam is extremely effective in ARFF applications. It is the
        recommended extinguishing agent for hydrocarbon fuel fires. It is the
        most used foam at airports. Aqueous film forming foam (AFFF) is a
        synthetically produced foam. It is manufactured from fluorochemical
        and hydrocarbon surfactants combined with high boiling point solvents
        and water with suitable foam stabilizers.</p>
      </blockquote>
      <blockquote>
        <p>AFFF can be used with fresh water, salt water and brackish water.
        AFFF has a very lower specific gravity than hydrocarbons fuels and
        that is why AFFF floats on the surface of fuels and because of its low
        viscosity, it quickly spreads across fuel surfaces to form a vapor
        suppressing blanket.</p>
        <p>When the foam is produced, it has a thin film of aqueous solution which
        floats on the surface of the fuel. This film prevents fuel vapors from
        escaping into the atmosphere and possibly igniting. This film is self-
        sealing when it is disturbed.</p>
        <p>It also tends to resist breakdown by dry chemical agents making it
        possible of an attack by a combination of agents.</p>
      </blockquote>
      <p>Four properties explain its place on ARFF vehicles: <strong>floats, spreads,
      seals vapour, tolerates dry chemical</strong>. The self-sealing film is the
      feature the manual emphasises — a disturbed blanket can recover.</p>

      <p class="caution">The manual's 2021 recommendation should be checked against
      current product approvals and your aerodrome's foam policy. Foam formulations
      and environmental controls change; use the data sheet and the controlled
      agent list for the product actually in your vehicles.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the AFFF description against the current manual and product data;
        (b) whether AFFF remains the approved foam at your aerodrome; (c) current
        environmental controls for foam use and runoff; (d) that no compatibility claim
        is extended beyond the manual's wording.
      </div>
    `
  },

  'aaff-c8-s11': {
    id: 'aaff-c8-s11',
    chapter: 8,
    order: 11,
    title: 'Applying foam',
    minutes: 15,
    sme: false,
    brief: 'Gentle application with a fully dispersed fog stream — a straight stream at close range splashes fuel and breaks the blanket.',
    source: 'Course manual pp. 95–96',
    points: [
      'The most effective application is gentle, obtained with a fully dispersed foam stream in a fog.',
      'A straight foam stream is generally limited to conditions where great distances must be reached.',
      'At close range a high-velocity stream splashes fuel over a wide area and disrupts an established foam blanket.',
      'The technique follows the foam principle: preserve the blanket so it can seal vapour.',
      'This section gives an application principle, not a nozzle drill — use the controlled practical procedure.',
      'Reinforces §8.2: foam must be continued in enough volume because heat breaks it down.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.12, pp. 95–96',
      'Your ATO controlled foam-application drill',
      'Nozzle and monitor manufacturer guidance for your vehicles'
    ],
    body: `
      <h3>The rule, verbatim</h3>
      <p>The manual's §8.12 <em>(p. 95)</em>:</p>
      <blockquote>
        <p>The most effective method of applying foam to a fire is by gentle
        application, which may be obtained by employing the fully dispersed
        foam stream in a fog.</p>
        <p>The use of the straight foam stream is generally limited to those
        conditions in which great distances must be obtained.</p>
        <p>At close range a high velocity stream splashes the fuel over a wide
        area and disrupts any established foam blanket.</p>
      </blockquote>
      <p>The principle is simple to state and hard to hold under stress: <strong>do not
      knock the blanket apart with your own stream</strong>. A high-velocity jet can make
      the fire bigger by spreading the fuel it was meant to cover.</p>

      <p class="caution">This section describes an application principle, not a nozzle
      technique. The distance, pattern and crew positions for your vehicles come from
      the ATO's controlled practical drill and the equipment guidance — not from this
      paragraph.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the gentle-application rule against the current manual; (b) the
        practical nozzle drill for each vehicle type with the instructor; (c) that the
        rule is consistent with §8.16 (conventional apparatus) and the current agent
        data.
      </div>
    `
  },

  'aaff-c8-s12': {
    id: 'aaff-c8-s12',
    chapter: 8,
    order: 12,
    title: 'Dry chemicals',
    minutes: 20,
    sme: false,
    brief: 'Fast knockdown, little residual seal — a complementary agent with a flashback warning.',
    source: 'Course manual p. 96',
    points: [
      'Dry chemical agents give very rapid flame reduction and extinguishment of flammable liquid fires when applied at an adequate rate.',
      'They have very little residual vapour-sealing property after control, so an ignition source can cause flashback.',
      'Dry powder is used for initial attack or quick knockdown, and for running, dripping, spraying or other three-dimensional flammable liquid fires.',
      'The manual stated method is to direct the stream at the base of the fire and sweep the nozzle back and forth until the fire is out.',
      'Dry powder is a complementary agent — it knocks down, but does not hold; a principal agent is still needed.',
      'Compatibility with the foam in use must be checked (§8.19).'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.13, p. 96',
      'Your ATO controlled dry-powder drill',
      'Dry chemical manufacturer data for powder carried at your aerodrome'
    ],
    body: `
      <h3>What it does and does not do</h3>
      <p>The manual's §8.13 <em>(p. 96)</em>:</p>
      <blockquote>
        <p>Dry chemical fire extinguishing agents are effective in obtaining very
        rapid flame reduction and extinguishment of flammable liquid fires
        when applied at an adequate rate.</p>
        <p>There is very little residual vapor sealing property after fire control or
        extinguishment has been obtained and in the presence of reignition
        source “FLASHBACK”</p>
        <p>Dry powder is used for an initial attack or quick knockdown of the fire
        in aircraft fire fighting and rescue operations or for running, dripping,
        spraying or other three-dimensional flammable liquid fires.</p>
        <p>The method to apply dry chemical powder to a burning fuel fire, is to
        direct the stream at the base of the fire and sweep the nozzle back
        and forth until the fire is out.</p>
      </blockquote>
      <p>The two halves of the paragraph are the lesson: <strong>rapid knockdown, no
      lasting seal</strong>. That is why §8.2 says a dry-powder attack still needs cooling
      to prevent flashback, and why the principal agent follows.</p>

      <p class="caution">The sweep technique is quoted from the 2021 manual. Practical
      application — rate, distance, nozzle and crew protection — is taught by the ATO's
      controlled drill, not by this text.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the dry-chemical description and flashback warning against the
        current manual; (b) the practical technique with the instructor; (c) the
        compatibility of your powder with your foam under §8.19; (d) the current
        discharge-rate requirement from controlled ICAO / aerodrome data.
      </div>
    `
  },

  'aaff-c8-s13': {
    id: 'aaff-c8-s13',
    chapter: 8,
    order: 13,
    title: 'Carbon dioxide',
    minutes: 15,
    sme: false,
    brief: 'Oxygen exclusion with a gas that dissipates quickly and leaves the fuel free to reignite.',
    source: 'Course manual p. 96',
    points: [
      'Carbon dioxide is colourless, non-flammable and almost odourless, about one and a half times heavier than air.',
      'It suppresses fire by reducing atmospheric oxygen below the percentage needed to support combustion.',
      'The gas dissipates rapidly and has no lengthy vapour-sealing property, so reignition remains possible with an ignition source.',
      'The manual says CO2 may be used in aircraft firefighting in combination with a vapor-securing agent.',
      'It is a complementary agent, not a replacement for a foam blanket.',
      'CO2 in an occupied space is a personnel hazard — defer to the controlled PPE and entry procedure.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.14, p. 96',
      'Your ATO controlled CO2 use and entry procedure',
      'CO2 safety data sheet (current version)'
    ],
    body: `
      <h3>The manual's description, verbatim</h3>
      <p>The §8.14 text <em>(p. 96)</em>:</p>
      <blockquote>
        <p>Carbon dioxide is colorless, non-flammable, and almost odorless gas,
        approximately one and a half times heavier than air.</p>
        <p>Fire suppression is accomplished by the exclusion of the oxygen in the
        atmosphere to below the percentage, which is required to support
        combustion.</p>
        <p>The gas is rapidly dissipated and has no lengthy vapor sealing
        property, so the fuel is always subject to reignition in the presence of
        an ignition source.</p>
        <p>In aircraft firefighting, carbon dioxide may be employed in combination
        with a vapor securing agent to achieve rapid flame reduction and
        extinguishment of fire.</p>
      </blockquote>
      <p>Read the third sentence as the limitation: <strong>CO2 knocks down but does not
      secure</strong>. The manual itself says to combine it with a vapour-securing agent.</p>

      <p class="caution">An atmosphere with reduced oxygen is a hazard to people as
      well as to fire. The manual gives no entry rule in this section — use the ATO's
      controlled procedure and SCBA requirements. Do not infer a safe entry time from
      this paragraph.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the CO2 description against the current manual; (b) the entry and
        PPE rule for CO2 discharge areas in the controlled procedure; (c) where CO2
        extinguishers are carried on your vehicles; (d) that no technique is inferred
        from this lesson.
      </div>
    `
  },

  'aaff-c8-s14': {
    id: 'aaff-c8-s14',
    chapter: 8,
    order: 14,
    title: 'Water and conventional apparatus',
    minutes: 20,
    sme: false,
    brief: 'Water alone is not the agent for large fuel fires — but fog can cool the fuselage and provide a heat shield.',
    source: 'Course manual pp. 96–97',
    points: [
      'Water is not generally considered suitable for large aircraft fuel fires without foam or surfactants.',
      'Successful use depends on correct application, moving burning fuel away from the aircraft, and cooling the fuselage to provide a heat shield.',
      'Water from conventional apparatus should be discharged from a 38 mm or 45 mm hose as high- or low-pressure fog.',
      'Straight streams should be avoided: they can accelerate burning and spread fire to other exposures, and use more water.',
      'Figure 74 (ICAO standard requirements for firefighting agents) is cited but not shipped.',
      'This section links the principal-agent chapter to the practical work in Chapter 10.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §§8.15–8.16, pp. 96–97',
      'Your ATO controlled hose and nozzle drills',
      'ICAO Annex 14 Volume I — Chapter 9 (agent requirements, cited only)'
    ],
    body: `
      <h3>Water's limited role</h3>
      <p>The manual's §8.15 <em>(p. 96)</em>:</p>
      <blockquote>
        <p>Water is not generally considered to be a suitable agent for use in
        combating large aircraft fuel fires without the addition or either foam or
        surfactants.</p>
        <p>The successful use of water may be attributed to: the correct method of
        application; the availability of water stream to move the burning fuel to
        an area sufficiently remote from the aircraft; its ability, when properly
        applied, to cool the aircraft fuselage and to provide a heat shield for
        personnel.</p>
      </blockquote>
      <p>The three legitimate uses are <strong>application technique, moving fuel away,
      and protecting the fuselage and crew</strong>. None of them is "extinguish the
      fuel fire with water alone".</p>

      <h3>Conventional apparatus</h3>
      <p>The manual's §8.16 <em>(p. 97)</em>:</p>
      <blockquote>
        <p>The water from a conventional apparatus should be discharged from
        a 38mm or 45mm hose as either a high- or low-pressure fog.</p>
        <p>Straight streams should be avoided, since their use frequently
        accelerates the burning of flammable liquids and spreads the fire to
        other exposures.</p>
        <p>A straight stream also requires more water and consideration should
        be given to the amount available/water supply.</p>
      </blockquote>
      <p class="caution">The 38 mm and 45 mm hose sizes and the fog preference are
      quoted from the 2021 manual. Confirm them against your vehicle equipment and the
      controlled nozzle drill. Figure 74 is an ICAO requirements figure and is cited
      but not shipped — ICAO tables are reference-only.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the water limitations and hose sizes against the current manual;
        (b) the fog/straight-stream rule with the practical instructor; (c) what your
        vehicles actually carry; (d) that no ICAO figure or table is reproduced here.
      </div>
    `
  },

  'aaff-c8-s15': {
    id: 'aaff-c8-s15',
    chapter: 8,
    order: 15,
    title: 'ICAO foam performance levels — reference only',
    minutes: 15,
    sme: false,
    brief: 'The manual names ICAO Levels A, B and C. These are certification criteria — cited by name, not reproduced.',
    source: 'Course manual p. 97 · ICAO Annex 14 Volume I (cited, not reproduced)',
    points: [
      'The manual lists ICAO Levels A, B and C as foam performance categories.',
      'Each level is defined by a certification test against a hydrocarbon fire under specified conditions, with its own application rate.',
      'The test fire sizes and application rates in the manual are ICAO specification values — NOT reproduced in this app.',
      'Foam selected for your aerodrome must meet the performance level required by your approved category and the controlled ICAO text.',
      'Foam performance claims come from certification data and the manufacturer, not from a classroom summary.',
      'Figure 74 is cited but not shipped; the controlled ICAO Annex 14 remains the source.'
    ],
    refs: [
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (foam performance levels) — cited by name only, not reproduced',
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §8.17, p. 97',
      'Foam concentrate certification data for products approved at your aerodrome'
    ],
    body: `
      <h3>What the manual covers</h3>
      <p>The manual's §8.17 <em>(p. 97)</em> names the three levels and describes each
      as a certification test: the foam concentrate, once proportioned correctly, must
      extinguish a hydrocarbon fire of a specified size within the given
      specifications and at a stated application rate.</p>

      <p class="caution">The test fire sizes and application rates are ICAO
      specification values reproduced in the manual. They are <strong>cited, not
      reproduced</strong> in this training app. Use the controlled copy of ICAO Annex 14
      Volume I and the certification data for the foam at your aerodrome. Do not derive
      a performance claim or a vehicle setting from this lesson.</p>

      <h3>Why it matters at the vehicle</h3>
      <p>The level your aerodrome needs depends on the approved RFF category. The
      concentrate you carry must match that level, be proportioned at its marked
      percentage (§8.7), and be compatible with the complementary agent (§8.19). That
      chain — category, foam level, proportioning, compatibility — is operational data
      held by your ATO and aerodrome, not by this draft.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the current ICAO edition and foam-performance requirements from
        the controlled Annex 14; (b) the performance level of the foam in use at your
        aerodrome and its certification data; (c) that no ICAO numeric criterion has
        been copied into this lesson; (d) the rights status of Figure 74 before any
        image is added.
      </div>
    `
  },

  'aaff-c8-s16': {
    id: 'aaff-c8-s16',
    chapter: 8,
    order: 16,
    title: 'Other agents and compatibility',
    minutes: 15,
    sme: false,
    brief: 'Dirt, sand and graphite as absorbents — and the warning that dry chemicals can break down some foams where heat is present.',
    source: 'Course manual p. 98',
    points: [
      'Other agents such as dirt, sand and graphite act as absorbents and lower the evaporation rate of flammable liquid fuels.',
      'The manual says they may be used when applicable or when other extinguishing agents are not available.',
      'Compatibility of dry chemicals with foams has been determined by laboratory and small-scale tests.',
      'The manual says tests have proven dry chemicals compatible with a wide variety of foaming agents, but they tend to break down certain foams where heat is present.',
      'This closes the chapter’s agent-compatibility thread from §8.2 and §8.10.',
      'Use the compatibility data for the actual products at your aerodrome — not a general rule.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 8 §§8.18–8.19, p. 98',
      'Manufacturer compatibility data for foam and dry chemical at your aerodrome',
      'Your ATO controlled agent-compatibility procedure'
    ],
    body: `
      <h3>Other agents</h3>
      <p>The manual's §8.18 <em>(p. 98)</em>:</p>
      <blockquote>
        <p>Other agents such as dirt, sand, graphite, etc which acts as
        absorbents, lower the evaporation rate of flammable liquid fuels
        and may be employed when applicable or when other extinguishing
        agents are not available.</p>
      </blockquote>
      <p>"When other extinguishing agents are not available" is a clear limit. These
      are fallback materials, not the primary plan.</p>

      <h3>Compatibility</h3>
      <p>The manual's §8.19 <em>(p. 98)</em>:</p>
      <blockquote>
        <p>The compatibility of dry chemicals and the various foam agents has
        been determined by several different laboratory and small-scale for
        test procedures.</p>
        <p>Tests have proven that dry chemicals are compatible with a wide
        variety or foaming agents. Dry chemicals tend to break down
        certain foams where heat is present.</p>
      </blockquote>
      <p class="caution">"A wide variety" is not "all". The manual itself warns of
      breakdown where heat is present. Check the compatibility data for the exact foam
      and dry powder carried at your aerodrome before combining agents — do not rely on
      this general statement in an incident.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the absorbent list and compatibility statements against the
        current manual; (b) the actual compatibility data for your foam and powder;
        (c) whether the ATO's procedure permits combined agent attack and under what
        conditions; (d) that this closes Chapter 8 without adding any unapproved
        technique.
      </div>
    `
  }

});
