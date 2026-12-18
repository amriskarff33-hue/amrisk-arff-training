/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 5 — Forcible Entry Tools
   ============================================================================

   Loaded after programme-lessons.js. All lessons here are DRAFTS against
   AM RISK's own controlled course manual (AARFF Issue 1 – 2021), pp. 46–56.

   SAFETY-CRITICAL: §5.10 contains a sentence whose wording appears
   contradictory in the controlled manual. It is quoted verbatim and flagged,
   NOT silently corrected. No tool technique is invented in these lessons.
   NFPA 403 and ICAO Doc 9137 Part 1 are CITED BY NAME ONLY — not reproduced.
   Figures 30–47 are cited but not shipped (rights unconfirmed).
   ========================================================================= */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c5-s1': {
    id: 'aaff-c5-s1',
    chapter: 5,
    order: 1,
    title: 'Tool categories, scene safety and stability',
    minutes: 25,
    sme: false,
    brief: 'Four tool categories, the fuel-spark rule before power tools, and the requirement to stabilise the aircraft before entry.',
    source: 'Course manual pp. 46–47',
    points: [
      'ARFF tools fall into four basic categories: cutting, prying, pushing/pulling and striking.',
      'Power tools need care at aircraft incidents because of large amounts of aviation fuel that could be leaking — sparks from rescue cutting blades can ignite leaking fuel.',
      'The accident scene must first be rendered safe before power equipment is used.',
      'Fuel leaks can be stopped with plugs, patches and other techniques; the battery must be disconnected to avoid sparks if wiring is cut.',
      'The aircraft must be stable before entry — it may move, shift or roll, injuring or trapping people and causing more fuel to leak.',
      'If an undercarriage might collapse, stabilise it before rescue work begins: cribbing blocks, pneumatic airbags, heavy timber or rescue rams.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 introduction and §5.1, pp. 46–47',
      'ICAO Airport Services Manual, Part 1 (Rescue and Fire Fighting) — cited by name only',
      'NFPA 403, Aircraft Rescue and Fire Fighting Services at Airports — cited by name only',
      'Your ATO\'s controlled forcible-entry and stabilisation procedure'
    ],
    body: `
      <h3>Four categories of tool</h3>
      <p>The chapter introduces its equipment by function <em>(p. 46)</em>:</p>
      <blockquote>
        <p>Various types of tools and equipment are used at aircraft
        incidents/accidents. These tools vary from the types of tools used for
        structural firefighting. In this chapter we will be discussing tools which are
        unique to aircraft rescue and firefighting procedures.</p>
        <p>There are four basic categories under which this equipment is
        classified: Cutting. Prying. Pushing/Pulling. Striking.</p>
      </blockquote>
      <p>Use the four categories as a checklist when you load or inspect the rescue
      kit. If you can cut but cannot pry, or push but cannot strike, the set is not
      complete for the job.</p>

      <h3>The rule before power tools</h3>
      <blockquote>
        <p>ARFF personnel must consider carefully before using power tools at
        aircraft incidents/accidents due to the large amounts of aviation fuel
        present which could be leaking. Sparks from rescue cutting blades can
        cause leaking fuel to ignite, therefore the accident scene must first be
        rendered safe before this type of equipment is used.</p>
        <p>Fuel leaks can be stopped by using plugs, patches and other techniques.
        ARFF personnel must ensure that the battery is disconnected to avoid
        sparks being created due to equipment which may cut any wiring.</p>
      </blockquote>
      <p class="caution">"Rendered safe" is a condition, not a feeling. The manual does
      not define who declares it or what checks are required. That must come from the
      ATO's controlled procedure and the incident commander — do not invent a check
      from this draft.</p>

      <h3>Stability before entry</h3>
      <p>The manual’s §5.1 <em>(p. 47)</em>:</p>
      <blockquote>
        <p>ARFF personnel must ensure that the aircraft is stable before trying
        gain entry to the aircraft. The aircraft may move, shift or roll as a
        result of operations which in turn could injure, trap passengers and
        rescue personnel as well as cause more fuel to leak.</p>
        <p>If ARFF suspect that an undercarriage of an aircraft might collapse
        during rescue work, it must first be stabilized before commencing
        rescue operations.</p>
        <p>There are many tools which can be used to stabilize an aircraft such
        as: Cribbing blocks. Pneumatic airbags. Heavy timber. Rescue rams etc.</p>
      </blockquote>
      <p>The ordering is absolute: <strong>stabilise, then enter</strong>. Every tool
      you use inside the aircraft transfers force to the structure, and a structure
      that is not stable turns your rescue into a second incident.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the four categories and the fuel-spark rule against the current
        controlled manual and ATO procedure; (b) who declares the scene "rendered
        safe" and what that requires in your AEP; (c) the stabilisation technique and
        equipment for the aircraft types at your aerodrome with the practical
        instructor — this lesson gives no technique; (d) that NFPA 403 and ICAO Doc
        9137 Part 1 are cited only, never reproduced here.
      </div>
    `
  },

  'aaff-c5-s2': {
    id: 'aaff-c5-s2',
    chapter: 5,
    order: 2,
    title: 'Training and safety in the hazard zone',
    minutes: 15,
    sme: false,
    brief: 'Competence must be trained and tested on a real aircraft where possible — and everyone in the hazard zone needs eye, ear, hand and respiratory protection.',
    source: 'Course manual p. 47',
    points: [
      'ARFF personnel must be trained and tested to be competent in the use of rescue equipment.',
      'Practical training should, as far as possible, involve an actual aircraft so firefighters learn the capabilities and limitations of the tools.',
      'All personnel in the hazard zone must wear protective clothing including eye, ear and hand protection.',
      'Aerospace composite materials require breathing apparatus to prevent inhaling dangerous fumes.',
      'Tool competence is a tested requirement, not just time spent watching a demonstration.',
      'The PPE rule follows Chapter 3’s composite hazard — the two chapters are meant to be read together.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §§5.2–5.3, p. 47',
      'Chapter 3 of the same manual — composite-material PPE requirements',
      'Your ATO\'s training and assessment records for rescue equipment'
    ],
    body: `
      <h3>Train and test on the real thing</h3>
      <p>The manual’s §5.2 <em>(p. 47)</em>:</p>
      <blockquote>
        <p>ARFF personnel must be trained and tested to be competent in the
        use of various types of rescue equipment. Practical training should
        far as possibly involve an actual aircraft so that fire fighters can
        learn the capabilities and limitations of these tools and equipment.</p>
      </blockquote>
      <p>Two requirements here: <strong>tested competence</strong> and <strong>an actual
      aircraft</strong> where possible. A tool you have only seen in a catalogue has
      unknown capabilities and limitations — and both matter when the fuselage is the
      thing you are cutting.</p>

      <h3>Hazard-zone PPE</h3>
      <p>The manual’s §5.3 <em>(p. 47)</em>:</p>
      <blockquote>
        <p>All personnel in the hazard zone must wear protective clothing,
        including eye and ear and hand protection. Aerospace materials
        (composite) require that ARFF should wear a breathing apparatus
        to prevent inhaling dangerous fumes.</p>
      </blockquote>
      <p>Eye, ear and hand protection cover the cutting and striking hazards in this
      chapter. Breathing apparatus is added when composite materials are involved —
      the same rule you met in Chapter 3 §3.4. Read the two sections together rather
      than treating this as a separate list.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the training/test requirement against the ATO's current training
        standard; (b) the hazard-zone PPE and breathing-apparatus trigger against the
        current controlled PPE procedure and Chapter 3; (c) that practical sessions
        use aircraft types actually available at your aerodrome.
      </div>
    `
  },

  'aaff-c5-s3': {
    id: 'aaff-c5-s3',
    chapter: 5,
    order: 3,
    title: 'Conventional tools, axes and hand tools',
    minutes: 20,
    sme: false,
    brief: 'The standard toolbox, the harness cutting device, and the hand tools that rely on human force at the working end.',
    source: 'Course manual pp. 48–50 · Figures 30–34 (cited, not shipped)',
    points: [
      'Conventional tools are used for both structural firefighting and aircraft rescue; ARFF personnel must plan to have the appropriate tools available.',
      'The manual cites NFPA 403 and the ICAO Airport Services Manual Part 1 for the types and amounts of tools carried on ARFF vehicles — cited by name only.',
      'A harness cutting device will be needed because ARFF personnel may have to cut passengers or crew loose.',
      'Axes can make holes to insert the tips of jaws of life; the manual lists handsaws, crowbars, rescue knives, pliers, screwdrivers, side-cutters, repair plugs, grab hooks, cable cutters, hammers, Halligan tool and flashlights.',
      'Hand tools rely on human force transmitted directly to the working end of the tool.',
      'A standard fire apparatus toolbox holds hand tools and accessories usable for rescue tasks.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §§5.4–5.6, pp. 48–50',
      'ICAO Airport Services Manual, Part 1 (Rescue and Fire Fighting) — cited by name only, not reproduced',
      'NFPA 403, Aircraft Rescue and Fire Fighting Services at Airports — cited by name only, not reproduced',
      'Your ARFF vehicle equipment manifest'
    ],
    body: `
      <h3>Plan the toolbox</h3>
      <p>The manual’s §5.4 <em>(p. 48)</em>:</p>
      <blockquote>
        <p>Conventional tools and equipment are used for both structural
        firefighting and aircraft rescue and firefighting. ARFF personnel
        must plan so that they have the appropriate tools and equipment
        available to perform forcible entry and rescue operations.</p>
        <p>This equipment must be available to carry out the various functions.
        NFPA 403, Aircraft Rescue and Fire Fighting Services at Airports,
        and ICAO Airport Services Manual, Part 1, Rescue and Fire
        Fighting specifies the types and amounts of tools to be carried on
        ARFF vehicles. ARFF personnel may have to cut passengers or
        crew loose, therefore a harness cutting device will be needed.</p>
      </blockquote>
      <p class="caution">The two standards are <strong>cited by name only</strong>. Their
      content is not reproduced here and must be obtained from the controlled copies.
      Never treat this lesson as a substitute for the equipment manifest your ATO
      approves.</p>

      <h3>Axes and the hand-tool list</h3>
      <p>The manual’s §5.5 <em>(p. 49)</em>:</p>
      <blockquote>
        <p>There is a wide variety of axes that can be used for firefighting and rescue
        work. It can be used to make holes to insert the tips for the jaws of life etc.</p>
        <p>Handsaws, Crowbars, Rescue knives, Pliers, Screwdrivers, Side-cutters,
        Repair plugs, Grab Hooks, Cable Cutters, Set of Hammers, Halligon tool,
        Flashlights.</p>
      </blockquote>
      <p>Note the relationship the manual draws: the axe makes the hole that the jaws
      of life then use. Tools are a sequence, not a set of independent options — what
      you carry has to work together.</p>

      <h3>Hand tools</h3>
      <blockquote>
        <p>Hand tools can be defined as tools which rely on human force to
        transmit power directly to the working end of the tool.</p>
        <p>A standard fire apparatus toolbox commonly holds various hand
        tools and accessories that can be used for rescue related tasks.</p>
      </blockquote>
      <p>Human force is the defining feature. When power tools are ruled out by the
      fuel-spark hazard in §5.1, hand tools are what remain. That is why the ordinary
      toolbox matters at an aircraft incident.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the tool list and harness-cutting requirement against the current
        manual and your ATO-approved vehicle manifest; (b) the spelling "Halligon"
        against the ATO's preferred term; (c) that NFPA 403 and ICAO Doc 9137 Part 1
        are referenced only and current controlled copies are held; (d) the rights
        status of Figures 30–34 before any image is added.
      </div>
    `
  },

  'aaff-c5-s4': {
    id: 'aaff-c5-s4',
    chapter: 5,
    order: 4,
    title: 'Portable electrical equipment',
    minutes: 15,
    sme: false,
    brief: 'Generators for night work, and the saws and drills that come standard on air crash tenders.',
    source: 'Course manual pp. 50–51 · Figure 35 (cited, not shipped)',
    points: [
      'Generators are needed to provide enough lighting when an accident occurs at night.',
      'ARFF personnel should know how to set up and operate the equipment; it normally comes standard with air crash tenders.',
      'Portable electrical equipment includes circular saws, electrical or gasoline powered, used to cut away parts of the wreckage.',
      'Electric drills or battery-powered drills are used by ARFF personnel.',
      'Owning the generator is not enough — setup and operation are the trained skills.',
      'Use of powered cutting equipment remains subject to the fuel-spark rule in §5.1.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §5.7, pp. 50–51',
      'Chapter 5 §5.1 of the same manual (power tools and fuel vapour)',
      'Your ARFF vehicle equipment manifest and generator operating instructions'
    ],
    body: `
      <h3>Lighting first</h3>
      <p>The manual’s §5.7 <em>(p. 50)</em>:</p>
      <blockquote>
        <p>Generators are needed to provide enough lighting should an
        accident occur at night. ARFF personnel should know how to set
        up the equipment and how to operate it. This equipment normally
        comes standard with Air crash Tenders.</p>
      </blockquote>
      <p>The difference between having a generator and using one is the setup. Night
      is when you will need it, which is precisely when learning the setup is
      impractical. Practice it in daylight.</p>

      <h3>Cutting and drilling</h3>
      <blockquote>
        <p>Other portable electrical equipment such as circular saws, either
        electrical or gasoline powered can be used to cut away parts of the
        wreckage. Electric drills or drills powered by battery are used by
        ARFF personnel.</p>
      </blockquote>
      <p class="caution">These are power tools. The §5.1 rule still applies: the scene
      must first be rendered safe, because sparks from cutting blades can ignite
      leaking fuel. Light from a generator does not make the atmosphere safe.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the generator and tool descriptions against the current manual;
        (b) the actual equipment carried on your vehicles; (c) the operating
        instructions and the §5.1 fuel-spark rule in the ATO's controlled procedure;
        (d) the rights status of Figure 35 before any image is added.
      </div>
    `
  },

  'aaff-c5-s5': {
    id: 'aaff-c5-s5',
    chapter: 5,
    order: 5,
    title: 'Hydraulic tools and the Jaws of Life',
    minutes: 20,
    sme: false,
    brief: 'Spreading, lifting, pulling and tearing back fuselage skin — the manual’s most versatile extrication tool.',
    source: 'Course manual pp. 51–52 · Figures 36–39 (cited, not shipped)',
    points: [
      'The Jaws of Life can spread structural beams during extrication, lift wreckage off a victim and pull back a seat assembly or steering column.',
      'The manual calls it very versatile and highly recommended for airport fire departments.',
      'It can tear away fuselage skin and bulkheads to allow rapid access to pilot, crew and passengers.',
      'The figures show a portable hydraulic power unit, the Jaws, a hydraulic cutter and a set of rams.',
      'Tool choice follows the access problem: spread, lift, pull or cut, then reach the person.',
      'No operating technique is given here — the practical instructor supplies the controlled method.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §5.8.1 and Figures 36–39, pp. 51–52',
      'Your ATO\'s controlled extrication procedure',
      'Equipment manufacturer\'s operating manual for the hydraulic set in use at your aerodrome'
    ],
    body: `
      <h3>What the tool does</h3>
      <p>The manual’s §5.8.1 <em>(p. 51)</em>:</p>
      <blockquote>
        <p>The Jaws of Life can be used to spread structural beams of
        aircraft during extrication operations. It can be used to lift up
        parts of wreckage from a victim. It can also be used to pull
        back a seat assembly or steering column.</p>
        <p>The tool itself is very versatile and highly recommended for
        airport fire departments.</p>
        <p>The rescue tool can be used to tear away fuselage skin and
        bulkheads to allow rapid access to the pilot, crew and
        passengers.</p>
      </blockquote>
      <p>Four verbs define the tool's value: <strong>spread, lift, pull, tear</strong>.
      Each corresponds to a different part of an extrication problem. A beam pinning a
      victim needs spreading; wreckage on a victim needs lifting; a seat or column
      blocking access needs pulling; intact skin needs tearing.</p>

      <p class="caution">The manual lists capabilities, not techniques. Where you place
      the tool, in what order, and with what protection for the victim are practical
      skills taught by the ATO's instructor. They are not inferred from this lesson.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the capabilities listed against the current manual and the
        equipment at your aerodrome; (b) all operating techniques with the practical
        instructor; (c) the rights status of Figures 36–39 before any image is added.
      </div>
    `
  },

  'aaff-c5-s6': {
    id: 'aaff-c5-s6',
    chapter: 5,
    order: 6,
    title: 'Porta Power',
    minutes: 15,
    sme: false,
    brief: 'A hand-operated hydraulic unit that can lift up to twenty tons, with pressure controlled by careful pump strokes.',
    source: 'Course manual pp. 52–53 · Figure 40 (cited, not shipped)',
    points: [
      'Porta Power is hand operated and can spread and brace damaged material or lift up to twenty tons.',
      'The push, pull or lift force is supplied by a hand-operated hydraulic pump.',
      'Each 5 to 6 inch stroke of the pump handle increases the hydraulic pressure.',
      'By careful strokes, pressure can be controlled delicately to prevent or detect in time any shifting of wreckage that could injure a victim.',
      'The manual’s emphasis is control: the operator can feel and limit the force stroke by stroke.',
      'The twenty-ton figure and stroke length are quoted from the manual and need SME confirmation.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §5.9, pp. 52–53',
      'Chapter 5 §5.1 of the same manual (stability before rescue work)',
      'Equipment manufacturer\'s operating manual for the set in use at your aerodrome'
    ],
    body: `
      <h3>The manual’s description</h3>
      <p>The §5.9 text <em>(p. 52)</em>:</p>
      <blockquote>
        <p>This equipment is hand operated. It can be used to spread and
        brace damaged material or lift up to twenty tons. The force used to
        push, pull or lift is supplied by a hand operated hydraulic pump.</p>
        <p>Each 5 to 6-inch stroke of the pump handle increases the hydraulic
        pressure, this feature makes the unit effective.</p>
        <p>By careful strokes the pressure can be controlled delicately to
        prevent or detect in time any possible shifting of wreckage, which
        could injure a victim.</p>
      </blockquote>
      <p>The last sentence is why a hand-pumped tool earns its place beside powered
      rescue equipment. Every stroke is a small, deliberate increment, so the operator
      can watch the wreckage and stop if it starts to move. That connects directly to
      the stability rule in §5.1: control the force, and you control the risk of a
      further shift.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the twenty-ton capacity and 5–6 inch stroke against the current
        manual and the actual equipment; (b) the operating technique with the
        practical instructor; (c) the rights status of Figure 40 before any image is
        added.
      </div>
    `
  },

  'aaff-c5-s7': {
    id: 'aaff-c5-s7',
    chapter: 5,
    order: 7,
    title: 'Pneumatic air chisel',
    minutes: 15,
    sme: false,
    brief: 'Thousands of short impacts per minute from a breathing-apparatus or brake-system air supply — and a sentence in the manual that needs SME clarification.',
    source: 'Course manual p. 53 · Figure 41 (cited, not shipped)',
    points: [
      'The pneumatic air chisel can carry out many aircraft rescue tasks efficiently.',
      'It is powered by compressed air from a breathing apparatus or brake system.',
      'It cuts by applying thousands of short-distance impacts per minute against metal.',
      'The manual states the impacts do not produce sparks — but the following clause about combustible materials is ambiguous and must not be reinterpreted.',
      'Different heads are available for different needs and are easily replaceable.',
      'Any use near spilled fuel must follow the current controlled procedure, not a reading of this sentence.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §5.10, p. 53',
      'Your ATO\'s controlled procedure for tools near flammable vapour',
      'Chapter 5 §5.1 of the same manual (render the scene safe before power tools)'
    ],
    body: `
      <h3>How it is powered and how it cuts</h3>
      <p>The manual’s §5.10 <em>(p. 53)</em>:</p>
      <blockquote>
        <p>Many aircraft rescue tasks can be carried out efficiently with the
        pneumatic air chisel. The air chisel is powered by compressed air
        from a breathing apparatus or brake system.</p>
        <p>The air chisel cuts by applying thousands of short distance impacts
        per minute against a metal object.</p>
        <p>It is designed with different heads for different needs and are easily
        replaceable.</p>
      </blockquote>
      <p>Air supply, impact cutting, interchangeable heads. The practical advantage is
      that it does not need its own power source — it can run from a breathing
      apparatus or a vehicle brake system.</p>

      <h3>The sentence that needs clarification</h3>
      <p>The controlled manual reads <em>(p. 53)</em>:</p>
      <blockquote>
        <p>The impacts of the chisel head against metal does not produce sparks but
        should still be used where combustible materials such as spilled fuels are.</p>
      </blockquote>
      <p class="caution">This sentence is quoted verbatim. As written, "does not
      produce sparks but should still be used where ... spilled fuels are" reads
      contradictorily against the §5.1 rule that the scene must be rendered safe
      before power equipment is used. <strong>Do not silently correct it.</strong>
      Do not assume the tool is approved for use in a fuel-vapour atmosphere on the
      strength of this sentence. Ask the SME for the ATO's intended wording and the
      current controlled rule before this is taught operationally.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the exact intended meaning of the quoted sentence with the ATO —
        this is an open item, not a settled rule; (b) the no-spark claim against the
        manufacturer's data and the current controlled procedure; (c) the tool heads
        and air supply against your equipment; (d) the rights status of Figure 41
        before any image is added.
      </div>
    `
  },

  'aaff-c5-s8': {
    id: 'aaff-c5-s8',
    chapter: 5,
    order: 8,
    title: 'Saws',
    minutes: 20,
    sme: false,
    brief: 'Carbide-tipped and chain saws cut metal and concrete — but power saws are barred where flammable vapour is present or suspected.',
    source: 'Course manual pp. 53–54 · Figures 42–43 (cited, not shipped)',
    points: [
      'Gasoline-powered saws can be fitted with a carbide-tipped blade to cut metal or concrete.',
      'Chain saws are also useful and are fitted for cutting metal.',
      'Power saws must not be used where flammable liquid vapours are in the air or suspected, because of the possibility of sparks igniting the vapour.',
      'Personnel using power tools should wear protective clothing including face shield, coat, pants, gloves and boots.',
      'The prohibition is triggered by suspicion, not by a confirmed vapour reading.',
      'Combine this with §5.4 and §5.7 — the saw is one more power tool governed by the same fuel rule.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §5.11, pp. 53–54',
      'Chapter 5 §5.1 of the same manual (power tools and fuel vapour)',
      'Your ATO\'s controlled PPE and power-tool procedure'
    ],
    body: `
      <h3>The tools</h3>
      <p>The manual’s §5.11 <em>(p. 53)</em>:</p>
      <blockquote>
        <p>Gasoline powered saws are useful and can be fitted with a carbide
        tip blade to cut metal or concrete. Chain are also useful and are
        fitted with cutting especially for cutting metal.</p>
      </blockquote>
      <p>The wording is rough, but the capability is clear: metal and concrete with a
      carbide-tipped blade, and metal with a chain saw. Both are aggressive cutting
      tools, which is exactly why the next sentence exists.</p>

      <h3>The prohibition — quoted verbatim</h3>
      <blockquote>
        <p>Power saws must not be used in areas where flammable liquid
        vapors are in the air or suspected, because of the possibility of
        creating sparks that could ignite fuel vapors.</p>
        <p>Personnel using power tools should wear protective clothing,
        including face shields, coats, pants, gloves and boots.</p>
      </blockquote>
      <p class="caution">Note the word <strong>suspected</strong>. You do not need a
      confirmed vapour reading to stop using a power saw — suspicion is enough. That
      is a deliberately conservative rule and should be confirmed, not weakened, in
      the ATO's current procedure.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the vapour prohibition and PPE list against the current controlled
        manual and ATO procedure; (b) the intended wording of the first sentence, which
        is ungrammatical; (c) the saw types and blades actually carried at your
        aerodrome; (d) the rights status of Figures 42–43 before any image is added.
      </div>
    `
  },

  'aaff-c5-s9': {
    id: 'aaff-c5-s9',
    chapter: 5,
    order: 9,
    title: 'Lifting and pulling tools, chains and rope',
    minutes: 20,
    sme: false,
    brief: 'Winches, chains and rope — the equipment that moves wreckage, stabilises aircraft and creates barriers.',
    source: 'Course manual pp. 54–55 · Figures 44–45 (cited, not shipped)',
    points: [
      'Lifting tasks may be needed to free trapped victims or gain access to the interior.',
      'Some fire vehicles have winches that can move wreckage, stabilise an aircraft or component, or assist forcible entry such as pulling a door open.',
      'Chains are used with other devices or tools and come in various lengths; they can attach to the spreaders of a hydraulic rescue tool.',
      'Rope is used for pulling, stabilisation, moving tools and equipment, and creating barriers.',
      'These are force-multiplying tools — the §5.1 stability rule applies to every one of them.',
      'The four basic use categories in §5.1 cover these tools too.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §§5.12–5.14, pp. 54–55',
      'Chapter 5 §5.1 of the same manual (stability and scene safety)',
      'Your ARFF vehicle equipment manifest and rigging procedure'
    ],
    body: `
      <h3>Winches and other lifting tools</h3>
      <p>The manual’s §5.12 <em>(p. 54)</em>:</p>
      <blockquote>
        <p>Sometimes it is necessary to perform lifting tasks to free trapped
        victims or to gain access to the interior. Therefore, ARFF personnel
        should be familiar with all types of firefighting equipment that can
        perform these tasks.</p>
        <p>Some fire vehicles are mounted with winches which can be used to
        move a piece of wreckage to gain access to an area, to stabilize an
        aircraft or component or to assist with forcible entry, such as pulling
        a door open.</p>
      </blockquote>
      <p>A winch is not a rescue tool on its own — it is a force source that can move
      wreckage, hold an aircraft steady or simply pull a door. The task decides the
      use.</p>

      <h3>Chains</h3>
      <blockquote>
        <p>Chains are used in according with other devices or tools. They
        come in various lengths and can be attached to spreaders of a
        hydraulic rescue tool.</p>
      </blockquote>
      <p>Chains extend what another tool can do. They are an attachment, not a
      standalone solution.</p>

      <h3>Rope</h3>
      <blockquote>
        <p>Ropes are used in all fire departments for various tasks and
        applications. The primary uses include pulling, stabilization, moving
        of tools and equipment and creating barriers.</p>
      </blockquote>
      <p>Four uses: pull, stabilise, move, barrier. The last one matters at an aircraft
      incident where a cordon has to be established quickly (see Chapter 3 §3.6).</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the tool descriptions against the current manual; (b) all rigging
        and winch techniques with the practical instructor — none are given here;
        (c) the chains and rope carried at your aerodrome; (d) the rights status of
        Figures 44–45 before any image is added.
      </div>
    `
  },

  'aaff-c5-s10': {
    id: 'aaff-c5-s10',
    chapter: 5,
    order: 10,
    title: 'Air lifting bags and salvage covers',
    minutes: 20,
    sme: false,
    brief: 'High- and low-pressure bags that stack to lift enormous loads, and salvage sheets that cover sharp openings during removal.',
    source: 'Course manual p. 56 · Figures 46–47 (cited, not shipped)',
    points: [
      'Air lifting bags are used for rescue and stabilisation at aircraft accidents.',
      'They operate from a compressed air cylinder; the manual says working pressure does not exceed 1 400 kPa.',
      'Pressure is multiplied over every square inch of the bag, producing enough force to lift or displace enormous objects.',
      'There are low-pressure and high-pressure types, and they can be stacked when required.',
      'Salvage covers protect personnel and passengers from sharp openings during removal.',
      'The 1 400 kPa figure is quoted from the manual and needs SME confirmation against the current equipment.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 5 §§5.15–5.16, p. 56',
      'Chapter 5 §5.1 of the same manual (stability before entry)',
      'Equipment manufacturer\'s data for the lifting bags in use at your aerodrome'
    ],
    body: `
      <h3>Air lifting bags (Vetter bags)</h3>
      <p>The manual’s §5.15 <em>(p. 56)</em>:</p>
      <blockquote>
        <p>The air lifting bag is a much-needed device at aircraft accidents
        which can be easily applied for rescue and stabilizing applications.</p>
        <p>These bags operate by using a compressed air cylinder. The
        working pressure does not exceed 1400kpa, however the pressure
        is multiplied over every square inch of the bag, producing enough
        force to lift or displace enormous objects. There are two types of air
        lifting bags, low pressure and high pressure. They can be stacked
        on top of each other if so required.</p>
      </blockquote>
      <p>The key idea is area: a modest pressure spread over the whole bag face becomes
      a very large lifting force. That is what makes the bag useful and what makes it
      dangerous if it is used without training — it can move a load far more than you
      expect.</p>

      <h3>Salvage covers</h3>
      <p>The manual’s §5.16 <em>(p. 56)</em>:</p>
      <blockquote>
        <p>Salvage covers can be used to cover up openings which are sharp,
        in order to prevent injury to personnel and passengers when
        removing them from the aircraft.</p>
      </blockquote>
      <p>A simple control for a simple hazard. After the cutting and lifting comes the
      moment people are moved through the opening you made — covering the sharp edge
      is part of the rescue, not an afterthought.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 1 400 kPa figure and the two bag types against the current
        manual and the manufacturer's data for your equipment; (b) stacking and
        placement techniques with the practical instructor — none are described here;
        (c) the rights status of Figures 46–47 before any image is added.
      </div>
    `
  }

});
