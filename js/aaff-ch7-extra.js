/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 7 — Fueling Operations
   ============================================================================

   Loaded after programme-lessons.js. All lessons here are DRAFTS against
   AM RISK's own controlled course manual (AARFF Issue 1 – 2021), pp. 72–76.

   SAFETY-CRITICAL: spill-size thresholds, the 50 m open-flame distance,
   bonding and grounding requirements and defuelling restrictions are quoted
   verbatim and gated with SME checks. §7.4 uses inconsistent units between
   the small- and large-spill definitions — flagged, NOT silently corrected.
   Figures 7.1 and 65–67 are cited but not shipped (rights unconfirmed).
   ========================================================================= */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c7-s1': {
    id: 'aaff-c7-s1',
    chapter: 7,
    order: 1,
    title: 'Fuel storage and distribution facilities',
    minutes: 15,
    sme: false,
    brief: 'Know where fuel is stored, distributed and dispensed — and where every shutoff valve is — before an incident happens.',
    source: 'Course manual p. 72 · Figures 7.1 and 65 (cited, not shipped)',
    points: [
      'ARFF personnel must have a working knowledge of the airport’s fuel storage and distribution facilities.',
      'The facilities are fuel storage tanks or supply pipeline, fuel distribution systems or loading areas, and ramp areas where aircraft are fuelled.',
      'Personnel must be able to locate these facilities on a map and know the function and operation of shutoff valves.',
      'Regular site visits are required to become familiar with location, function and operation.',
      'This is a familiarisation duty, not a call-out task — learn the layout before you need it.',
      'Figure 7.1 (a typical fuel farm) and Figure 65 (a typical fuel depot) are cited but not shipped.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 7 §7.1, p. 72',
      'Your aerodrome fuel-farm map and valve schedule (current controlled version)',
      'Your aerodrome emergency plan (fuel facility incidents)'
    ],
    body: `
      <h3>What ARFF must know</h3>
      <p>The manual's §7.1 <em>(p. 72)</em>:</p>
      <blockquote>
        <p>ARFF personnel must have a working knowledge of the distribution and
        storage facilities at the airport. These facilities include the following:</p>
        <p>• Fuel storage tanks or supply pipeline.<br>
        • Fuel distribution systems or loading areas.<br>
        • Ramp areas where aircraft are fuelled.</p>
        <p>ARFF personnel must be able to locate these facilities on a map and also
        know the function and operation of shut off valves. ARFF personnel should
        visit these sites on a regular basis to become familiar with the location,
        function and operation.</p>
      </blockquote>
      <p>Three requirements sit in that paragraph: <strong>know the facilities, find them
      on a map, and know the shutoff valves</strong>. The last one is what turns a map
      into an operational tool — during a fuel incident, someone has to stop the flow.</p>

      <p class="caution">Figure 7.1 (fuel farm) and Figure 65 (fuel depot) are cited
      but not shipped; their rights have not been confirmed. Use your aerodrome's own
      controlled map and valve schedule instead of a generic illustration.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the facility list against the current controlled manual; (b) that
        your station holds a current fuel-farm map and valve schedule and that crews
        visit the sites regularly; (c) that the AEP names who operates each shutoff;
        (d) the rights status of Figures 7.1 and 65 before any image is added.
      </div>
    `
  },

  'aaff-c7-s2': {
    id: 'aaff-c7-s2',
    chapter: 7,
    order: 2,
    title: 'Basic fuelling and bonding/grounding',
    minutes: 20,
    sme: false,
    brief: 'Static electricity can ignite vapour — bonding equalises potential, but only with maintained equipment and an approved connection sequence.',
    source: 'Course manual pp. 73–74 · Figure 66 (cited, not shipped)',
    points: [
      'Fuelling happens at all hours, in adverse weather and alongside other servicing operations; numerous fires have occurred during ground servicing.',
      'Carelessness and lax surveillance are cited as causes; all safety, fuelling, fire protection, operations and maintenance personnel should know the procedures and precautions.',
      'Aircraft can build a static charge when moving or at rest; bonding equalises electrostatic potential between the fuelling vehicle and the aircraft or loading facility.',
      'Bonding must use properly maintained equipment connected to unpainted metallic surfaces.',
      'Fuel movement creates static electricity; a spark from a static charge can ignite flammable vapour.',
      'An approved sequence for connecting bonding cables must always be followed.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 7 §§7.2–7.3 and Figure 66, pp. 73–74',
      'Your ATO’s controlled fuelling and bonding procedure',
      'Your aerodrome fuel operator’s current bonding-cable sequence and inspection record'
    ],
    body: `
      <h3>Why ground servicing burns</h3>
      <p>The manual's §7.2 <em>(p. 73)</em>:</p>
      <blockquote>
        <p>Fuelling operations are done at all hours, under adverse weather
        conditions, and are performed concurrently with a number of other
        aircraft servicing operations. Numerous fires in aircraft and ground
        servicing equipment have occurred during ground servicing operations.</p>
        <p>Some of these fires are attributed to carelessness, which reflects
        laxity in maintaining rigid surveillance over these operations. All
        personnel responsible for safety, fuel servicing, fire protection,
        operations and maintenance activities should be acquainted with the
        procedures, precautions and standards.</p>
      </blockquote>
      <p>"At all hours" and "adverse weather" are not excuses — they are the normal
      conditions in which this hazard operates. ARFF is part of the group that must
      know the procedures, not just the fuel operator.</p>

      <h3>Bonding, verbatim</h3>
      <p>The manual's §7.3 <em>(p. 73)</em>:</p>
      <blockquote>
        <p>The elimination of static electricity is of paramount importance in
        fuelling operations. Aircraft are like any vehicle with rubber tyres,
        can build up a static charge when moving or at rest, therefore
        bonding equalizes the electrostatic potential between the fuelling
        vehicle and the aircraft or loading facility.</p>
        <p>Bonding should only be done with properly maintained equipment
        connected to unpainted metallic surfaces. Static electricity is
        created by the movement of the fuel. The electric spark from a static
        charge is adequate to ignite the flammable vapors.</p>
        <p>An approved sequence for connecting bonding cables during
        fuelling operations should always be adhered to.</p>
      </blockquote>
      <p class="caution">Safety-critical: "properly maintained equipment",
      "unpainted metallic surfaces" and "an approved sequence" are conditions the
      manual states but does not define. Get the actual cable sequence and inspection
      standard from the fuel operator's controlled procedure — do not infer a sequence
      from this lesson. Figure 66 is cited but not shipped.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the bonding requirements against the current controlled manual and
        the fuel operator's procedure; (b) the approved connection sequence for your
        aerodrome; (c) who is responsible for surveillance during fuelling; (d) the
        rights status of Figure 66 before any image is added.
      </div>
    `
  },

  'aaff-c7-s3': {
    id: 'aaff-c7-s3',
    chapter: 7,
    order: 3,
    title: 'Fuel spills: response and size thresholds',
    minutes: 25,
    sme: false,
    brief: 'Stop the flow, stop operations, evacuate — and a size threshold whose units are inconsistent in the manual. Quoted, flagged, not corrected.',
    source: 'Course manual pp. 74–75 · Figure 67 (cited, not shipped)',
    points: [
      'Each spill is treated individually: size, liquid type, wind and weather, equipment, aircraft occupancy and available personnel all matter.',
      'A leak from servicing hoses or equipment requires the emergency shutoff valve to be closed immediately; operations stop until the fuel dissipates and repairs are done.',
      'A leak from a filler opening, vent line or tank seam stops fuelling at once; shut off electrical power and evacuate the aircraft and area.',
      'The manual calls a small spill one not more than 10 feet or 50 square metres, not continuing, with a firefighter posted with an extinguisher.',
      'It calls a large spill one over 10 feet and over 50 square feet, or continuing — ARFF summoned immediately and the area evacuated if the aircraft is seriously threatened.',
      'The units differ between the two definitions (m² vs ft²); the manual does not reconcile them. Ask the SME — do not correct silently.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 7 §§7.4–7.4.2, pp. 74–75',
      'Your aerodrome fuel-spill response plan (current controlled version)',
      'Your ATO’s controlled spill-classification and evacuation procedure'
    ],
    body: `
      <h3>Treat each spill on its facts</h3>
      <p>The manual's §7.4 <em>(p. 74)</em>:</p>
      <blockquote>
        <p>Each spill will be treated as an individual case because of such
        variables as the size of spill, type of flammable liquid involved, wind
        and weather conditions, equipment, aircraft occupancy, emergency
        equipment and personnel.</p>
      </blockquote>
      <blockquote>
        <p>If fuel is discovered leaking or spilling from fuel servicing hoses or
        equipment, the emergency shut off valve should be closed immediately.</p>
        <p>Operations should be stopped until the spilled fuel has dissipated,
        and repairs completed. If fuel is discovered leaking or spilling from
        an aircraft filler opening, vent line or tank seams during fuelling
        operations, the fuelling operation should be stopped at once.</p>
        <p>In these instances, shut off electrical power and evacuate the
        aircraft and area.</p>
      </blockquote>
      <p>The sequence is clear: <strong>stop the flow → stop operations → remove
      ignition sources → evacuate</strong>. The distinction between a hose leak and a
      leak from the aircraft itself ends in the same place: stop and evacuate.</p>

      <h3>The thresholds, quoted verbatim — with an open item</h3>
      <blockquote>
        <p><strong>7.4.1 Small spills</strong> — Small spills not of not more than 10 feet
        or 50 square meters in area in dimension and not of a continuing nature
        should have fire personnel posted with a fire extinguisher in case a
        fire does break out.</p>
        <p><strong>7.4.2 Large fuel spills</strong> — The ARFF personnel should be
        summoned immediately when large fuel spills occur of over 10 feet and
        over 50 square feet in an area or spills of a continuing nature.
        Anyone in the spill area must be evacuated at once if spill
        presents a serious threat to the aircraft.</p>
      </blockquote>
      <blockquote>
        <p>Do not permit anyone to walk through the liquid area or spill.
        If any person is sprayed with fuel or has had his clothing
        soaked with fuel, he should be removed to a safe place.</p>
      </blockquote>
      <p class="caution">Safety-critical inconsistency: the small-spill definition uses
      <strong>50 square metres</strong>; the large-spill definition uses
      <strong>50 square feet</strong>. Both are quoted exactly. This is an unresolved
      open item for the SME — do not pick one, average them, or silently convert the
      units. Use your aerodrome's controlled spill-classification procedure until the
      manual is corrected.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the intended units and thresholds for small versus large spills —
        this is an open item, not a settled rule; (b) the evacuation and no-walking
        rules against the current AEP; (c) who closes the emergency shutoff; (d) the
        rights status of Figure 67 before any image is added.
      </div>
    `
  },

  'aaff-c7-s4': {
    id: 'aaff-c7-s4',
    chapter: 7,
    order: 4,
    title: 'Ignition sources and electromagnetic energy',
    minutes: 20,
    sme: false,
    brief: 'No battery connection, no flash photography, no open flame within 50 m — and no radios or cellphones during refuelling.',
    source: 'Course manual p. 75',
    points: [
      'Aircraft batteries should not be connected or disconnected at any time during fuelling operations.',
      'Photographic flash bulbs or electronic flash equipment should not be used.',
      'All open flames are prohibited within 50 metres of any aircraft.',
      'Transferring fuel is hazardous near electromagnetic energy created by operating radar sources.',
      'Portable and mobile radio equipment and cellular telephones should not be used around aircraft while refuelling.',
      'All figures and prohibitions are quoted from 2021 and need SME confirmation against the current controlled procedure.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 7 §§7.5–7.6, p. 75',
      'Your fuel operator’s current fuelling-safety procedure',
      'Your aerodrome manual (radio/telephone restrictions during refuelling)'
    ],
    body: `
      <h3>Ignition sources, verbatim</h3>
      <p>The manual's §7.5 <em>(p. 75)</em>:</p>
      <blockquote>
        <p>Aircraft batteries should not be connected or disconnected at any
        time. Photographic flash bulbs or electronic flash equipment should
        not be used. All open flames should be prohibited within 50 meters
        of any aircraft.</p>
      </blockquote>
      <p class="caution">Safety-critical: the 50 m open-flame prohibition and the
      absolute battery rule are quoted exactly. Confirm them against the current
      controlled fuel-safety procedure before teaching them as operative limits at
      your aerodrome.</p>

      <h3>Electromagnetic energy</h3>
      <p>The manual's §7.6 <em>(p. 75)</em>:</p>
      <blockquote>
        <p>Transferring fuel is hazardous in proximity of electromagnetic
        energy created by operating radar sources. Portable and mobile
        radio equipment and cellular telephones should not be used around
        aircraft when refuelling operations are being conducted.</p>
      </blockquote>
      <p>This is a reminder that an ignition source need not be a flame or a spark you
      can see. Radar, radios and phones are named in the manual — and ARFF crews
      arriving at a fuelling incident carry radios as standard equipment. Confirm how
      your service reconciles that with the current procedure.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 50 m distance and the battery/flash prohibitions against the
        current controlled procedure; (b) the radio and cellphone rule against your
        service's communications procedure at fuelling incidents; (c) the radar-source
        restriction with the aerodrome's operations staff.
      </div>
    `
  },

  'aaff-c7-s5': {
    id: 'aaff-c7-s5',
    chapter: 7,
    order: 5,
    title: 'Extinguishers, defuelling and general considerations',
    minutes: 20,
    sme: false,
    brief: 'Dry powder ready but positioned out of the spill area — and the rules for draining fuel and ground power units.',
    source: 'Course manual p. 76',
    points: [
      'Fire extinguishers should be located so they will not be in a probable spill area; dry powder extinguishers should be readily available.',
      'Defuelling should never be conducted in a hangar unless it is designed for fuel cell repair operations.',
      'Draining operations present greater hazards because they are harder to accomplish and provisions are seldom convenient.',
      'A flash-proof portable drum with an appropriate funnel should be used; grounding is required and the cable always connected.',
      'Batteries, chargers and other electrical equipment should not be connected, disconnected or operated during fuelling.',
      'Ground power units should be placed as far as practical from fuelling points and tank vents.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 7 §§7.7–7.9, p. 76',
      'Your ATO’s controlled defuelling/draining procedure',
      'Your fuel operator’s equipment standards (flash-proof drums, grounding cables)'
    ],
    body: `
      <h3>Extinguisher placement</h3>
      <p>The manual's §7.7 <em>(p. 76)</em>:</p>
      <blockquote>
        <p>Fire extinguishers should be located so that they will not be in a
        probable spill area should one occur. Dry powder fire extinguishers
        should be readily available should a fire break out.</p>
      </blockquote>
      <p>Read the two sentences together: the extinguisher must be close enough to use
      and positioned where a spill will not take it out of action.</p>

      <h3>Defuelling and draining, verbatim</h3>
      <p>The manual's §7.8 <em>(p. 76)</em>:</p>
      <blockquote>
        <p>Defueling operations should never be conducted in a hanger unless
        it is designed for fuel cell repair operations. Draining operations
        present greater hazards because the procedures are more difficult
        to accomplish and draining provisions are seldom convenient.
        When draining operations are necessary, a flash proof portable
        drum with an appropriate funnel should be used. As in all fuelling
        operations, grounding is required. The grounding cable should
        always be connected.</p>
      </blockquote>
      <p class="caution">"Never ... unless" is an absolute condition in the manual.
      Confirm it and the flash-proof drum requirement against the current controlled
      defuelling procedure — do not extend or relax it from this draft.</p>

      <h3>General considerations</h3>
      <p>The manual's §7.9 <em>(p. 76)</em>:</p>
      <blockquote>
        <p>In addition, aircraft batteries, battery chargers or other electrical
        equipment should not be connected, disconnected, or operated
        during fuelling operations. Ground power units should be placed as
        far as practical from aircraft fuelling points and tank vents in order
        to reduce the danger of igniting any flammable vapors released during
        fuelling operations.</p>
      </blockquote>
      <p>"As far as practical" is a judgement, not a fixed distance. It belongs to the
      person controlling the fuelling operation under the current procedure.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the hangar prohibition and flash-proof drum requirement against
        the current controlled procedure; (b) extinguisher type and placement against
        your ARFF vehicle manifest and the fuel operator's site plan; (c) the ground
        power unit placement rule; (d) that this draft supplies no defuelling technique.
      </div>
    `
  }

});
