/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 3
   Aircraft Construction and Structural Materials
   ============================================================================

   Loaded after programme-lessons.js. All lessons here are DRAFTS against
   AM RISK's own controlled course manual (AARFF Issue 1 – 2021), pp. 30–39.

   SAFETY-CRITICAL WARNING: §§3.4–3.6 contain PPE, temperature, exclusion-zone
   and decontamination instructions. They are quoted verbatim from the manual
   and gated with SME checks. No procedure in these lessons may be used as
   operational authority without the ATO's controlled procedure and SME
   sign-off. Figures 21–23 are cited but not shipped (rights not confirmed).
   ========================================================================= */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c3-s1': {
    id: 'aaff-c3-s1',
    chapter: 3,
    order: 1,
    title: 'Aircraft metals',
    minutes: 25,
    sme: false,
    brief: 'Aluminium, duralumin, steel, magnesium and titanium — where each sits in the airframe and what the manual says about heat and entry.',
    source: 'Course manual pp. 30–31 · Figure 21 (cited, not shipped)',
    points: [
      'Aluminium comprises 85% of aircraft construction; light and mouldable but does not withstand heat well (manual: melts at about 649 °C).',
      'Duralumin is used in skin sheets and pressed sections; easily penetrated, and heavy beam sections can be cut with an axe, metal saw or power tools.',
      'Steel is used in engine parts and landing gear, and for tubing in structural framing; stainless steel appears on skin surfaces at exhaust outlets.',
      'Steel is regarded as a fire hazard because it produces sparks when cut.',
      'Magnesium alloys are used in landing gears, wheels, engine mountings, brackets, crankcases and cover plates — difficult to ignite but violent and very difficult to extinguish once alight.',
      'Titanium reinforces skin against exhaust flame and heat, and is used in engine blades, APU enclosures and landing gear; also difficult to ignite and to extinguish.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §3.1, pp. 30–31',
      'Chapter 2 §2.5 of the same manual (where magnesium and titanium are found)',
      'Your ATO\'s controlled procedures for cutting, hot work and metal fires — obtain the current version'
    ],
    body: `
      <h3>The material decides the problem</h3>
      <p>The chapter opens with its purpose <em>(p. 30)</em>:</p>
      <blockquote>
        <p>ARFF personnel must have a thorough knowledge of aircraft construction to
        ensure safety in the type of materials used and the hazards thereof. The materials
        most commonly use are including Aluminium, Steel, magnesium, alclad, titanium,
        wood plastics and plywood.</p>
      </blockquote>
      <p>That is the whole logic of the chapter: know what the aircraft is made of, and
      you can anticipate both the hazard and the tool that will work.</p>

      <h3>Aluminium and duralumin</h3>
      <blockquote>
        <p>Duralumin is not particularly a fire hazard, but it will not withstand
        heat since it melts at very low temperatures approximately 649ºC.</p>
        <p>Duralumin can be easily penetrated, heavy beam sections can be
        cut with an axe, metal saw or power tools.</p>
        <p>Aluminium comprises of 85% of aircraft construction. It is the ideal
        material to be used not only because it is very light, but also since
        it can be molded into various shapes.</p>
        <p>The only disadvantage of aluminium is that it does not withstand heat very well
        and melts at very low temperatures (649ºC).</p>
      </blockquote>
      <p>The operational pair: aluminium dominates the airframe and loses strength in
      heat; duralumin is the skin and pressed-section form that can be cut. What looks
      like an intact structure after a fire may have lost its strength without visibly
      burning.</p>

      <h3>Steel</h3>
      <blockquote>
        <p>Steel is used for various parts in the engine and landing gear. It is
        also used for tubing in structural framing, whereas stainless steel is
        used on skin surfaces where exhaust outlets are.</p>
        <p>It is regarded as a fire hazard since is produces sparks when cut.</p>
      </blockquote>
      <p class="caution">Sparks when cut is an ignition hazard in a fuel-vapour
      atmosphere. The manual states the hazard but gives no cutting procedure. Ask the
      practical instructor for the controlled technique — do not infer one here.</p>

      <h3>Magnesium and titanium</h3>
      <blockquote>
        <p>Magnesium and magnesium alloys are strong and because of its
        strength and light weight are used for landing gears, wheels, engine
        mountings brackets, crankcase sections, cover plates and other
        engine parts.</p>
        <p>Magnesium and its alloys will not be used in places where forcible
        entry is required. Magnesium is difficult to ignite, however once
        ignited it burns violently and is very difficult to extinguish.</p>
        <p>Titanium is a metallic element used to reinforce the skin surfaces to
        protect them from impinging exhaust flames or heat.</p>
        <p>Titanium is used for internal engine parts such as blades, auxiliary
        power unit enclosures along with landing gears.</p>
        <p>Like magnesium, titanium is difficult to ignite and difficult to
        extinguish once it is burning.</p>
      </blockquote>
      <p>The useful teaching point is the list of <em>locations</em>: landing gear,
      wheels, engine mounts, crankcases, cover plates, APU enclosures. Those are the
      areas where the unusual-metal hazard is most likely to be found. The manual’s
      statement that magnesium is not used where entry is required is a design
      assumption — check it with the SME rather than relying on it to choose a cut.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 649 °C melt figure and the 85% aluminium figure against the
        current controlled manual and the ATO's TPM; (b) all cutting and hot-work
        techniques against the practical syllabus — none are given here; (c) the
        extinguishing agents for magnesium and titanium fires against the current
        controlled procedures and Chapter 8; (d) the rights status of Figure 21 before
        any image is added.
      </div>
    `
  },

  'aaff-c3-s2': {
    id: 'aaff-c3-s2',
    chapter: 3,
    order: 2,
    title: 'Composite materials in modern aircraft',
    minutes: 25,
    sme: false,
    brief: 'Composites are now half the structure of new-generation aircraft — safe when intact, hazardous when burned or broken.',
    source: 'Course manual pp. 32–33 · Figure 22 (cited, not shipped)',
    points: [
      'Lightweight composite / advanced aerospace materials are used in modern aircraft construction and the proportion is increasing.',
      'The manual credits the success of new-generation aircraft such as the Airbus A380 and Boeing 787 to composite materials.',
      'In their final design state these materials are generally considered safe, inert and biologically benign.',
      'Exposed to intense heat, fire, explosion or high-energy impact, they present unique hazards requiring timely and appropriate responses.',
      'Risk is driven mainly by the concentration of material present, across firefighting, investigation, recovery, clean-up and disposal.',
      'The manual calls for time on Mishap Risk Control and Mishap Response to protect ARFF personnel — see §§3.4–3.6.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §3.1 (composites), pp. 32–33',
      'Your ATO\'s controlled composite-mishap procedure and the aircraft manufacturer\'s emergency response data',
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (rescue and firefighting response planning)'
    ],
    body: `
      <h3>The structure has changed</h3>
      <p>The manual’s §3.1 composite section <em>(p. 32)</em>:</p>
      <blockquote>
        <p>Lightweight composite or advanced aerospace materials are used
        in modern aircraft construction. The percentage will increase as
        manufacturers develop more to incorporate its use.</p>
        <p>A host of lightweight composite materials, aerospace materials or
        manmade mineral fibres are being used towards the manufacturing
        of modern aircraft.</p>
        <p>Much of the success of NLA’s such as the Airbus A380 and the
        Boeing 787 is based on the use of composite materials.</p>
      </blockquote>
      <p>Figure 22 in the manual shows composites at roughly half of a new-generation
      airframe, with aluminium, titanium and steel making up the rest. The exact split
      is less important than the trend: <strong>the aircraft you respond to tomorrow
      will contain more composite than the one you trained on</strong>.</p>

      <h3>Intact versus damaged</h3>
      <blockquote>
        <p>In their final design state these materials are generally considered
        safe, inert, and biologically benign. However, when exposed to
        intense heat or damaged by fire, explosion, or high-energy impact,
        these materials can be characterised by unique hazards and
        concerns that require timely and appropriate responses.</p>
      </blockquote>
      <p>That is the key distinction for a responder. You do not fear an intact
      composite panel. You treat a burned, exploded or high-energy-impact damaged
      composite area as a different hazard, because the material's state has changed.</p>

      <h3>What drives the risk</h3>
      <blockquote>
        <p>In most cases, the concentration of the materials present drives the
        level of risk for the potential injection, inhalation, ingestion and
        absorption hazards. These guidelines address all phases of an
        aircraft mishap response, including firefighting, investigation,
        recovery, clean up and disposal.</p>
      </blockquote>
      <p>The four exposure routes are worth learning as a list: <strong>injection,
      inhalation, ingestion, absorption</strong>. And the phases run well past the fire —
      investigation, recovery, clean-up and disposal are where responders often have
      less protection and longer exposure. That is why §§3.4–3.6 matter as much as the
      extinguishment itself.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the composite proportion and aircraft examples against the
        current controlled manual; (b) that your ATO has a current composite-mishap
        procedure and that the aircraft types at your aerodrome have manufacturer
        emergency-response data available; (c) the rights status of Figure 22 before
        any image is added.
      </div>
    `
  },

  'aaff-c3-s3': {
    id: 'aaff-c3-s3',
    chapter: 3,
    order: 3,
    title: 'Definitions: composite, advanced composite, aerospace material',
    minutes: 20,
    sme: false,
    brief: 'Three terms that are often mixed up — and the manual’s warning that the distinction matters because the hazards differ.',
    source: 'Course manual pp. 33–34',
    points: [
      'A composite material is a physical combination of two or more materials — generally reinforcing fibres in a resin matrix, often laminated in several directions.',
      'A honeycomb core is often sandwiched between laminates; fibreglass (glass/epoxy, glass/polyester) is the manual’s example.',
      'Advanced composite material uses high-strength, high-stiffness fibres in a resin, with low weight, corrosion resistance and special thermal/electrical properties.',
      'Examples given: graphite/epoxy, boron/epoxy, aramid (Kevlar/epoxy) and quartz/cyanate ester.',
      'Advanced aerospace material is highly specialised — beryllium, depleted uranium and radar absorbent material are the manual’s examples.',
      'The manual insists on a clear distinction between advanced composites and advanced aerospace materials because their hazards are specific and different.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §§3.2.1–3.2.3, pp. 33–34',
      'Your ATO\'s controlled glossary — use its terms where they differ from this 2021 manual',
      'Manufacturer material data sheets for aircraft types at your aerodrome (qualified personnel only)'
    ],
    body: `
      <h3>Composite material</h3>
      <p>The manual’s definition <em>(p. 33)</em>:</p>
      <blockquote>
        <p>Is a physical combination of two or more materials, generally
        consisting of reinforcement and a “binder” or matrix material?</p>
        <p>Generally, the reinforcements, or load bearing elements, are
        fibres, while a resin forms the matrix to hold the fibres and fill
        the voids. Composite materials generally consist of
        laminates of several layers in varying directions.</p>
        <p>In many cases, a honeycomb core material is sandwiched
        between two of the laminates. Example of a composite is
        fibreglass and consists of glass/epoxy, glass/polyester.</p>
      </blockquote>
      <p>The first sentence ends with a question mark in the controlled manual — a
      typographical error. Read it as a definition. The structure to picture is
      <strong>fibres in resin, in layers, sometimes around a honeycomb core</strong>.</p>

      <h3>Advanced composite material</h3>
      <blockquote>
        <p>A composite material comprised of high-strength, high-
        stiffness reinforcement (i.e. fibres) in a matrix (i.e. resin) with
        properties that includes low weight, corrosion resistant,
        unique thermal properties and special electrical properties.</p>
        <p>Advanced composites are distinguished from traditional
        composites by their increased relative performance, cost,
        complexity and mishap hazard potential.</p>
      </blockquote>
      <p>Note the last phrase: <strong>mishap hazard potential</strong> is part of what
      makes a composite "advanced". The better the material performs in the air, the
      more careful the responder has to be when it is damaged.</p>

      <h3>Advanced aerospace material — a different category</h3>
      <blockquote>
        <p>Is a highly specialised material fulfilling unique aerospace
        construction, environment or performance requirements.</p>
        <p>Examples are: Beryllium, Depleted Uranium (DU), Radar
        Absorbent Material (RAM)</p>
        <p>It is essential that a clear distinction be made between
        Advanced Composites and Advanced Aerospace Materials
        because of several very specific and unique hazards and
        both of which are used in aircraft construction.</p>
      </blockquote>
      <p class="caution">Beryllium and depleted uranium are specialist hazards. The
      manual names them; it does not give handling procedures in this section. Those
      belong to §3.3 and §3.6 and to your controlled AEP. Do not build a response from
      the material name alone.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the three definitions and all examples against the current
        controlled manual and the ATO's glossary; (b) the typographical question mark
        in the first definition is treated as an error, not as uncertainty in the
        standard; (c) that the specialist-material hazards are covered by a current
        controlled procedure before any technique is taught.
      </div>
    `
  },

  'aaff-c3-s4': {
    id: 'aaff-c3-s4',
    chapter: 3,
    order: 4,
    title: 'Major issues in composite mishap response',
    minutes: 25,
    sme: false,
    brief: 'Nine issues the manual names — fibre dispersal, combined effects, exposure limits, contamination, clean-up, blood-borne pathogens, radiation and beryllium.',
    source: 'Course manual pp. 34–35',
    points: [
      'Fibre dispersal and re-dispersion covers mishap dynamics, response procedures and the suitability of hold-down (fixant) material.',
      'Synergistic material and combustion effects are the combined effects of multiple materials and varying damage extents.',
      'Concentrations and compatibility: exposure limits are not specifically defined, and equipment and agent compatibility issues exist.',
      'Adsorbed and absorbed pyrolysis and combustion products drive the toxin hazard.',
      'Site/equipment contamination and decontamination, plus clean-up and disposal complications, extend the problem well beyond the fire.',
      'The manual also names blood-borne pathogens (Hepatitis B and HIV via contaminated debris), radiation exposure from depleted uranium, and acute toxic exposure to beryllium oxide.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §§3.3.1–3.3.9, pp. 34–35',
      'Your ATO\'s controlled composite-mishap and hazardous-material procedures',
      'Medical / bioenvironmental support arrangements in your aerodrome emergency plan'
    ],
    body: `
      <h3>The nine issues, as the manual lists them</h3>
      <p>The manual introduces the list <em>(p. 34)</em>:</p>
      <blockquote>
        <p>The major issues currently affecting mishap response which involve
        Advanced Composites / Advanced Aerospace Materials (AC/AAM’s) are:</p>
      </blockquote>
      <blockquote>
        <p><strong>3.3.1 Fibre Dispersions and re-dispersion</strong> — Includes the
        mishap dynamics, effective response procedures and hold-down material (fixant)
        suitability.</p>
        <p><strong>3.3.2 Synergistic material and combustion effects</strong> — The
        combined effects of multiple materials and varying damage extents.</p>
        <p><strong>3.3.3 Concentrations and compatibility</strong> — Exposure limits are
        not specifically defined. Equipment, procedure &amp; fire suppression agent
        compatibility issues exist.</p>
        <p><strong>3.3.4 Adsorbed &amp; absorbed pyrolysis and combustion products</strong>
        — Impact and extent of the toxin hazard.</p>
      </blockquote>
      <blockquote>
        <p><strong>3.3.5 Site and equipment contamination &amp; decontamination</strong>
        — Procedures for effectively &amp; realistically addressing the hazards.</p>
        <p><strong>3.3.6 Clean-up &amp; disposal complications</strong> — Determine proper
        disposal methods and classifications of waste debris.</p>
        <p><strong>3.3.7 Blood borne pathogens</strong> — Examine the potential for
        Hepatitis B &amp; HIV transmission from injection by contaminated debris.</p>
        <p><strong>3.3.8 Radiation exposures effects</strong> — Evaluate extent &amp;
        results of potential exposures to Depleted Uranium and other radioactive AAM
        exposures.</p>
        <p><strong>3.3.9 Acute toxic exposures to beryllium oxide and other highly
        dangerous AAM’s</strong> — Evaluate protective measures and protective
        equipment.</p>
      </blockquote>

      <h3>What to take from the list</h3>
      <p>The nine issues are a <strong>scope statement</strong>, not a set of procedures.
      They tell you how wide the problem is: the fire, the fibres in the air, the
      equipment afterwards, the debris that is disposed of, and the medical follow-up
      for people exposed. §§3.4–3.6 turn a few of them into actions.</p>
      <p class="caution">Note §3.3.3: the manual says exposure limits are
      <strong>not specifically defined</strong>. That is an honest statement of
      uncertainty. Do not fill the gap with a number from memory or from another
      textbook. Where a limit is needed, the ATO's controlled procedure and a qualified
      bioenvironmental or industrial-hygiene specialist must supply it.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) all nine issues against the current controlled manual; (b)
        whether the ATO's current procedures add anything to this 2021 list; (c) that
        the medical, radiation and beryllium items have named contacts and procedures
        in the current AEP before any responder is taught to act on them.
      </div>
    `
  },

  'aaff-c3-s5': {
    id: 'aaff-c3-s5',
    chapter: 3,
    order: 5,
    title: 'PPE guidelines for composite mishaps',
    minutes: 25,
    sme: false,
    brief: 'Bunker or proximity suit and SCBA until the composite is extinguished and cooled below 300 °F / 149 °C — and why secondary exposure can be worse.',
    source: 'Course manual pp. 35–36 · Figure 23 (cited, not shipped)',
    points: [
      'Fire fighters are the primary response group to an AC/AAM mishap and are the most exposed — but also the best protected in all but the most extreme cases.',
      'All personnel in the immediate vicinity, and all personnel subject to the concentrated smoke plume, must wear bunker or proximity suits and SCBA.',
      'The manual’s release condition: composite fires completely extinguished and cooled to below 300 °F or 149 °C with no intense smouldering.',
      'Potential exposure may be more severe for secondary response groups because of longer duration and generally reduced protection.',
      'Exposure is minimal if PPE is properly used and mishap-response procedures are diligently followed.',
      'Figure 23 in the manual is a protection table; it is cited here but not shipped pending rights confirmation.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §3.4, pp. 35–36',
      'Your ATO\'s controlled PPE and respiratory-protection procedure',
      'Your aerodrome emergency plan (medical surveillance and exposure tracking)'
    ],
    body: `
      <h3>Who is protected, and who is not</h3>
      <p>The manual’s §3.4 <em>(p. 35)</em>:</p>
      <blockquote>
        <p>As the normal first responders, fire fighters are considered the
        primary response group to a mishap with AC/AAM’s and are
        therefore subjected to the greatest exposures from these materials;
        however, they are also the best protected in all but the most extreme
        cases.</p>
      </blockquote>
      <p>That is the paradox the section resolves: the people closest to the hazard
      often have the best kit. The danger grows for everyone who comes afterwards.</p>

      <h3>The PPE requirement — quoted verbatim</h3>
      <blockquote>
        <p>As such, all personnel in the immediate vicinity of an AC/AAM
        mishap, as well as all personnel subject to the concentrated smoke
        plume, must wear bunker or proximity suits and Self Contained
        Breathing Apparatus (SCBA) until the composite material fires have
        been completely extinguished and cooled to temperature of below
        300°F or 149°C with no intense smouldering.</p>
      </blockquote>
      <p class="caution">Safety-critical: the 300 °F / 149 °C figure and the "no
      intense smouldering" condition are quoted exactly from the 2021 manual. They are
      <strong>not</strong> an operational release criterion until the SME confirms them
      against the ATO's current controlled procedure. Do not use this lesson to decide
      when crews may remove SCBA.</p>

      <h3>Secondary exposure</h3>
      <blockquote>
        <p>It is important to note that the potential exposure to hazards
        associated with AC/AAM mishaps may be more severe towards
        secondary exposure groups, including all of the subsequent
        response operations, than for the initial firefighting activities
        because of the duration of exposure and generally reduced levels
        of protection.</p>
        <p>However, the hazard exposures are minimal if Personal Protective
        Equipment (PPE) is properly used and good mishap response
        procedures are diligently followed. All affected personnel need to
        know both the hazards and the proper response for effective mishap
        risk control.</p>
      </blockquote>
      <p>The practical lesson: the investigation, recovery and clean-up crews need
      the PPE conversation as much as the firefighters do. A long exposure at low
      concentration can beat a short exposure at high concentration.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 300 °F / 149 °C release condition and the PPE requirement
        against the ATO's current controlled procedure — this draft is not operational
        authority; (b) that bunker/proximity suit and SCBA standards match your
        service's current issue; (c) the protection table in Figure 23 against the
        current manual before any summary of it is taught; (d) that exposure tracking
        for secondary groups is in the AEP.
      </div>
    `
  },

  'aaff-c3-s6': {
    id: 'aaff-c3-s6',
    chapter: 3,
    order: 6,
    title: 'Initial assessment of a composite mishap',
    minutes: 25,
    sme: false,
    brief: 'The four questions the manual says must be answered immediately, then the site survey the first responder conducts.',
    source: 'Course manual pp. 36–37',
    points: [
      'Immediately after an AC/AAM mishap, assess whether these materials are involved, where they are and whether they are damaged.',
      'Identify who can provide information about the material type and content, and whether they can be reached.',
      'Consider how weather and local geography affect the response.',
      'The first responder conducts an initial site survey for fire/explosion/impact damage, loose or airborne fibres, wind and smoke plume, debris pattern and contamination routes.',
      'Establish control with a clear chain of command; if properly protected personnel are not present, avoid the site until they arrive.',
      'Evacuate exposed personnel and easily mobile critical equipment; keep unprotected personnel from assembling downwind.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §§3.5–3.6, pp. 36–37',
      'Your aerodrome emergency plan (initial response, chain of command and downwind exclusion)',
      'Your ATO\'s controlled composite-mishap procedure'
    ],
    body: `
      <h3>The four questions</h3>
      <p>The manual’s §3.5 <em>(p. 36)</em>:</p>
      <blockquote>
        <p>Immediately after a mishap involving AC/AAM’s, answering the
        following questions must assess the situation:</p>
        <p>Does the mishap scenario involve advanced composite / advanced
        aerospace materials?</p>
        <p>If yes, where are they located and are they damaged?</p>
        <p>Who can provide information about the type and content of these
        materials, and can they be reached for specific questions?</p>
        <p>How does the environment affect the situation? For example, does
        the weather impact the response, or does the local geography
        change the response strategy?</p>
      </blockquote>
      <p>These are a size-up. They do not replace the normal accident size-up — they
      add the composite-specific questions to it. The third one is often forgotten:
      knowing who can tell you what is in the aircraft is part of the assessment.</p>

      <h3>The initial site survey</h3>
      <p>The manual’s §3.6 <em>(p. 37)</em>:</p>
      <blockquote>
        <p>First responder(s) usually the fire fighters as far as On-Airport
        accidents are concerned, shall conduct an initial mishap site survey
        for:</p>
        <p>Signs of fire, explosion, or high-energy impact damaged AC/AAM’s</p>
        <p>Presence of loose/airborne fibres and particles</p>
        <p>Prevailing meteorological conditions/wind direction, including
        smoke plume assessment if any.</p>
        <p>Degree of site exposure to fire/impact/explosions</p>
        <p>Local/proximal equipment/asset damage and hazards, including the
        debris pattern</p>
        <p>Exposed personnel and environmental contamination routes</p>
      </blockquote>

      <h3>Control and exclusion</h3>
      <blockquote>
        <p>Establish control at the site with a clear and direct chain of
        command. If properly protected personnel are not present, avoid the
        mishap site until appropriately trained and properly equipped
        personnel arrive at the scene of the accident.</p>
        <p>Evacuate personnel from areas in the immediate vicinity of the
        mishap site affected by direct and dense fallout from the smoke
        plume, along with easily mobile and critical equipment.</p>
        <p>Restrict all unprotected personnel from assembling downwind of the
        mishap site.</p>
      </blockquote>
      <p class="caution">"Avoid the mishap site until properly equipped personnel
      arrive" is a significant instruction. It applies to commanders and bystanders as
      well as firefighters. Confirm the authority and wording in the current AEP before
      teaching it as a rule.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the four assessment questions and survey items against the
        current controlled manual and ATO TPM; (b) that your AEP names who has authority
        to establish control and who may enter; (c) the downwind exclusion and evacuation
        triggers against current local procedure; (d) that no handling technique has
        been inferred from this draft.
      </div>
    `
  },

  'aaff-c3-s7': {
    id: 'aaff-c3-s7',
    chapter: 3,
    order: 7,
    title: 'Responder actions and site control',
    minutes: 30,
    sme: false,
    brief: 'Fire control first, then composite precautions — cooling, hose and gear protection, cordons, helicopter limits and medical follow-up.',
    source: 'Course manual pp. 37–38',
    points: [
      'Normal firefighting procedures are followed initially; composite-specific precautions are implemented once fire control is established.',
      'Extinguish the fire and cool AC/AAMs below 300 °F / 149 °C, using a light water mist or foam once the major fire is out.',
      'Dry chemical can destroy some advanced composite materials — take care at small or isolated fires.',
      'Only firefighters with SCBA are authorised in the immediate vicinity until the fire chief declares the area safe.',
      'Avoid dragging hoses through debris; sharp composite debris cuts gear, boots and airlines.',
      'Cordon the site with a single entry/exit point; consult medical personnel for significant exposure and coordinate with the Incident Commander.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §3.6, pp. 37–38',
      'Your ATO\'s controlled firefighting and agent-compatibility procedure (Chapter 8 of the manual)',
      'Your aerodrome emergency plan (incident command, medical evaluation and aircraft operations limits)'
    ],
    body: `
      <h3>Fire control first</h3>
      <p>The manual’s sequence <em>(p. 37)</em>:</p>
      <blockquote>
        <p>Normal firefighting mishap response procedures should initially be
        followed. Once control of any fires is established, the special
        precautions associated with AC/AAM’s should be implemented.</p>
      </blockquote>
      <p>That ordering matters. The composite precautions are layered onto normal
      response; they do not replace extinguishment. Get control of the fire first,
      then apply the special controls.</p>

      <h3>Cooling and agent compatibility — quoted verbatim</h3>
      <blockquote>
        <p>Extinguish the fire and cool AC/AAM’s to below 300°F or 149°C.
        This can be accomplished by spraying a light water mist or foam on
        the affected materials once the major fire is extinguished.</p>
        <p>In some cases, fire suppression agent compatibility will be an issue,
        such as using a dry chemical fire suppressant, which can destroy
        some advanced composite materials. So, care should be taken
        especially when attending to small or isolated fires.</p>
      </blockquote>
      <p class="caution">Safety-critical: the temperature, the mist/foam method and
      the dry-chemical warning are quoted from the 2021 manual. Agent compatibility is
      a controlled procedure — confirm it against Chapter 8 of the current manual and
      the ATO's procedure before teaching or applying it.</p>

      <h3>Access, gear and cordon</h3>
      <blockquote>
        <p>Only fire fighters equipped with SCBA are authorised in the
        immediate vicinity of a burning/smouldering accident site until the
        fire chief declares the area safe.</p>
        <p>Avoid dragging fire hoses through accident debris or contaminated
        areas, as there is a high potential for abrasion and/or equipment
        contamination.</p>
        <p>Gear, including the bunker suits and water/airlines may be
        cut/perished by sharp and jagged AC debris. Boots are particularly
        prone to cuts and penetration where jagged and stiff AC debris is
        damaged.</p>
        <p>Cordon or rope off the accident site and establish a single entry/exit
        point. Only adequately dressed personnel must be permitted within
        the immediate accident site.</p>
      </blockquote>
      <p>The practical picture: the sharp debris attacks your boots and your hose, and
      the cordon is what stops unprotected people wandering in. Single entry/exit is
      also what makes decontamination enforceable (§3.8).</p>

      <h3>Aircraft operations, health and specialists</h3>
      <blockquote>
        <p>No helicopters are to be permitted within 500 feet AGL of the site
        and within 1000 feet horizontally.</p>
        <p>If personnel other than those at the accident site have been directly
        and significantly exposed to material and smoke hazards, consult
        medical personnel for evaluation and tracking.</p>
        <p>Coordinate with the On-Scene or Incident Commander to provide
        the necessary access to the accident site for more thorough survey
        and investigation. A bioenvironmental engineer can assist the IC.</p>
        <p>If possible, toxicology and area studies for dust, inhalable and
        respirable particles and fibres should be conducted by a qualified
        industrial hygienist or bioenvironmental expert as soon as
        practicable.</p>
      </blockquote>
      <p class="caution">The 500 ft AGL / 1 000 ft horizontal helicopter limits are
      quoted exactly. They are operational airspace restrictions — confirm them with
      the current AEP and ATC before teaching them as a limit at your aerodrome.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 300 °F / 149 °C condition, mist/foam method and dry-chemical
        warning against the current controlled manual and ATO procedure; (b) the
        helicopter distance/height limits with ATC and the AEP; (c) who may declare the
        area safe and who coordinates medical evaluation; (d) that this draft is not
        used as operational authority until signed off.
      </div>
    `
  },

  'aaff-c3-s8': {
    id: 'aaff-c3-s8',
    chapter: 3,
    order: 8,
    title: 'Decontamination and entry control',
    minutes: 25,
    sme: false,
    brief: 'Single-entry control point, decontamination on exit, no eating or drinking in the zones, and contaminated gear handled as waste.',
    source: 'Course manual p. 38',
    points: [
      'Personnel leaving the accident site should follow clearly defined decontamination procedures.',
      'Provide clean sites where personnel can dispose of PPE when their task is finished.',
      'No eating, drinking or smoking is permitted in the exclusion and contamination-reduction zones.',
      'Personnel must wash hands, forearms and face before eating, drinking or smoking.',
      'Contaminated protective clothing should be wrapped, sealed and disposed of at the designated area; footwear cleaned to prevent spread.',
      'Personnel should shower in cool water before going off duty; victims\' outer garments removed at the site to protect medical staff; MSDS available to qualified personnel.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §3.6 (SECP guidelines), p. 38',
      'Your aerodrome emergency plan (decontamination stations and waste disposal)',
      'Your service\'s PPE and hygiene procedures'
    ],
    body: `
      <h3>The single-entry control point</h3>
      <p>The manual introduces the final block with <em>(p. 38)</em>:</p>
      <blockquote>
        <p>Monitor entry/exit from the Single-Entry Control Point (SECP). The
        following guidelines apply:</p>
      </blockquote>
      <p>One way in, one way out — that is what makes the decontamination steps
      enforceable. If crews can leave wherever they like, the contamination follows
      them into the clean area.</p>

      <h3>The exit rules, quoted verbatim</h3>
      <blockquote>
        <p>When leaving the accident site personnel should follow clearly
        defined decontamination procedures.</p>
        <p>Clean sites where personnel can dispose of PPE when finished with
        their tasks at the accident site.</p>
        <p>No eating, drinking or smoking is permitted within the exclusion and
        contamination reduction zones.</p>
        <p>Personnel must be advised to wash hands, forearms and face prior
        to eating, drinking or smoking.</p>
        <p>Contaminated protective clothing should be properly wrapped,
        sealed and then be disposed at area provided for this purpose.</p>
      </blockquote>

      <h3>Beyond the site</h3>
      <blockquote>
        <p>Personnel should shower in cool water prior to going off-duty to
        prevent any problems associated with the transfer of loose fibre
        particles. Portable showers must be considered for this purpose.</p>
        <p>When practical. Contaminated outer garments from victims/response
        personnel should be removed at the accident site decontamination area
        in order to protect the subsequent medical staff.</p>
        <p>All contaminated footwear should be cleaned to limit the spread of
        debris into clean areas and support vehicles.</p>
        <p>MSDS should be available/requested to qualified personnel.</p>
        <p>Security restrictions may require additional control measures during
        emergencies.</p>
      </blockquote>
      <p>The last two sentences matter beyond the fire. Removing victims' outer
      garments at the site protects the hospital staff who receive them, and the
      MSDS is the route to qualified information about what the material actually is.
      Neither is a firefighting task, but both are part of the responder's
      responsibility at a composite mishap.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the SECP and decontamination steps against the current AEP and
        your service's hygiene/PPE procedure; (b) designated disposal sites and the
        waste classification for contaminated debris with the aerodrome and local
        authority; (c) who is a "qualified personnel" recipient for MSDS information;
        (d) that security restrictions are reflected in the current emergency plan.
      </div>
    `
  },

  'aaff-c3-s9': {
    id: 'aaff-c3-s9',
    chapter: 3,
    order: 9,
    title: 'Wood and plywood in older aircraft',
    minutes: 15,
    sme: false,
    brief: 'Vintage aircraft may carry wood in spars and bulkheads — ordinary combustible, but thick sections resist entry.',
    source: 'Course manual p. 39',
    points: [
      'Some older aircraft have considerable wood in structural areas such as wing spars and bulkheads; some bulkheads are almost entirely wood.',
      'The fire hazard of wood is the same as that of ordinary combustibles.',
      'Wood is not considered a forcible-entry problem, but thick wood surfaces are difficult to penetrate.',
      'Plywood is used in the fuselage and wings of smaller aircraft, with the same fire hazard as ordinary wood.',
      'Plywood is not complicated to enter — it can be cut with an axe or a saw.',
      'The practical distinction is between thick structural wood and thinner plywood skin.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 3 §§3.7–3.8, p. 39',
      'Chapter 5 of the same manual — Forcible Entry Tools',
      'Your aerodrome manual / based-aircraft list (vintage and wooden aircraft types)'
    ],
    body: `
      <h3>Wood</h3>
      <p>The manual’s §3.7 <em>(p. 39)</em>:</p>
      <blockquote>
        <p>Some older aircraft have considerable amount of wood in structural
        areas such as wing spars and bulkheads; bulkheads of some
        aircraft are made almost entirely of wood. The fire hazard of wood
        is the same as that of ordinary combustibles.</p>
        <p>Although wood is not considered a forcible entry problem, thick
        wood surfaces are difficult to penetrate.</p>
      </blockquote>
      <p>Two statements sit side by side: ordinary combustible, yet difficult to cut when
      thick. Both are true. A wing spar is not a hazard because of exotic chemistry; it
      is a problem because it is a large piece of structural timber in the way.</p>

      <h3>Plywood</h3>
      <p>The manual’s §3.8 <em>(p. 39)</em>:</p>
      <blockquote>
        <p>Plywood is used in the fuselage and wings of smaller aircraft. A fire hazard
        is potential, same as that of ordinary wood. Forcible entry is not
        complicated because it can be cut with an axe or a saw.</p>
      </blockquote>
      <p>The contrast with §3.1 is deliberate. Metal skins may be cut with tools but
      lose strength in heat; composites demand special precautions; thick wood resists
      entry; plywood yields to an axe or saw. The material tells you what to expect
      from the structure — and Chapter 5 supplies the tools.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the wood and plywood descriptions against the current manual;
        (b) the cutting techniques against the controlled Chapter 5 / practical
        syllabus — this lesson does not invent a technique; (c) which vintage or
        wooden aircraft actually use your aerodrome, from the AIP and operator liaison.
      </div>
    `
  }

});
