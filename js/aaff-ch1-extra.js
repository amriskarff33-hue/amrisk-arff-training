/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 1 — remaining sections
   ============================================================================

   Loaded after programme-lessons.js, which declares PROGRAMME_LESSONS.
   Every lesson here is a DRAFT authored against AM RISK's own controlled
   course manual. Safety-critical wording is quoted verbatim, and every
   lesson carries an SME-check note. Nothing here claims SME sign-off.
   ========================================================================= */

'use strict';

Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], {

  'aaff-c1-s5': {
    id: 'aaff-c1-s5',
    chapter: 1,
    order: 5,
    title: 'Airfield markings',
    minutes: 20,
    sme: false,
    brief: 'White identifies, red forbids, yellow holds — how holding positions, ILS critical areas and the painted X control where a vehicle may and may not go.',
    source: 'Course manual p. 17 · Figures 6–7',
    points: [
      'Coloured markings identify areas: white for runway numbers, letters, landing zone bars and striping; red for restricted areas; yellow for hold bars, taxiways and ILS critical areas.',
      'Red means permission must be given before crossing a red line into a restricted area — fire lanes and no-entry areas are not discretionary.',
      'A holding position is four yellow lines, two solid and two dashed, extending across the taxiway; it acts like a stop sign for vehicles and aircraft.',
      'From the solid-line side you must stop until clearance is given; from the dashed-line side the holding position does not apply.',
      'No vehicle is allowed close to an operating ILS system; the ILS critical area is where holding position markings are found.',
      'A taxiway has a single yellow centreline; a painted or lighted X on a runway or taxiway means it is closed to aircraft and vehicle operations.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.5 and Figures 6–7, p. 17',
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (markings and holding positions)',
      'Your aerodrome manual and AIP entry (holding positions, ILS critical area procedures, closed runways and taxiways)'
    ],
    body: `
      <h3>Colour is instruction, not decoration</h3>
      <p>The manual opens with the purpose <em>(p. 17)</em>:</p>
      <blockquote>
        <p>Colored markings are used at airports for identification. The colors commonly
        use are red, yellow and white.</p>
      </blockquote>
      <p>White tells you what a surface <em>is</em>. Red tells you to stay out. Yellow
      tells you to stop and ask. Learn the three as actions, not as a colour chart —
      you will be reading them from a moving vehicle at night.</p>

      <h3>White and red</h3>
      <blockquote>
        <p>White is used for runway identification numbers, letters, landing zone bars
        and striping.</p>
        <p>Red is used to designate restricted areas such as fire lanes and no entry
        areas. Permission must be given prior to crossing a red line into a restricted
        area.</p>
      </blockquote>
      <p>Note the operational word: <strong>permission</strong>. A red line is not a
      suggestion to take care; it is a boundary you do not cross until someone in
      authority says so. In an emergency that permission still has to come from the
      correct authority — check who in your AEP can grant it.</p>

      <h3>Yellow: the holding position</h3>
      <p>The manual's wording <em>(p. 17)</em>:</p>
      <blockquote>
        <p>Yellow is used for hold bars, taxiways and instrument landing systems (ILS)
        critical areas. Yellow may also mark non-load bearing surfaces. Holding
        positions act like stop signs for all vehicles or aircraft using taxiways. It
        consists of four yellow lines – two are solid and two are dashed which extend
        across the entire taxiway.</p>
      </blockquote>
      <p>The side you approach from decides what you do <em>(p. 17)</em>:</p>
      <blockquote>
        <p>If you approach the holding position from the solid line side, the vehicle
        or aircraft must stop until clearance is given to cross. When approached from
        the dashed line side, the hold position marking is not applicable.</p>
      </blockquote>

      {{photo:aaff-fig06-holding-position}}

      <h3>The ILS critical area</h3>
      <blockquote>
        <p>Areas where hold position markings can be found is the ILS critical area.
        No vehicle is allowed close to the ILS system when in operation.</p>
      </blockquote>

      {{photo:aaff-fig07-ils-holding}}

      <p class="caution">An operating ILS is not something you assess for yourself. The
      tower or the published procedure tells you when the critical area is active.
      "No vehicle is allowed close" means exactly that — do not improvise a closer
      staging point because the road looks clear.</p>

      <h3>Centreline and closure</h3>
      <blockquote>
        <p>A taxiway has a single yellow line down the centerline along its length. A
        painted or lighted “X” on a runway or taxiway means that runway or taxiway is
        closed to aircraft and vehicle operations. <em>— course manual, p. 17</em></p>
      </blockquote>
      <p>An X is an absolute closure for <strong>vehicles as well as aircraft</strong>.
      That is easy to miss: the sign is painted for pilots, but the manual explicitly
      includes vehicle operations. A NOTAM or a closed marking is part of your pre-
      response route check, not something to discover at the threshold.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) holding-position markings, ILS critical-area procedures and the
        authority for crossing red lines against the current ICAO Annex 14 Volume I
        Chapter 9, your AIP entry and your AEP; (b) how your aerodrome declares a
        runway or taxiway closed and how that reaches the RFF crew; (c) that the
        solid/dashed-side rule is reproduced accurately from the controlled manual;
        (d) that Figures 6 and 7 are used with the operator's authorisation and
        credited as in the captions.
      </div>
    `
  },

  'aaff-c1-s6': {
    id: 'aaff-c1-s6',
    chapter: 1,
    order: 6,
    title: 'Airport signs',
    minutes: 20,
    sme: false,
    brief: 'Red panels command, yellow panels direct and locate — the six sign families a responder reads while driving the aerodrome.',
    source: 'Course manual pp. 17–19 · Figures 8–9',
    points: [
      'The six sign types are mandatory instruction, location, direction, destination, information and runway distance remaining signs.',
      'Mandatory instruction signs carry information that must be adhered to: holding positions, runway intersections, ILS critical areas, runway approach and entry signs.',
      'Runway hold position signs have white inscriptions on a red background — red is a command, not advice.',
      'Location signs identify which runway or taxiway you are on; direction, destination and information signs have black inscriptions on yellow backgrounds.',
      'Runway distance remaining signs show the runway left in thousand-foot increments or metres to the threshold.',
      'Read the colour first, then the text — at speed you need the command before the detail.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.6 and Figures 8–9, pp. 17–19',
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (signs)',
      'Your aerodrome manual and AIP entry (sign inventory, mandatory instruction signs and local variations)'
    ],
    body: `
      <h3>Read the colour before the text</h3>
      <p>The manual lists the sign families, then defines them <em>(pp. 17–19)</em>:</p>
      <blockquote>
        <p>The six different types of signs used at airports are mandatory instruction
        signs.</p>
        <p>Location signs, direction signs, destination signs, information signs and
        runway distance remaining signs.</p>
      </blockquote>
      <p class="caution">The first sentence reads awkwardly in the controlled manual —
      it names one sign type before listing the other five. Read the two sentences
      together: they give six families, of which mandatory instruction is the first.
      Do not quote the first sentence on its own, and let the SME confirm the intended
      wording before it is taught.</p>

      <h3>Mandatory instruction signs — the ones you obey</h3>
      <blockquote>
        <p>Mandatory instruction signs – They provide information that must be adhered
        to. They Include identification of holding positions, runway intersections,
        ILS critical areas, runway approach and entry signs.</p>
        <p>Runway hold position signs have white inscriptions on a red background.</p>
      </blockquote>
      <p>Red background, white text: stop or do not enter. This is the same message as
      the red painted line in §1.5, repeated at eye height so you cannot miss it. If
      the tower has not cleared you across, a red sign is where you wait.</p>

      <h3>Location, direction, destination</h3>
      <blockquote>
        <p>Location signs identify which runway or taxiway you are on and identify
        specific locations on the airport.</p>
        <p>Direction signs identify the direction of taxiways leading out from an
        intersection. They have black inscriptions on a yellow background.</p>
        <p>Destination signs indicate destinations such as runways, terminals and cargo
        areas on the airport. Destination signs have black inscriptions on a yellow
        background.</p>
      </blockquote>
      <p>Yellow with black text answers "where am I" and "which way do I go". It does
      not give permission to enter a runway — that is still the red sign's job. If a
      yellow direction sign and a red hold sign disagree about where you can go, the
      red one wins.</p>

      {{photo:aaff-fig08-information-signs}}

      <h3>Information and distance remaining</h3>
      <blockquote>
        <p>Information signs provide pilots with information such as applicable radio
        frequencies or noise-abatements procedures. These signs have yellow
        backgrounds with black inscriptions. Runway distance remaining signs indicate
        the distance of runway remaining. The number displayed, in thousand-foot
        increments or how many meters of runway left before the threshold.</p>
        <em>— course manual, p. 19</em>
      </blockquote>
      <p>The distance-remaining number gives you a quick spatial reference when a
      position call is sparse: a "35" means roughly 3 500 feet of runway left, if your
      aerodrome uses that convention. Confirm the units your aerodrome uses — the
      manual mentions both feet and metres, and mixing them up is exactly the sort of
      error that costs time at an accident.</p>

      {{photo:aaff-fig09-airport-signs}}

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the six sign families, colours and inscriptions against the
        current ICAO Annex 14 Volume I Chapter 9 and your aerodrome manual; (b) the
        units and convention used on your runway distance remaining signs; (c) the
        intended wording of the opening sentence in §1.6, which is ambiguous in the
        controlled manual; (d) that Figures 8 and 9 are used with the operator's
        authorisation and credited as in the captions.
      </div>
    `
  },

  'aaff-c1-s7': {
    id: 'aaff-c1-s7',
    chapter: 1,
    order: 7,
    title: 'Grid maps',
    minutes: 15,
    sme: false,
    brief: 'One gridded map, out to at least 10 km from the tower, in the hands of everyone who might respond — so a location is a square reference, not a description.',
    source: 'Course manual p. 19 · Figure 11',
    points: [
      'A standardised grid map of not less than 10 km from the control tower must be available to all concerned with aircraft fire protection.',
      'Mutual aid departments must understand how to read the same grid; maps use rectangular or square coordinates.',
      'The grid must include the emergency response area outside the airport, not just the aerodrome boundary.',
      'Standard map symbols mark streams, marshes, wooded areas and ground surfaces; add landmarks like water, roads, bridges and rivers that are not normally shown.',
      'In an emergency the scene location should be described in terms of the grid system.',
      'Others with legitimate interests must have access to the maps — a grid only works if every agency has the same one.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.7 and Figure 11, p. 19',
      'Your aerodrome emergency plan (grid map version, distribution and mutual-aid copies)',
      'Mutual aid agencies’ operating procedures (grid reference format and map edition)'
    ],
    body: `
      <h3>Why a grid beats a description</h3>
      <p>"About two kilometres past the factory, near the bend" works when everyone
      knows the area. It fails the moment a mutual-aid crew from another district joins
      the response. The manual's requirement <em>(p. 19)</em>:</p>
      <blockquote>
        <p>It is essential that a standardized grid map of the area, of not less than
        10 kilometers from control tower be available to all concerned with aircraft
        fire protection.</p>
      </blockquote>
      <p>Three words carry the whole idea: <strong>standardized</strong>,
      <strong>not less than</strong>, and <strong>all concerned</strong>. One map, wide
      enough to cover the off-aerodrome crash, in the hands of every agency that will
      turn up.</p>

      <h3>Mutual aid has to read the same map</h3>
      <blockquote>
        <p>It is important that mutual aid departments understand how to read the grid
        maps. Grid maps marked either using rectangular or square coordinates.
        Whatever the type of map chosen; the grid map must include an area encompassing
        the emergency response area outside the airport.</p>
      </blockquote>
      <p>The type of grid matters less than everyone using the same one. If the
      airport uses square coordinates and the municipal service uses a street atlas,
      the handover breaks. Train the exchange with the mutual-aid crews, not just
      inside the fire station.</p>

      {{photo:aaff-fig11-grid-map}}

      <h3>What goes on the map</h3>
      <blockquote>
        <p>Standard map symbols may be used for indicating, streams, marshes, wooded
        areas, or any type of ground surface. The addition of landmarks such as bodies
        of water, roads, bridges, rivers and other features not normally shown on a map
        is necessary so that a complete description can be given to responding
        emergency services.</p>
      </blockquote>
      <p>And the operational use <em>(p. 19)</em>:</p>
      <blockquote>
        <p>In an emergency, the location of the emergency scene should be described in
        terms of the grid system. It is also important that others with legitimate
        interests have access to these maps.</p>
      </blockquote>
      <p>A grid reference is a shared fact. A landmark description is an opinion about
      what the other person will recognise. Use the grid, and check that the map in the
      municipal crew's vehicle is the same edition as the one in your station.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the 10 km extent and grid format against the current
        aerodrome emergency plan and your AEP-approved map set — the manual is a 2021
        course document, so check the figure has not changed; (b) that the mutual-aid
        agencies actually hold the current map edition and use the same reference
        format; (c) that access rules for "others with legitimate interests" match
        your aerodrome's security and AEP procedures; (d) that Figure 11 is used with
        the operator's authorisation and credited as in the caption.
      </div>
    `
  },

  'aaff-c1-s8': {
    id: 'aaff-c1-s8',
    chapter: 1,
    order: 8,
    title: 'Airport topography',
    minutes: 15,
    sme: false,
    brief: 'The shape of the ground decides your response route, which way a fuel spill runs and how a fire spreads up a slope.',
    source: 'Course manual pp. 20–21 · Figure 10',
    points: [
      'Topography is the natural and constructed features of the earth’s surface; the fire fighter should know the layout of the airport and its surroundings.',
      'Topography determines response routes for vehicles and the direction fuel drainage will take after a spill.',
      'Varying elevations change how a crash fire spreads — predict the spread before committing crews.',
      'Most accidents occur within the critical rescue and firefighting access area of a runway; the overrun and undershoot areas are the high-risk ground.',
      'Read the ground and the drainage before you position, not after.',
      'Combine topography with the grid map (§1.7): the grid gives the location, the topography gives the approach and the hazard.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.8 and Figure 10, pp. 20–21',
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (critical rescue and firefighting access area)',
      'Your aerodrome manual and site survey (levels, drainage, overrun and undershoot areas)'
    ],
    body: `
      <h3>The ground is an active part of the incident</h3>
      <p>The manual's definition and reason <em>(p. 20)</em>:</p>
      <blockquote>
        <p>Topography is composed of features of the earth’s surface, both natural and
        constructed. The airport fire fighter should know the topographic layout of both
        the airport and its surroundings area.</p>
        <p>It is important when determining response routes for vehicles and fuel
        drainage direction when a fuel spill has occurred. Topography is also important
        when predicting fire spread if an aircraft crashes and catches fire in an area
        that has varying elevations.</p>
      </blockquote>
      <p>Three operational uses sit in that short paragraph: <strong>where you drive</strong>,
      <strong>where the fuel goes</strong>, and <strong>where the fire goes</strong>. All
      three are decided by the shape of the ground before you arrive.</p>

      {{photo:aaff-fig10-critical-access-area}}

      <h3>The ground the accidents happen on</h3>
      <p>Figure 10's own caption states it plainly <em>(p. 21)</em>: most accidents
      occur within the critical rescue and firefighting access area of a runway, and
      the illustration marks the overrun and undershoot areas in red. That is why
      response capability is specified to any point on the movement area — the
      accident does not choose a convenient spot for you.</p>
      <p class="caution">A slope changes more than the view. Fuel runs downhill, fire
      climbs uphill, and a heavy appliance has a different stopping distance on a
      gradient. Walk the overrun and undershoot areas of your runways in daylight
      before you need to drive them at night.</p>

      <h3>Use it with the grid, not instead of it</h3>
      <p>The grid map in §1.7 tells you <em>where</em> the scene is. Topography tells you
      <em>how to get there</em> and <em>what the ground will do once you arrive</em>. A
      crew that has both can choose a route that approaches from the upwind, uphill
      side and avoids driving into the drainage path. A crew that has only the grid can
      still arrive — from the wrong direction.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the critical rescue and firefighting access area definition against
        the current ICAO Annex 14 Volume I Chapter 9 and your aerodrome manual; (b) the
        actual levels, drainage directions and overrun/undershoot ground at your
        aerodrome from the current site survey; (c) that Figure 10 is used with the
        operator's authorisation and credited as in the caption.
      </div>
    `
  },

  'aaff-c1-s9': {
    id: 'aaff-c1-s9',
    chapter: 1,
    order: 9,
    title: 'Roads and bridges',
    minutes: 15,
    sme: false,
    brief: 'Service roads get you to the far end of the aerodrome; bridges decide whether your appliance gets there at all.',
    source: 'Course manual p. 21',
    points: [
      'Roads and bridges carry normal vehicle traffic on and around the airport; service roads reach runways and remote parts.',
      'Some roads may not be suitable for emergency vehicles, especially in adverse weather.',
      'ARFF personnel should know the load limits of bridges and roads in the area.',
      'Perimeter fencing protects airport facilities from vandals and intruders and keeps people and animals out of restricted areas.',
      'A route that works in a car in dry weather may not carry a loaded fire appliance in rain.',
      'Check load limits and access points before an emergency, not from inside the cab on the way to one.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.9, p. 21',
      'Your aerodrome emergency plan (response routes, alternate routes and access points)',
      'Local authority bridge and road load ratings; aerodrome perimeter security procedures'
    ],
    body: `
      <h3>The route is part of the equipment</h3>
      <p>The manual is brief and practical <em>(p. 21)</em>:</p>
      <blockquote>
        <p>These roads and bridges are used for normal vehicle traffic on and around the
        airport. Service roads are used to reach the runways and other remote parts of
        the airport. Some roads may not be suitable for emergency vehicles especially
        in adverse weather conditions.</p>
      </blockquote>
      <p>A service road is only a response route if your appliance can actually use it.
      Width, surface, gradient and weather all decide that. Drive the routes with the
      vehicle you will respond in, in the worst weather you are likely to meet — not
      in a light vehicle on a dry day.</p>

      <h3>Load limits</h3>
      <blockquote>
        <p>ARFF personnel should know the load limits of bridges roads in the area.</p>
      </blockquote>
      <p>The manual's wording is rough; the point is not. A bridge that carries a car
      may not carry a loaded foam tender. A bridge you cannot cross is a route you do
      not have, and discovering that on scene costs the whole response time. Record the
      limits and the alternate route where the crew can see them before the call.</p>

      <h3>Perimeter and access</h3>
      <blockquote>
        <p>Airport facilities require protection from vandals and intruders. For
        security purposes, most airports provide perimeter fencing to keep peoples and
        animals out and from reaching restricted areas on the airport.</p>
      </blockquote>
      <p>Fencing protects the aerodrome, but it also defines where you can get in. Know
      your authorised gates, how they are opened, and who can authorise entry — and
      remember that a gate is a controlled boundary even during an emergency. The
      security procedure and the emergency plan have to agree, and that is worth
      checking with the aerodrome security officer before the next exercise.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) response routes, load limits and alternate routes against the
        current AEP and the local authority's bridge/road ratings; (b) gate access and
        perimeter-security procedures with the aerodrome security officer; (c) the
        intended wording of the load-limit sentence, which is ungrammatical in the
        controlled manual.
      </div>
    `
  },

  'aaff-c1-s10': {
    id: 'aaff-c1-s10',
    chapter: 1,
    order: 10,
    title: 'Water supply',
    minutes: 15,
    sme: false,
    brief: 'Fixed hydrants, mobile tenders and pre-arranged tankers — where the water comes from when the aerodrome knows it is short.',
    source: 'Course manual pp. 21–22',
    points: [
      'Availability of water for fire suppression is of vital importance to fire personnel.',
      'There are basically two types of water supply: common fixed systems and mobile supplies.',
      'Hydrants along aircraft operational areas may be located underground.',
      'Common mobile supplies are fire apparatus, water tankers and tenders.',
      'Airports known to be deficient in water supplies must have pre-determined arrangements for water tankers to be dispatched when needed.',
      'A pre-arrangement only works if the dispatch trigger, contact and response time are known to the crew before the incident.'
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.10, pp. 21–22',
      'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (rescue and firefighting water supply)',
      'Your aerodrome emergency plan and water-supply agreement (hydrant locations, tanker dispatch arrangements)'
    ],
    body: `
      <h3>Water decides how long you can fight</h3>
      <p>The manual's opening is unqualified <em>(p. 21)</em>:</p>
      <blockquote>
        <p>The availability of water for fire suppression is of vital importance to fire
        personnel. There basically two type of water supplies.</p>
        <p>Common fixed systems and mobile supplies.</p>
      </blockquote>
      <p>Fixed systems are your first water; mobile supplies are what keep you in the
      fight once the fixed system is exhausted or out of reach. Know both before the
      call — a tender arriving at an empty hydrant has lost time it cannot recover.</p>

      <h3>Fixed: hydrants, including underground ones</h3>
      <blockquote>
        <p>Hydrants located along aircraft operational areas may be located underground.</p>
      </blockquote>
      <p>An underground hydrant is invisible until you know where it is. Mark them on
      the station map and the grid map, check the covers are clear after works or
      weather, and confirm the pressure and outlet sizes your appliances can use.</p>

      <h3>Mobile: apparatus, tankers and tenders</h3>
      <blockquote>
        <p>Common water supplies come in the form of fire apparatus or water tankers or
        tenders. Airports that are known to deficient of water supplies, must have made
        pre-determined arrangements for water tankers to be dispatched in the time of
        need.</p>
      </blockquote>
      <p>The operative words are <strong>pre-determined</strong> and <strong>in the time
      of need</strong>. An arrangement on paper is not a water supply until someone can
      trigger it at 03:00. Check who calls the tankers, what number they use, how long
      they take to arrive, and whether the AEP exercise has actually tested it. A known
      deficiency that nobody has rehearsed is still a deficiency.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the water-supply requirement and any quantity figures against the
        current ICAO Annex 14 Volume I Chapter 9 and your aerodrome's category; (b)
        hydrant locations, underground covers and outlet sizes from the current
        aerodrome manual; (c) the tanker dispatch arrangements and tested response times
        in the AEP; (d) the intended wording of the two ungrammatical sentences above.
      </div>
    `
  },

  'aaff-c1-s11': {
    id: 'aaff-c1-s11',
    chapter: 1,
    order: 11,
    title: 'Aircraft arresting barriers',
    minutes: 15,
    sme: false,
    brief: 'What an arresting barrier is for, whose job it is to operate it, and why a responder treats it as a tower-controlled system.',
    source: 'Course manual p. 22',
    points: [
      'The main purpose is to stop an aircraft safely when it would otherwise run off the end of the runway on landing or an aborted take-off.',
      'The primary aim is to save the lives of the pilot and crew; the secondary purpose is to prevent damage to the aircraft and landing facilities.',
      'These systems are operated by control tower personnel.',
      "A responder does not operate the barrier — the crew's job is to know what it does and where it is when responding to an overrun.",
      "Life safety comes before equipment protection in the manual's own ordering of purposes.",
      "Know your aerodrome's barrier type, location and the tower's operating procedure from the aerodrome manual."
    ],
    refs: [
      'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.11, p. 22',
      'Your aerodrome manual and AIP entry (arresting system type, location and operating authority)',
      'Your aerodrome emergency plan (overrun response and tower/RFF coordination)'
    ],
    body: `
      <h3>A safety system, not a fire-fighting tool</h3>
      <p>The manual gives the purpose and the priority <em>(p. 22)</em>:</p>
      <blockquote>
        <p>The main purpose of aircraft arresting barriers is to stop an aircraft safely,
        which may for any reason otherwise run off the end of the runway during landing
        of aborted takeoffs.</p>
        <p>The primary aim is to save the lives of the pilot and crew.</p>
        <p>The secondary purpose is to prevent damage to the aircraft and to landing
        facilities.</p>
      </blockquote>
      <p>Note the ordering: lives first, equipment second. That is the same ordering the
      responder applies at the scene of an overrun — the barrier is part of the safety
      system that may have already done its job before you arrive.</p>

      <h3>Who operates it</h3>
      <blockquote>
        <p>These systems are operated by the control tower personnel. <em>— course
        manual, p. 22</em></p>
      </blockquote>
      <p>That sentence decides the responder's role. You do not operate the barrier;
      the tower does. Your job is to know it is there, where it is, and what an
      engagement means for your response — the aircraft may be stopped short of the
      overrun area you expected, and the system itself may need to be avoided as you
      approach.</p>

      <p class="caution">Different aerodromes use different arresting systems, and the
      manual does not describe them individually. Do not assume the system at your
      aerodrome behaves like one you have seen elsewhere: read the aerodrome manual and
      the tower's operating procedure, and ask the SME to confirm the local arrangement.</p>

      <div class="lesson-note">
        <strong>SME check before use.</strong>
        Confirm: (a) the type, location and operating procedure of any arresting system
        at your aerodrome against the current aerodrome manual and AIP entry; (b) that
        the tower/RFF handover for an engaged barrier is in the AEP; (c) that the
        primary/secondary purpose wording is reproduced accurately from the controlled
        manual; (d) that any figure used with this lesson is operator-authorised and
        credited.
      </div>
    `
  }

});
