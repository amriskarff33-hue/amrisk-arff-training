/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 6
   Aircraft System Standardized Coding / Aircraft Systems
   ============================================================================

   Loaded after programme-lessons.js. All lessons here are DRAFTS against
   AM RISK's own controlled course manual (AARFF Issue 1 – 2021), pp. 57–62.

   SAFETY-CRITICAL: flashpoints, flammability limits, auto-ignition
   temperatures, flame-spread rates, fuel loads/pressures and the hydraulic
   and oxygen hazards in §§6.1–6.5 are quoted verbatim and gated with SME
   checks. They are NOT operational authority until the ATO's controlled
   procedure confirms them. Figures 48–52 are cited but not shipped
   (rights unconfirmed). ICAO / NFPA documents are cited by name only.
   ========================================================================= */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c6-s1': {
    id: 'aaff-c6-s1',
    chapter: 6,
    order: 1,
    title: 'System coding and the fuel system',
    minutes: 20,
    sme: false,
    brief: 'Colour/label/symbol coding for tubing and piping, and the fuel system components spread throughout the aircraft.',
    source: 'Course manual p. 57 · Figure 48 (cited, not shipped)',
    points: [
      'A colour/label/symbol system is used on aircraft to make tubing, hose and piping easier to identify accurately.',
      'The fuel system is the largest system in an aircraft.',
      'Fuel system components are fuel tanks, fuel lines, control valves and pumps, located throughout the aircraft.',
      'The manual names three basic aviation fuel types: aviation gasoline, kerosene grades, and blends of gasoline/kerosene jet fuel.',
      'Coding is an identification aid — confirm the actual system on the aircraft type before acting on a colour or label.',
      'The fuel system detail is expanded in §§6.1.2–6.1.6.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 introduction and §6.1.1, p. 57',
      'Your ATO’s controlled aircraft-systems familiarisation material',
      'Manufacturer maintenance / emergency-response data for aircraft at your aerodrome'
    ],
    body: `
      <h3>Why systems are coded</h3>
      <p>The manual opens the chapter with the purpose of the coding system <em>(p. 57)</em>:</p>
      <blockquote>
        <p>... colour, labels and symbols to it easier to accurately identify
        tubing, hose and piping.</p>
      </blockquote>
      <p>Figure 48 in the manual shows the colour/label/symbol system used to identify
      tubing, hose and piping. It is cited here but not shipped — its rights have not
      been confirmed. The teaching point stands without it: when you open an aircraft
      and see a pipe, the markings are the first clue to what is inside it.</p>

      <p class="caution">A colour code is an <em>aid</em>, not a substitute for the
      aircraft's controlled data. Confirm the actual system with the AIP, the operator
      or the manufacturer's emergency-response information before you cut, plug or
      connect anything.</p>

      <h3>The fuel system</h3>
      <p>The manual's §6.1.1 <em>(p. 57)</em>:</p>
      <blockquote>
        <p>The largest system in aircraft is the fuel system. The components
        of the fuel system consist of fuel tanks, fuel lines. Control valves
        and pumps and are located throughout the aircraft. There are three
        basic types of aviation fuels currently being used in aircraft. The first
        being aviation gasoline, kerosene grades and blends of gasoline
        kerosene jet fuel.</p>
      </blockquote>
      <p>"Located throughout the aircraft" is the operational phrase. A fuel system is
      not one tank in one place: it is tanks, lines, valves and pumps distributed
      through the structure. That is why §6.1.6 later insists on examining the aircraft
      inside and outside for leaks, including low-lying sections.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the coding description and fuel-system components against the
        current controlled manual and ATO TPM; (b) that the colour/label system taught
        matches the aircraft types at your aerodrome; (c) the rights status of Figure
        48 before any image is added.
      </div>
    `
  },

  'aaff-c6-s2': {
    id: 'aaff-c6-s2',
    chapter: 6,
    order: 2,
    title: 'Aviation gasoline (Avgas)',
    minutes: 20,
    sme: false,
    brief: 'Octane 100–145, flashpoint about −43 °C, flammability 1% to just over 7%, and a flame spread of 700–800 ft/min.',
    source: 'Course manual p. 57',
    points: [
      'Aviation gasoline has the same characteristics as automobile gasoline, but is higher octane (Avgas).',
      'The manual gives an octane range of 100 to 145.',
      'Flashpoint of aviation-grade gasoline is approximately −43 °C — in almost any weather it gives off enough vapour to form an ignitable mixture near the liquid surface.',
      'Flammability limits range from 1% to just over 7% in air — the manual calls this the explosive range.',
      'On ignition the flame spreads 700 to 800 feet per minute, or about 12 feet per second.',
      'All figures are safety-critical and quoted verbatim; confirm against the current controlled manual before teaching.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.1.2, p. 57',
      'Your ATO’s controlled fuel-hazard procedure',
      'Fuel safety data sheets for Avgas used at your aerodrome (current versions)'
    ],
    body: `
      <h3>The figures, quoted verbatim</h3>
      <p>The manual's §6.1.2 <em>(p. 57)</em>:</p>
      <blockquote>
        <p>The gasoline that is used in aircraft has the same characteristics as
        that used for automobiles, although aviation gasoline is a higher-
        octane fuel (Avgas).</p>
        <p>Octane’s range between 100 to 145. The flashpoint of aviation
        grade gasoline is approximately -43ºC. This means that in almost
        any weather, gasoline will still give off enough vapors sufficient to
        form an ignitable mixture in the air near the surface of the liquid.</p>
        <p>Flammability limits range from 1% to just over 7% in air. So, it is
        easy to see that very little gasoline is needed to vaporize before
        enough is present to carry the flame away from the initial point. This
        is called the explosive range.</p>
        <p>Upon ignition the flame will spread between 700 and 800 feet per
        minute or about 12 feet per second.</p>
      </blockquote>
      <p>The teaching chain is <strong>flashpoint → vapour → flammability range → flame
      spread</strong>. A −43 °C flashpoint means South African conditions will nearly
      always be above it, so an ignitable vapour can sit over the liquid. The 1–7%
      range means only a small amount of vapour is needed. And 12 ft/s flame spread
      means the fire travels away from the source faster than you might expect.</p>

      <p class="caution">Safety-critical: the octane, flashpoint, flammability and
      flame-spread figures are quoted exactly from the 2021 manual. They are teaching
      figures, not a substitute for current fuel safety data or the ATO's controlled
      procedure. Do not use them to calculate a safe distance or a release time.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) all four figures against the current controlled manual and the
        ATO's TPM; (b) the current safety data sheet for the Avgas actually used at
        your aerodrome; (c) that the flame-spread figure is taught as a hazard indicator,
        not as a predictive calculation.
      </div>
    `
  },

  'aaff-c6-s3': {
    id: 'aaff-c6-s3',
    chapter: 6,
    order: 3,
    title: 'Jet A1 and Jet B',
    minutes: 25,
    sme: false,
    brief: 'Kerosene Jet A1 versus the gasoline/kerosene blend Jet B — flashpoints, ignition temperatures and flame spread side by side.',
    source: 'Course manual pp. 58–59',
    points: [
      'Jet A1 is a kerosene grade with a flashpoint between 38 °C and 41 °C depending on fuel mixtures.',
      'Jet A1 becomes flammable above its flashpoint when the fuel-to-air mixture is just under 1%; the flammability limit is just above 5%.',
      'Jet A1 auto-ignition temperatures range from 226 °C to 246 °C, with a flame spread rate below 100 ft/min — slower than gasoline.',
      'Jet B is a kerosene/gasoline blend used in some military and civilian aircraft, with a much lower flashpoint of −23 °C.',
      'Jet B auto-ignition temperatures range from 243 °C to 248 °C; flame spread is 700–800 ft/min, as rapid as gasoline.',
      'The practical contrast: Jet A1 is less volatile than Avgas/Jet B, but all three present an ignitable-vapour hazard.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §§6.1.3–6.1.4, pp. 58–59',
      'Your ATO’s controlled fuel-hazard procedure',
      'Fuel safety data sheets for Jet A1 and Jet B where used (current versions)'
    ],
    body: `
      <h3>Jet A1 (kerosene grade)</h3>
      <p>The manual's §6.1.3 <em>(pp. 58–59)</em>:</p>
      <blockquote>
        <p>Jet fuels are divided into two groups Jet “A1” and “B”. Jet “A1’ is a
        kerosene grade which has a flash point between 38ºC and 41ºC
        depending on fuel mixtures.</p>
        <p>Jet “A1” will mix with air above the flash point and become
        flammable when the fuel-to-air mixture is just under 1%., whereas
        the flammability limit is just above 5%.</p>
        <p>Auto ignition temperatures range from 226ºC to 246ºC with a flame
        spread rate of less than 100 feet per minute. Jet “A” fuel does not
        spread as rapidly as gasoline.</p>
      </blockquote>
      <p>A 38–41 °C flashpoint still sits within temperatures a hot apron can reach.
      The lower spread rate is a real difference from Avgas, but it is a difference of
      degree — the vapour can still ignite.</p>

      <h3>Jet B (blend)</h3>
      <p>The manual's §6.1.4 <em>(p. 59)</em>:</p>
      <blockquote>
        <p>Jet “B” fuel is used in some military and civilian aircraft. It is a blend
        of kerosene and gasoline with a much lower flash point at -23ºC
        than the “A” fuels.</p>
        <p>Auto ignition temperature ranges are between 243ºC and 248ºC.
        The flame spread rate of Jet “B” fuels are 700 to 800 feet per minute
        as rapid as gasoline.</p>
      </blockquote>
      <p class="caution">Side by side, the manual shows Jet B behaving much more like
      Avgas than like Jet A1: −23 °C flashpoint and 700–800 ft/min spread. Do not
      assume "jet fuel" always means the less volatile kerosene grade. All figures here
      are quoted from 2021 and must be confirmed against current safety data and the
      ATO's procedure before they are taught as operative values.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) every figure for both fuels against the current controlled manual
        and current safety data sheets; (b) whether Jet B is actually used at your
        aerodrome; (c) that the comparison is taught from the manual's figures, not
        extended into unapproved calculations.
      </div>
    `
  },

  'aaff-c6-s4': {
    id: 'aaff-c6-s4',
    chapter: 6,
    order: 4,
    title: 'Fuel mists, tanks and lines',
    minutes: 25,
    sme: false,
    brief: 'Impact-created mist, tank locations, drop tanks, leak examination, fuel loads and pressures, filling, venting and shutoff.',
    source: 'Course manual pp. 59–60 · Figure 49 (cited, not shipped)',
    points: [
      'Fuel mists are created by tank rupture on impact and are readily ignitable; mist presents a hazard equal to vapour.',
      'Small aircraft carry tanks in wings, tip tanks, aluminium, composite or rubber bladder construction; larger aircraft in wings, fuselage and tail, which may rupture on impact.',
      'Military aircraft use drop tanks under fuselage or wings that can be dropped in flight during an emergency.',
      'ARFF must examine the aircraft inside and outside for leaks — even minor damage can be critical if fuel seeps into low-lying sections.',
      'Fuel loads range from 120 L in small aircraft to 220 000 L in a Boeing 747-400; pressures from 4 psi to 40 psi.',
      'Tanks fill through wing filler holes or single-point refuelling; vents relieve expansion pressure; manual shutoff valves exist, but other electrically operated valves fail without power.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §§6.1.5–6.1.6 and Figure 49, pp. 59–60',
      'Chapter 5 §5.1 of the same manual (plug a leak, disconnect the battery before cutting)',
      'Your ATO’s controlled fuel-leak and aircraft-examination procedure'
    ],
    body: `
      <h3>Mist is as dangerous as vapour</h3>
      <p>The manual's §6.1.5 <em>(p. 59)</em>:</p>
      <blockquote>
        <p>Fuel mists are created following tank failures(ruptures) and fuels
        are readily ignitable, under aircraft impact. Under these conditions
        fuel, in a mist form, presents a hazard equal to fuel in vapor form.</p>
      </blockquote>
      <p>An impact does not just spill fuel — it can atomise it. A mist hangs in the
      air and ignites like vapour. That is why a crashed aircraft is treated as a fuel
      hazard even when no pool of fuel is visible.</p>

      <h3>Where tanks are, and how to check them</h3>
      <p>The manual's §6.1.6 <em>(p. 59)</em>:</p>
      <blockquote>
        <p>Smaller aircraft ... have tanks that are found in the wings, tip tanks
        and constructed of aluminium, composite materials or rubber bladders.
        In larger aircraft the fuel tanks can be found in wings, fuselage and
        tail end of the aircraft which may rupture on impact and engulf the
        aircraft in flames.</p>
        <p>Military aircraft also use ... drop tanks which are situated
        under the fuselage or wings. These tanks can be dropped in flight,
        during an emergency. ARFF must thoroughly examine the aircraft
        inside and outside for fuel leaks because even minor damage can be
        critical because fuel could be leaking or just seeping into low
        laying sections of the aircraft.</p>
      </blockquote>
      <p>"Inside and outside" and "low laying sections" are the instructions to keep.
      A leak you can see is obvious; a seep into a low part of the structure is the one
      that catches crews out.</p>

      <h3>Loads, pressures and valves</h3>
      <blockquote>
        <p>Aircraft fuel loads vary from 120 L in small aircraft and 220 000 L in
        large aircraft such as the Boeing 747-400. The fuel pressures vary
        from 4 Psi to 40 Psi.</p>
        <p>Aircraft fuel tanks are filled by two common methods namely:
        Through filler holes on top of the wings and through single point
        refuelling. ... Sensing devices ... automatically stop the flow to a tank
        when it is full or filled to the required level.</p>
        <p>Temperature causes expansion and contraction of fuel stored in
        tanks. ... fuel tanks are fitted with vents to permit vapor or fuel to escape.</p>
        <p>Most aircraft are fitted with manual shut off valves to stop the flow
        of fuel to the engine. All other valves are electrically operated, and
        when the master switch is in the” OFF” position or the batteries are
        disconnected these valves will not function. Fuel leaks can be
        stopped by bending the pipes or by using a wooden plug which
        ARFF personnel carry on their vehicles.</p>
      </blockquote>
      <p class="caution">Safety-critical: the 120 L / 220 000 L loads and 4–40 psi
      range are quoted from the 2021 manual. The leak-stopping sentence describes tools
      but not the conditions for their use — follow the controlled Chapter 5 procedure,
      including disconnecting the battery before cutting wiring. No technique is
      invented here.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the loads, pressures, tank locations and valve behaviour against
        the current controlled manual; (b) the leak-plugging method against the ATO's
        practical procedure; (c) the rights status of Figure 49 before any image is
        added; (d) that the drop-tank statement matches your aerodrome's military
        aircraft and AEP.
      </div>
    `
  },

  'aaff-c6-s5': {
    id: 'aaff-c6-s5',
    chapter: 6,
    order: 5,
    title: 'Installed fire extinguisher systems',
    minutes: 20,
    sme: false,
    brief: 'Pilot-activated BCF systems for engines, APUs and cargo holds — and why they may not work after the batteries are disconnected.',
    source: 'Course manual pp. 60–61 · Figures 50–51 (cited, not shipped)',
    points: [
      'Modern aircraft have installed fire protection systems that the pilot can activate for fires in engines, APUs and cargo compartments.',
      'The components are pressurised containers, delivery tubing, nozzles, fusible devices and electrical or mechanical activation devices.',
      'Each system is designed for a specific aircraft type and placed in various locations.',
      'After an accident the systems may not be usable; once the battery is disconnected and all electrical power removed, they will not operate.',
      'Figure 50 (APU with cockpit-activated BCF extinguisher) and Figure 51 (engine BCF installation) are cited but not shipped.',
      'Do not assume an installed system has discharged or is available — confirm with the controlled aircraft data and the crew.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.2 and Figures 50–51, pp. 60–61',
      'Your ATO’s controlled aircraft-system familiarisation material',
      'Manufacturer emergency-response data for aircraft types at your aerodrome'
    ],
    body: `
      <h3>What the pilot can activate</h3>
      <p>The manual's §6.2 <em>(p. 60)</em>:</p>
      <blockquote>
        <p>Modern aircraft are equipped with installed fire protection systems,
        which can be activated by the pilot to extinguish any fires that occur
        in the engines, APUs, and cargo compartments. These systems are placed
        in various locations throughout the aircraft. The system comprises of
        pressurized containers, tubing to deliver the agent, nozzles, and
        fusible devices, electrical or mechanically operated devices for
        activating the discharge of the extinguishing agent.</p>
      </blockquote>
      <p>The three protected areas — <strong>engines, APU, cargo compartments</strong> —
      are worth memorising. They are the places a crew may already have tried to
      protect before you arrive.</p>

      <p class="caution">The systems are <strong>designed for each specific aircraft
      type</strong>. Do not infer a common layout or agent from another aircraft. Use
      the controlled data for the actual type.</p>

      <h3>What happens after the accident</h3>
      <blockquote>
        <p>After an aircraft accident these systems mat not be usable. It must
        be remembered that once the battery is disconnected and all electrical
        power removed, the system will not operate.</p>
      </blockquote>
      <p>This is the critical link to Chapter 5. Disconnecting the battery is required
      to prevent sparks when cutting wiring — but it also removes the electrically
      operated extinguishing system and the fuel valves in §6.1.6. One safety action
      changes other systems. Know the trade-off before you make it.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the system description against the current controlled manual;
        (b) the exact behaviour of installed systems after electrical isolation for
        the aircraft types at your aerodrome; (c) that the BCF references in Figures
        50–51 are still current for those types; (d) the rights status of Figures 50–51
        before any image is added.
      </div>
    `
  },

  'aaff-c6-s6': {
    id: 'aaff-c6-s6',
    chapter: 6,
    order: 6,
    title: 'Electrical and hydraulic systems',
    minutes: 25,
    sme: false,
    brief: 'Forty kilometres of wiring, AC/DC voltages — and the hydraulic mist that ignites on hot brakes or exhausts.',
    source: 'Course manual pp. 62–63 · Figure 52 (cited, not shipped)',
    points: [
      'Electrical systems feed fuel pumps, hydraulic pumps, weapon systems, warning lights and other devices; large commercial aircraft contain over 40 km of wiring.',
      'Aircraft use both AC and DC: smaller aircraft 12/24 V DC, larger aircraft 24/28 V DC and 110/115 V AC.',
      'Hydraulic systems serve landing gear and control surfaces; fluid, reservoir, pumps and tubing connect to components.',
      'Hydraulic fluid is stored under pressure in an accumulator and may remain pressurised for a long time even with engines off.',
      'Cutting a pressurised hydraulic line releases a fine, highly flammable mist that may ignite on hot brakes or hot exhausts.',
      'Hydraulic fluid irritates skin, eyes and protective clothing — ARFF must avoid contact.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §§6.3–6.4 and Figure 52, pp. 62–63',
      'Chapter 5 §5.1 of the same manual (battery disconnection and power-tool safety)',
      'Your ATO’s controlled procedure for pressurised lines and hydraulic-fluid exposure'
    ],
    body: `
      <h3>Electrical system</h3>
      <p>The manual's §6.3 <em>(p. 62)</em>:</p>
      <blockquote>
        <p>Aircraft rely on an electrical system to supply electrical current to
        the fuel pumps, hydraulic pumps, weapon system, warning systems lights
        and other devices. The amount of wire that is used in this system is
        extensive. Large commercial aircraft contain in excess of 40 kilometers
        of wiring to supply electrical power to the various components.</p>
        <p>Aircraft electrical systems make use of both “AC” and “DC” current
        ... Smaller aircraft work on 12- or 24-volt DC whereas larger aircraft
        work on 24/28-volt DC and 110/115-volt AC.</p>
      </blockquote>
      <p>Forty kilometres of wire is not a detail — it is a reason the manual keeps
      returning to wiring. Vibration (Chapter 4), battery disconnection (Chapter 5)
      and installed systems (§6.2) all meet in the electrical system.</p>

      <h3>Hydraulic system — the mist hazard</h3>
      <p>The manual's §6.4 <em>(p. 63)</em>:</p>
      <blockquote>
        <p>The fluid is piped to a pressure pump which then moves the fluid to
        an accumulator where it is stored under pressure. This fluid can be
        stored under pressure for a long period of time even if the engines
        are switched off.</p>
        <p>Extreme caution must be exercised to avoid cutting of pressurized
        hydraulic lines. When the line is ruptured the fluid is released in
        a fine mist which is highly flammable. When sprayed on the hot brakes,
        or hot exhausts, whereas the fluid may ignite.</p>
        <p>ARFF must always avoid encountering the hydraulic fluid as it can cause
        irritation to the skin, eyes and protective clothing.</p>
      </blockquote>
      <p class="caution">Safety-critical: "engines off" does <strong>not</strong> mean
      "hydraulic system depressurised". The accumulator holds pressure for a long
      time. Cutting a line can produce a flammable mist near hot brakes or exhausts.
      Confirm the controlled depressurisation and exposure procedure with the SME —
      do not infer a technique from this paragraph.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the wiring length and voltage figures against the current manual;
        (b) the accumulator and hydraulic-mist hazard against the ATO's controlled
        procedure and manufacturer data for your aircraft; (c) the exposure and PPE
        guidance for hydraulic fluid; (d) the rights status of Figure 52 before any
        image is added.
      </div>
    `
  },

  'aaff-c6-s7': {
    id: 'aaff-c6-s7',
    chapter: 6,
    order: 7,
    title: 'Oxygen systems',
    minutes: 20,
    sme: false,
    brief: 'Gaseous, liquid and generated oxygen, ejection-seat bottles, LOX in medical helicopters — oxygen does not burn but supports combustion.',
    source: 'Course manual p. 63',
    points: [
      'High-altitude aircraft carry oxygen systems for crew and passenger life support; stored as gas, liquid, or generated on board.',
      'Military ejection-seat kits carry small gaseous oxygen cylinders for high-altitude ejection or normal-supply failure.',
      'The manual states: oxygen will not burn, but it supports combustion.',
      'The two hazards named are explosion and free oxygen.',
      'Small first-aid cylinders are found throughout the aircraft; medical transport helicopters and many military aircraft use liquid oxygen (LOX) with a regulating system.',
      'This is a specialist hazard — defer to the current AEP and SME for response procedures.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.5, p. 63',
      'Chapter 4 §4.10–4.11 of the same manual (liquid oxygen and hypergolic hazards)',
      'Your aerodrome emergency plan (oxygen and medical-aircraft hazards)'
    ],
    body: `
      <h3>The forms oxygen takes</h3>
      <p>The manual's §6.5 <em>(p. 63)</em>:</p>
      <blockquote>
        <p>Aircraft which are intended to fly high altitude operations make use
        of oxygen supply systems to provide life support for crews and passengers.
        The oxygen is stored in either a gaseous or liquid state. Some aircraft
        are fitted with a system for generating its own oxygen for use by the
        passengers and crew.</p>
        <p>Military aircraft are equipped with high altitude ejection seat kits,
        small gaseous oxygen cylinders are attached to the seat as part of the
        survival kit.</p>
        <p>These bottles are for emergency use when the crew ejects at very high
        altitudes or when normal oxygen supplies fails. It must be remembered
        that oxygen will not burn, but it supports combustion.</p>
      </blockquote>
      <p>The sentence to carry away is exact: <strong>oxygen will not burn, but it
      supports combustion</strong>. A leak does not create a fuel, but it makes
      everything nearby burn more vigorously.</p>

      <h3>The two hazards and where oxygen is found</h3>
      <blockquote>
        <p>The hazards of oxygen are two form namely:
          The hazard of an explosion.
          The hazard of free oxygen</p>
        <p>Small first aid type cylinders can be found throughout the aircraft.
        Medical transport helicopters and most military fighter, bomber and
        attack aircraft employ the use of liquid oxygen cylinders, (LOX); a
        regulating system converts the liquid oxygen into usable oxygen.</p>
      </blockquote>
      <p class="caution">"Small first aid type cylinders ... throughout the aircraft"
      is a distribution warning: oxygen is not confined to one bay. Combined with
      Chapter 4's LOX warning and Chapter 3's composite PPE, this is a specialist
      hazard. The manual names the hazards here but gives no response technique in
      this section — defer to the current AEP and SME rather than inventing one.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the oxygen forms and hazard statements against the current
        controlled manual; (b) the location and type of oxygen systems on aircraft at
        your aerodrome, including medical helicopters; (c) that the response to LOX
        and oxygen-enriched atmospheres is covered by the current AEP and Chapter 4;
        (d) that no handling technique has been inferred from this draft.
      </div>
    `
  },

  'aaff-c6-s8': {
    id: 'aaff-c6-s8',
    chapter: 6,
    order: 8,
    title: 'Liquid oxygen hazards and leak control',
    minutes: 25,
    sme: false,
    brief: 'LOX forms explosive gels and can turn asphalt into a sensitive explosive — the manual’s fine-mist plug method, quoted and SME-gated.',
    source: 'Course manual p. 63',
    points: [
      'Liquid oxygen mixed with oil, grease, cloth, wood, paper, acetylene, gasoline or kerosene forms explosive gels when spilled.',
      'The manual states that LOX on asphalt pavement converts into a high explosive so sensitive that a slight blow may detonate it.',
      'The manual says the usual smothering and blanketing agents are ineffective on a LOX leak.',
      'Its quoted method is a fine mist or fog: the water turns to ice on contact with LOX and forms a plug over the leak.',
      'If LOX is mixed with fuel but not burning, the manual says to cordon the area and let the oxygen evaporate.',
      'The manual forbids jets of water on LOX/fuel mixtures because disturbance may increase the chance of a violent explosion.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.5 continuation, p. 63',
      'Your aerodrome emergency plan (LOX and oxygen-enrichedatmosphere procedures)',
      'Military liaison / hazardous-material procedures held by the aerodrome — current controlled versions only'
    ],
    body: `
      <h3>The explosion hazard, verbatim</h3>
      <p>The manual continues §6.5 <em>(p. 63)</em>:</p>
      <blockquote>
        <p>The danger of explosion is caused by the mixture of liquid oxygen
        encountering other combustible materials such as oil, grease, cloth, wood,
        paper, acetylene, gasoline, kerosene etc. It forms explosive gels when a
        spill occurs. When “LOX” encounters asphalt pavement it converts into a
        high explosive so sensitive that a slight blow may detonate it.</p>
      </blockquote>
      <p>The lesson is not about the chemistry — it is about what a responder must
      <em>not</em> do. A LOX spill on apron asphalt is treated as an explosive-sensitive
      material, not as a cold liquid to be washed away.</p>

      <h3>The leak-control method, quoted verbatim</h3>
      <blockquote>
        <p>ARFF must be fully aware of the firefighting techniques involving “LOX”
        and that includes cutting off the flow of oxygen or fuel. The usual
        smothering and blanketing agents are ineffective. There is only one
        method of stopping an oxygen leak and that is to spray the leak with a fine
        mist or fog. The water is immediately converted into ice on encountering
        the liquid oxygen, which forms a plug over the leak and seals it.</p>
      </blockquote>
      <p class="caution">Safety-critical: this is an operational technique quoted from
      the 2021 manual. It is reproduced here for recognition and study only. Do not
      apply it, teach it as current procedure, or extend it to a different agent until
      the SME confirms it against the ATO's controlled LOX procedure and the current
      emergency plan.</p>

      <h3>Mixed with fuel, but not burning</h3>
      <blockquote>
        <p>If “LOX” is mixed with fuel but not burning, ARFF personnel must cordon
        the area off and allow the permitted oxygen to evaporate into atmosphere.
        At no time should jets of water be used on mixtures of liquid oxygen and
        fuel, because disturbance may aggravate the spill and increase the
        possibility of violent explosions.</p>
      </blockquote>
      <p class="caution">"At no time" is an absolute prohibition in the manual. Treat
      it as an open item for the SME to confirm, not as a rule to reinterpret on scene.
      The gap between "fine mist" on a pure oxygen leak and "no jets of water" on a
      LOX/fuel mixture is narrow — only trained personnel with the controlled
      procedure should make that distinction.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the fine-mist method, the no-jet prohibition and the asphalt
        statement against the current ATO procedure and HazMat support; (b) what
        "permitted oxygen" means in the current controlled text; (c) which aircraft at
        your aerodrome carry LOX; (d) that this draft is not used as operational
        authority until signed off.
      </div>
    `
  },

  'aaff-c6-s9': {
    id: 'aaff-c6-s9',
    chapter: 6,
    order: 9,
    title: 'Anti-icing and de-icing systems',
    minutes: 20,
    sme: false,
    brief: 'Alcohol-based anti-icing fluid burns with an almost invisible flame and disintegrates ordinary foam.',
    source: 'Course manual pp. 63–64',
    points: [
      'De-icing systems remove ice already formed using inflatable rubber boots on wing leading edges and parts of the tail.',
      'There is no fire hazard in de-icing systems, but the flammable liquids in anti-icing systems are a fire hazard.',
      'Anti-icing fluid is usually a mixture of 85% alcohol and 15% glycerin; some systems use 100% alcohol.',
      'Single-engine aircraft seldom carry more than 16 L; multi-engine aircraft may carry 24 L to 155 L.',
      'The aluminium tanks are lettered in red, with tubing to the forward part of the aircraft.',
      'Alcohol burns with a practically invisible flame and ordinary foam is ineffective because alcohol has an affinity for water.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.6, pp. 63–64',
      'Chapter 8 of the same manual — extinguishing agents and compatibility',
      'Your ATO’s controlled procedure for alcohol-based fuel fires'
    ],
    body: `
      <h3>De-icing versus anti-icing</h3>
      <p>The manual's §6.6 <em>(p. 63)</em>:</p>
      <blockquote>
        <p>Anti-icing and de-icing systems are provided to eliminate ice which may
        form on the critical parts of an aircraft. De-icing systems remove the ice
        already formed on certain surfaces by the movement of inflatable rubber
        boots to break the ice on the leading edges of wings and parts of the tail
        assembly.</p>
        <p>There is no fire hazard in de-icing systems, but the flammable liquids used
        in anti-icing systems are a fire hazard with which fire fighters must be
        familiar.</p>
      </blockquote>
      <p>The important word is <strong>but</strong>. Mechanical de-icing is harmless;
      the fluid used to prevent ice is the hazard.</p>

      <h3>The fluid and the flame</h3>
      <blockquote>
        <p>Anti-icing fluids are usually a mixture of 85% alcohol and 15%
        glycerin. Some of the systems today consist of 100% alcohol.</p>
        <p>The locations and size of tanks vary according to the size of the aircraft.
        Single engine aircraft seldom carry anti-icing fluids in excess of 16 Liters,
        while multi engine aircraft may carry from 24 Liters up to 155 Liters.</p>
        <p>These aluminium tanks are lettered in red, with tubing extending from the
        tanks to the various portions of the forward part of the aircraft. The alcohol
        used in anti-icing systems burns with practically an invisible flame.
        The flame cannot be normally be extinguished with ordinary foam,
        because alcohol has such an affinity for water, it disintegrates the
        foam blanket.</p>
      </blockquote>
      <p class="caution">Safety-critical: an almost invisible flame and a foam that
      disintegrates are a dangerous combination. The manual names the problem but does
      not give the alternative agent in this section. Do not infer one — Chapter 8 and
      the ATO's controlled agent-compatibility procedure supply it. All figures here are
      quoted from 2021 and need SME confirmation.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the mixture, volumes and red-lettering against the current manual;
        (b) the correct agent for an alcohol-based fire from the controlled Chapter 8,
        not from this lesson; (c) which aircraft at your aerodrome carry anti-icing
        fluid and where their tanks sit.
      </div>
    `
  },

  'aaff-c6-s10': {
    id: 'aaff-c6-s10',
    chapter: 6,
    order: 10,
    title: 'Canopy jettison systems',
    minutes: 20,
    sme: false,
    brief: 'Explosive or rocket-powered canopy removal — when the manual says jettison is allowed, and the walk-away distance.',
    source: 'Course manual pp. 64–65 · Figures 53–54 (cited, not shipped)',
    points: [
      'Military aircraft canopies are metal framework with transparent covering, usually lexan or similar high-impact plastic.',
      'The manual names clamshell and sliding types; the sliding type does not restrict rescue operations the way the clamshell does.',
      'Canopies can be opened electrically, pneumatically, hydraulically or manually.',
      'Jettison means to blow away by mechanical or explosive action; an explosive cartridge or rocket device blows away hatches and canopies.',
      'The manual says jettison should be attempted only when fire is involved or when primary and secondary (manual) opening systems fail.',
      'Figures 53–54 show outside markings and a 6–9 ft walk-away instruction; cited but not shipped, and SME confirmation is required.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.7 and Figures 53–54, pp. 64–65',
      'Your ATO’s controlled canopy-jettison procedure and aircraft-type familiarisation data',
      'Military liaison / explosive-device procedures held by the aerodrome — current controlled versions only'
    ],
    body: `
      <h3>What the canopy is</h3>
      <p>The manual's §6.7 <em>(p. 64)</em>:</p>
      <blockquote>
        <p>The cockpits of military aircraft are fitted with canopies. This canopy
        consists of a metal framework with a transparent covering usually of lexan
        or a similar high impact plastic. The canopy is designed to protect the pilot
        or crew and gives unobstructed visibility.</p>
        <p>There are three types of canopies and the most common is the clamshell
        and the sliding type. The sliding type does not prevent restrictions during
        rescue operations as with the clamshell. Canopies are activated through
        different methods. They can be opened electrically, pneumatically,
        hydraulically or manually.</p>
      </blockquote>

      <h3>The warning, verbatim</h3>
      <blockquote>
        <p>The firing of the ejection seat during rescue operations can prove fatal for
        fire and rescue personnel. The word “Jettison” used in aircraft rescue
        terminology, means to blow away by means of a mechanical or explosive
        action.</p>
        <p>An explosive cartridge or rocket powered device is installed on high speed
        aircraft to blow away hatches and canopies. Jettisoning a canopy should
        be attempted only when fire is involved or when the canopy cannot be
        opened by the primary (normal opening) or secondary (manual) systems.</p>
        <p>When the canopy is to be jettisoned, directions which are provided on the
        outside of the aircraft skin must be followed.</p>
      </blockquote>
      <p class="caution">Safety-critical: this is an explosive-device procedure. The
      manual's conditions and the instruction to follow the markings on the actual
      aircraft are quoted, not interpreted. The figures cited with this section show a
      handle and a 6–9 ft walk-away instruction; they are not shipped here. Only
      personnel trained and authorised by the ATO, following the controlled procedure
      for the specific aircraft type, may act on this. No technique is taught in this
      draft.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the jettison conditions and the walk-away distance against the
        current controlled procedure and the actual aircraft types; (b) who is
        authorised to jettison a canopy at your aerodrome; (c) the rights status of
        Figures 53–54 before any image is added; (d) that no explosive-device
        technique has been inferred from this lesson.
      </div>
    `
  },

  'aaff-c6-s11': {
    id: 'aaff-c6-s11',
    chapter: 6,
    order: 11,
    title: 'Ejection seat systems',
    minutes: 25,
    sme: false,
    brief: 'A primed seat is like a bullet in the chamber — the manual’s safety-pin list and the warning that the method varies by aircraft.',
    source: 'Course manual pp. 65–66 · Figures 55 and 59 (cited, not shipped)',
    points: [
      'Ejection seats rapidly remove aircrew in danger; the manual says these systems are extremely dangerous and ARFF must always be cautious.',
      'Some seats are rocket powered and some gas powered; single and dual seats use the system.',
      'The seat fires by pulling the seat pan handle between the occupant’s legs or the face screen above the head.',
      'The manual says ARFF must be properly trained to de-arm the devices, and that once a canopy is jettisoned the seat mechanism is automatically primed or cocked.',
      'Its quoted de-arming list names seven safety pins: face screen, main gun, drogue, canopy jettison, guillotine, rocket initiator and seat pan.',
      'The number and method of safety pins varies with model, modification and manufacturer — do not generalise the list.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.8, pp. 65–66',
      'Your ATO’s controlled ejection-seat safety procedure, by aircraft type',
      'Military / manufacturer technical data for ejection-equipped aircraft — current controlled versions only'
    ],
    body: `
      <h3>The danger, verbatim</h3>
      <p>The manual's §6.8 <em>(p. 65)</em>:</p>
      <blockquote>
        <p>Aircraft are fitted with ejection seats to rapidly remove aircrew when in
        danger. These systems are extremely dangerous and ARFF personnel
        must always be cautious when working in and around aircraft of this
        nature.</p>
        <p>Some ejection seats are rocket powered and some are gas powered.
        There are aircraft with single and dual seats that make use of this system.
        The pilot will fire the seat by pulling a handle called the seat pan, which is
        between the pilot’s legs or the face screen which is just above the head of
        the pilot.</p>
      </blockquote>

      <h3>Primed after canopy jettison</h3>
      <blockquote>
        <p>ARFF must be properly trained to de-arm these devices and place it in a
        safe mode. To disarm an ejection seat system, requires the safety pins to
        be inserted into their correct positions.</p>
        <p>Once the canopy is jettisoned it will automatically “Prime” or “Cock” the
        ejection seat mechanism in preparation for the crew member to eject. In
        this instance the seat is like that of a bullet in the chamber of a loaded
        gun.</p>
      </blockquote>
      <p>The analogy is the manual's own: a primed seat is not passive wreckage. It is
      a loaded system that can kill a rescuer.</p>

      <h3>The quoted pin list — and its limit</h3>
      <blockquote>
        <p>The method of making the seat safe is as follows:</p>
        <p>Q Insertion of the Face screen safety pin.<br>
        Q Insertion of the Main gun safety pin.<br>
        Q Insertion of the Drogue safety pin.<br>
        Q Insertion of the Canopy jettison safety pin.<br>
        Q Insertion of the Guillotine safety pin.<br>
        Q Insertion of the Rocket initiator safety pin.<br>
        Q Insertion of the Seat pan safety pin.</p>
        <p>The method and amount of safety pins for the safe tying of ejection seats
        varies with the different models, modifications and manufacturers design.</p>
      </blockquote>
      <p class="caution">Safety-critical: this list is quoted verbatim from the 2021
      manual, but the manual itself says the method and number of pins varies. It is
      <strong>not</strong> a universal de-arming checklist and must never be used as one.
      Only ATO-trained personnel with the controlled procedure for the specific
      aircraft type may de-arm a seat. This lesson gives no practical technique.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the seven-pin list and the primed-seat statement against the
        current controlled manual; (b) which ejection-equipped aircraft use your
        aerodrome and who is authorised to make them safe; (c) the type-specific
        procedures with the military or manufacturer liaison; (d) the rights status of
        Figures 55 and 59 before any image is added.
      </div>
    `
  },

  'aaff-c6-s12': {
    id: 'aaff-c6-s12',
    chapter: 6,
    order: 12,
    title: 'Rocket initiators, rotary actuators and thrusters',
    minutes: 20,
    sme: false,
    brief: 'The small devices that start an escape sequence — initiators, actuators and thrusters are not things to handle casually.',
    source: 'Course manual pp. 67–69 · Figures 56–58 (cited, not shipped)',
    points: [
      'Rocket initiators are cylindrical devices that provide gas pressure to start a sequence of events; gas or mechanically pressure fired.',
      'Pulling the initiator pin releases a firing pin that activates a cartridge; gas from the burning propellant flows through a tube to activate another device.',
      'Rotary actuators perform mechanical tasks, activated by initiator gas pressure or electrical current.',
      'They are used in canopy remover pad release and to forcibly separate the crew member from the seat after ejection.',
      'Thrusters are gas-operated devices that unlock or position units in the escape system during ejection.',
      'Thrusters unlock canopy latches just before jettison and position seat and leg guards before ejection.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §§6.9–6.11, pp. 67–69',
      'Your ATO’s controlled explosive-device safety procedure',
      'Manufacturer technical data for escape systems at your aerodrome — current controlled versions only'
    ],
    body: `
      <h3>Rocket initiators</h3>
      <p>The manual's §6.9 <em>(p. 67)</em>:</p>
      <blockquote>
        <p>Rocket Initiators are cylindrically shaped objects that are designed to
        provide the necessary gas pressure required to start a sequence of
        events. They are either gas or mechanically pressure fired.</p>
        <p>When the initiator pin is pulled, a firing pin is released to activate the
        cartridge. As soon as the cartridge fires, the gas produced by the burning
        propellant flows through a tube or hose to activate another device. The
        force of the gas produced by the initiator causes other equipment to
        function toward ejecting either the canopy or the seat itself.</p>
      </blockquote>
      <p>The teaching point is the chain: <strong>pin pulled → cartridge fires → gas
      travels through a tube → another device functions</strong>. A small component
      starts a large and violent sequence.</p>

      <h3>Rotary actuators and thrusters</h3>
      <p>The manual's §6.10 <em>(p. 69)</em>:</p>
      <blockquote>
        <p>Rotary actuators perform various mechanical tasks. They are activated by
        the gas pressure produced by the initiator or by electrical current.</p>
        <p>This is used also as part of the “Canopy remover pad release” and to
        forcibly separate the crew member from the seat after ejection.</p>
      </blockquote>
      <p>The manual's §6.11 <em>(p. 69)</em>:</p>
      <blockquote>
        <p>These are gas operated devices that are employed to unlock or position
        various units in the escape system during ejection sequence. Thrusters
        will unlock canopy latches just before the canopy jettisons. Thrusters are
        also employed in positioning seat and leg guards prior to ejection.</p>
      </blockquote>
      <p class="caution">These are components of explosive escape systems. The manual
      describes what they do; it does not authorise responders to handle, move or
      defeat them. Treat any such device as live until the controlled procedure and an
      authorised technician say otherwise. No handling technique appears here.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the device descriptions against the current controlled manual;
        (b) the type-specific escape-system data for aircraft using your aerodrome;
        (c) who may approach or handle these devices under the AEP; (d) the rights
        status of Figures 56–58 before any image is added.
      </div>
    `
  },

  'aaff-c6-s13': {
    id: 'aaff-c6-s13',
    chapter: 6,
    order: 13,
    title: 'Other escape devices and emergency exits',
    minutes: 20,
    sme: false,
    brief: 'Normal doors, emergency hatches and slides — including the warning that a door can fall free or launch a slide in your face.',
    source: 'Course manual pp. 69–71 · Figures 60–63 (cited, not shipped)',
    points: [
      'Escape areas divide into normal entrance/exit doors and hatches, emergency doors/hatches/windows/openings, and emergency cut-in areas.',
      'Normal doors and hatches may be on either side of the fuselage and often have emergency latch releases that disconnect the hinges and let the door fall free.',
      'Emergency hatches or windows are usually over the wings so descent is relatively easy.',
      'Large aircraft have inflatable or non-inflatable chutes or slides on at least two emergency exit doors; some eject and inflate automatically when the door opens.',
      'The manual cautions firefighters when opening or standing close to these doors.',
      'Knowledge of door operation from inside the aircraft is critical for interior fire and rescue work.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.12, pp. 69–71',
      'Your ATO’s controlled aircraft-door and slide procedure, by aircraft type',
      'Operator familiarisation data for aircraft at your aerodrome'
    ],
    body: `
      <h3>Three escape areas</h3>
      <p>The manual's §6.12 <em>(p. 69)</em>:</p>
      <blockquote>
        <p>There are a wide variety of escape systems on aircraft which are provided
        for normal or emergency evacuation or rescue. These escape areas are
        divided as follows:</p>
        <p>Normal entrance and exit doors and hatches.<br>
        Emergency doors, hatches, windows or other openings.<br>
        Emergency cut-in areas.</p>
      </blockquote>
      <p>Order matters: try the normal route first, then the emergency exits, and cut
      into the skin only as a last resort (§6.13).</p>

      <h3>Doors, hatches and slides</h3>
      <blockquote>
        <p>Doors and hatches are used for normal entry and exit and can be located
        on either side of the fuselage.</p>
        <p>Most normal doors have emergency latch releases that disconnect
        the hinges and permit the door to fall free of the aircraft.</p>
        <p>Emergency hatches or windows are usually found over the wings so
        that the descent is relatively easy.</p>
        <p>Large aircraft have inflatable or non-inflatable chutes or slides
        attached to at least two or more emergency exit doors.</p>
        <p>The slides may be mounted so that they automatically eject and
        inflate when the door is opened.</p>
        <p>Fire fighters should be cautioned when opening or standing to close
        to this type of door.</p>
      </blockquote>
      <p class="caution">A door that falls free and a slide that inflates in seconds
      are both hazards to the rescuer standing in front of it. The manual's caution is
      deliberately general — the exact behaviour differs by aircraft type. Use the
      operator's familiarisation data and the ATO's controlled door procedure; do not
      learn a door from this lesson.</p>

      <p>The figures cited with this section include a view of door operation from
      inside the aircraft and a slide girdle that must be armed. They are cited but not
      shipped, pending rights confirmation.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the escape-area categories and door/slide warnings against the
        current manual; (b) door and slide behaviour for each aircraft type at your
        aerodrome; (c) that an interior rescue procedure covers door operation from
        inside; (d) the rights status of Figures 60–63 before any image is added.
      </div>
    `
  },

  'aaff-c6-s14': {
    id: 'aaff-c6-s14',
    chapter: 6,
    order: 14,
    title: 'Emergency cut-in areas',
    minutes: 15,
    sme: false,
    brief: 'Red-marked “CUT HERE” / “CUT IN” areas — entry through the skin only after every other means has failed.',
    source: 'Course manual p. 72 · Figure 64 (cited, not shipped)',
    points: [
      'Forcible entry through the aircraft skin should only be attempted after all other means of entry has failed.',
      'Military, cargo and passenger aircraft have distinctive identification points for forcible entry.',
      'These areas are bordered with red markings and stencilled with the words “CUT HERE”.',
      'Some civilian aircraft use “CUT IN” marks instead.',
      'The marks identify where the manufacturer expects a cut — the controlled procedure still governs how and with what.',
      'This section closes Chapter 6 and links directly to Chapter 5’s tool safety rules.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6 §6.13 and Figure 64, p. 72',
      'Chapter 5 of the same manual — Forcible Entry Tools and scene safety',
      'Your ATO’s controlled forcible-entry procedure and aircraft-type familiarisation data'
    ],
    body: `
      <h3>The rule, verbatim</h3>
      <p>The manual's §6.13 <em>(p. 72)</em>:</p>
      <blockquote>
        <p>Forcible entry through the skin of the aircraft should only be attempted after
        all other means of entry has failed. Military, cargo and passenger type
        aircraft have distinctive identification points for forcible entry.
        They are bordered with “RED” markings and are stenciled with the words
        “CUT HERE”, some civilian aircraft have “CUT IN” marks.</p>
      </blockquote>
      <p>"Only after all other means of entry has failed" is the controlling sentence.
      The red markings tell you <em>where</em> a manufacturer expects a cut; they do not
      override the scene-safety and tool rules from Chapter 5.</p>

      <p class="caution">Before cutting: recall Chapter 5’s requirements — the aircraft
      must be stable, the scene rendered safe, the battery disconnected where wiring
      may be cut, and vapour/flammable conditions checked. Figure 64 shows the markings
      and is cited but not shipped. No cutting technique is given here.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the cut-in rule and markings against the current controlled manual;
        (b) the actual marked areas on aircraft types at your aerodrome; (c) that the
        cutting method is taught from Chapter 5 and the practical syllabus, not from
        this lesson; (d) the rights status of Figure 64 before any image is added.
      </div>
    `
  }

});
