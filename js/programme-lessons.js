/* =========================================================================
   AM RISK AND TRAINING — Programme course lessons
   -------------------------------------------------------------------------
   Authored lesson bodies for approved courses that sit outside the 25-course
   ARFF catalogue (those live in js/lessons.js). Every lesson here is tied to
   a page range of the controlled course manual and carries the same draft /
   SME-pending discipline as the rest of the platform.

   Advanced Aircraft Firefighting (AFF-01) — course manual:
     "Advanced Aircraft Rescue and Fire Fighting Course Manual"
     AARFF, Issue 1 — 2021, 148 pages, 12 chapters, 10 days / 80 hours.
   TPM 001 Rev 1 (30/06/2023) course 3 — Revision 0, 03 March 2021.

   To add a lesson: add an object keyed by its id below, set its `chapter`
   and `order`, and add the matching section id to the chapter's `sections`
   array in js/coherence.js if you want it listed before the lesson exists
   (sections derive from this file otherwise). Then add any new source
   references and confirm the page range against the manual.
   ========================================================================= */

'use strict';

const PROGRAMME_LESSONS = {
  'advanced-aircraft-firefighting': {
    'aaff-c1-s1': {
      id: 'aaff-c1-s1',
      chapter: 1,
      order: 1,
      title: 'Introduction and types of airports',
      minutes: 20,
      sme: false,
      brief: 'Why airport familiarisation is a rescue skill, what separates a controlled from an uncontrolled airport, and how the ICAO aerodrome category is actually worked out.',
      source: 'Course manual pp. 11–13 · ICAO Annex 14 Vol I §§9.2.3–9.2.6, Table 9-1, §9.2.41',
      points: [
        'Aircraft fires may develop rapidly and expose nearby aircraft, equipment and structures; the ability to reach any point on the aerodrome quickly — at night and in reduced visibility — is part of the rescue capability.',
        'Airports are either controlled (a control tower manages movements in the air and on the ground) or uncontrolled (no staffed operating tower). Some towers operate part-time — confirm status for the aerodrome and the time of day.',
        'Several agencies classify airports (FAA, ICAO, NFPA). This course and South African aerodrome standards work from the ICAO aerodrome category; do not mix systems.',
        'The ICAO category is set by the longest aeroplanes normally using the aerodrome: overall length first, then fuselage width. If fuselage width exceeds the maximum for the length-based category, the category goes up one.',
        'Category is not a ranking of a town\'s importance and not a count of movements. It is an input into the required level of protection, which is dealt with in the separate ARFF level courses.',
        'Minimum RFF vehicle numbers in Annex 14 §9.2.41 are a Recommendation; confirm how the current SA-CATS 139 adopts them.'
      ],
      refs: [
        'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.1, pp. 11–13',
        'ICAO Annex 14 Volume I — Aerodromes, §9.2.5–§9.2.6 and Table 9-1 (aerodrome category for rescue and firefighting)',
        'ICAO Annex 14 Volume I — Aerodromes, §9.2.41 (minimum number of rescue and firefighting vehicles — Recommendation)',
        'CAR Part 139 and SA-CATS 139 (confirm the current consolidated standard — the library copy is a 2015 amendment proposal)',
        'Your aerodrome manual, AIP entry and aerodrome emergency plan (aerodrome category, tower hours, mutual aid)'
      ],
      body: `
        <h3>Why airport familiarisation is a rescue skill</h3>
        <p>The course manual opens Chapter 1 with the premise behind everything that follows:
        because fires involving aircraft may develop rapidly, the life-hazard potential in
        an aircraft fire is great, and any nearby aircraft, equipment or structures may also
        be exposed. ARFF personnel must be able to respond as quickly as possible
        <em>(course manual, p. 11)</em>.</p>

        <p>Speed on an aerodrome is not only a driving skill. Many airports operate
        continuously, 24 hours a day, even in poor weather. The airport either has its own
        fire service or is supported by local authorities through a mutual-aid agreement.
        Either way, firefighting personnel must be able to <strong>find their way quickly to
        any point on the airport</strong> — at night, and when visibility is reduced. A crew
        that does not know the layout is still searching for the incident; a crew that knows
        it is already driving to it.</p>

        <p>The manual is specific about what familiarity means: the airport layout,
        particularly the runways and their numbering system, together with the taxiways,
        roads, gates and other geographical features peculiar to that airport
        <em>(p. 11)</em>. It also asks ARFF personnel to understand <em>how the runways are
        used</em>. When the wind is light and not a critical factor, controllers may use
        several runways at once to keep traffic moving, so the runway you expect an
        inbound emergency to use may not be the one it gets.</p>

        <p>The manual closes its introduction with a preventive point: even when no one is
        injured, fire destroys expensive property and can affect airport employees. All
        personnel should practise good fire prevention during ground activities and stay
        especially vigilant during the more hazardous operations <em>(p. 11)</em>.</p>

        <h3>Controlled and uncontrolled airports</h3>
        <p>The manual divides airports into two types <em>(p. 11)</em>:</p>
        <blockquote>
          <p><strong>Controlled airports</strong> have control towers which manage aircraft
          movements both in the air and on the ground. <strong>Uncontrolled airports</strong>
          are those which do not have staff and an operating tower.</p>
        </blockquote>
        <p>Do not turn that into a permanent label for a place. The manual notes that some
        airports staff and operate their control tower only during daylight hours and are
        uncontrolled at night — it gives Wonderboom as its example. Tower status is
        something to confirm for the aerodrome and for the time of day you are operating:
        read the current AIP entry, the aerodrome manual and the aerodrome emergency plan.</p>

        <p>Why it matters to ARFF: the tower is how you will normally be alerted, how you get
        clearance to cross runways and taxiways, and who knows which runway an inbound
        emergency is using. In an uncontrolled period, or at an uncontrolled aerodrome,
        those arrangements change — know how they work <em>at your aerodrome</em> before
        you need them. The communications course (ART-18) goes into the detail.</p>

        <h3>Who classifies airports — and which system applies here</h3>
        <p>The manual points out that airports are classified by different agencies, naming
        the Federal Aviation Administration (FAA), the International Civil Aviation
        Organization (ICAO) and the National Fire Prevention Association (NFPA), in order to
        determine the level of fire protection needed <em>(p. 12)</em>. It also tells ARFF
        personnel to work with the <em>authority having jurisdiction</em> (AHJ) to ensure
        the index system used at their airport is met.</p>

        <p>Three consequences for a South African responder:</p>
        <ul>
          <li><strong>Do not mix systems.</strong> An FAA index, an NFPA category and an ICAO
          aerodrome category are different scales. Check which one the document in front of
          you is using before you quote a number.</li>
          <li><strong>ICAO is the governing scale here.</strong> South African aerodrome
          standards adopt the ICAO category table through CAR Part 139 and SA-CATS 139.
          Confirm the current consolidated SA-CATS 139 wording with the aerodrome operator —
          the copy in this app's library is a 2015 amendment proposal.</li>
          <li><strong>Know your own aerodrome.</strong> At a licensed South African
          aerodrome the operator carries the ARFF responsibility under CAR Part 139 and
          the SACAA's standards. Confirm with the operator how the AHJ role is assigned.
          Your aerodrome manual and AIP entry state the category your airport is
          operated at and the aircraft that set it.</li>
        </ul>

        <h3>The ICAO aerodrome category</h3>
        <p>ICAO bases its airport categories on the <strong>longest aircraft using the
        airport</strong> as well as the <strong>fuselage width</strong> of those aircraft
        <em>(course manual, p. 12)</em>. The rule has two steps, and the order matters.
        Annex 14 Volume I puts it this way:</p>
        <blockquote>
          <p>9.2.5 The aerodrome category shall be determined from Table 9-1 and shall be
          based on the longest aeroplanes normally using the aerodrome and their fuselage
          width. <em>— Annex 14 Vol I, §9.2.5</em></p>
          <p>9.2.6 If, after selecting the category appropriate to the longest aeroplane's
          overall length, that aeroplane's fuselage width is greater than the maximum width
          in Table 9-1, column 3, for that category, then the category for that aeroplane
          shall actually be one category higher. <em>— Annex 14 Vol I, §9.2.6</em></p>
        </blockquote>
        <p>In plain terms: <strong>measure the longest aeroplane first, then check its
        fuselage width</strong>. If the width does not fit the category you reached by
        length, move up one category. This is the two-step test the manual reproduces as
        Figure 1 <em>(p. 12)</em> and Annex 14 as Table 9-1.</p>

        <div class="table-scroll">
          <table class="datatable">
            <caption>ICAO aerodrome category (Annex 14 Vol I Table 9-1) and minimum RFF vehicles (Annex 14 §9.2.41; course manual Fig. 2)</caption>
            <thead>
              <tr>
                <th>Category</th>
                <th>Aeroplane overall length</th>
                <th>Max fuselage width</th>
                <th>RFF vehicles (§9.2.41)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>0 m up to but not including 9 m</td><td>2 m</td><td>1</td></tr>
              <tr><td>2</td><td>9 m up to but not including 12 m</td><td>2 m</td><td>1</td></tr>
              <tr><td>3</td><td>12 m up to but not including 18 m</td><td>3 m</td><td>1</td></tr>
              <tr><td>4</td><td>18 m up to but not including 24 m</td><td>4 m</td><td>1</td></tr>
              <tr><td>5</td><td>24 m up to but not including 28 m</td><td>4 m</td><td>1</td></tr>
              <tr><td>6</td><td>28 m up to but not including 39 m</td><td>5 m</td><td>2</td></tr>
              <tr><td>7</td><td>39 m up to but not including 49 m</td><td>5 m</td><td>2</td></tr>
              <tr><td>8</td><td>49 m up to but not including 61 m</td><td>7 m</td><td>3</td></tr>
              <tr><td>9</td><td>61 m up to but not including 76 m</td><td>7 m</td><td>3</td></tr>
              <tr><td>10</td><td>76 m up to but not including 90 m</td><td>8 m</td><td>3</td></tr>
            </tbody>
          </table>
        </div>

        <p><strong>Worked example.</strong> An aeroplane is 45 m long with a fuselage width of
        5.5 m. By length alone it falls in category 7 (39 m up to but not including 49 m),
        whose maximum fuselage width is 5 m. The width exceeds the maximum, so under §9.2.6
        that aeroplane's category is one higher — <strong>category 8</strong>. Confirm the
        actual aircraft and the aerodrome's documented category with the aerodrome operator;
        do not re-categorise an aerodrome from memory.</p>

        <p>The vehicle column in the table is a <em>Recommendation</em> in Annex 14 §9.2.41
        ("should"), reproduced in the course manual's Figure 2 as the ICAO requirement for
        ARFF fire protection. In South Africa, confirm whether and how the current SA-CATS
        139 makes it binding. The numbers of vehicles, the agent quantities and the
        discharge rates are separate requirements and are covered in the ARFF Levels and
        Vehicles courses — this lesson only identifies the category that drives them.</p>

        <h3>What the category is not</h3>
        <ul>
          <li><strong>It is not a popularity rating.</strong> The table is driven by the
          longest aeroplanes <em>normally using</em> the aerodrome and their fuselage width,
          not by how important the town or airport is.</li>
          <li><strong>It is not simply the busiest runway.</strong> A short runway that
          cannot take the largest aircraft does not set the category on its own.</li>
          <li><strong>It is not the level of protection.</strong> The category is the input;
          the level of protection sets the extinguishing agents, discharge rates, response
          time and vehicles the aerodrome must provide. Annex 14 has limited exceptions
          (for example §9.2.3 for low movement numbers) — those belong to the Level
          Determination course, not to a guess on the fireground.</li>
          <li><strong>It is not something to re-classify on the night.</strong> If an
          aircraft larger than the documented category arrives, that is an operational and
          regulatory decision for the operator and SACAA, not a field promotion.</li>
        </ul>

        <h3>Check your own aerodrome before the next lesson</h3>
        <p>Find and write down, from your aerodrome manual, AIP entry or emergency plan:</p>
        <ol>
          <li>the aerodrome's current ICAO category;</li>
          <li>the longest aeroplane normally using the aerodrome, and whether fuselage width
          moved the category up a step;</li>
          <li>whether the tower operates full-time or part-time, and the hours;</li>
          <li>the largest aircraft type normally using the aerodrome (useful when
          checking a new visitor).</li>
        </ol>
        <p>If those four facts are not readily available to the crew, that is a finding to
        take to the aerodrome operator — familiarity with your aerodrome is a safety
        requirement, not a memory test.</p>

        <div class="lesson-note">
          <strong>SME check before use.</strong>
          Confirm against the controlled documents: (a) the current consolidated SA-CATS 139
          category table and §9.2.41 vehicle requirement (the library copy is a 2015
          amendment proposal); (b) your aerodrome's current category, any movements-based
          reduction and tower hours from the AIP and aerodrome manual; (c) that the
          vocabulary used here — aerodrome category, level of protection, AHJ — matches the
          ATO's approved TPM wording. The category figures are quoted from ICAO Annex 14
          Volume I (7th edition, 2016), Table 9-1 and §9.2.41, as held in the source library.
        </div>
      `
    },

    'aaff-c1-s2': {
      id: 'aaff-c1-s2',
      chapter: 1,
      order: 2,
      title: 'Airport traffic patterns',
      minutes: 15,
      sme: false,
      brief: 'How aircraft enter the circuit, why an emergency may come straight in instead — and what the pattern legs tell an ARFF crew about an inbound aircraft\'s position.',
      source: 'Course manual pp. 13–14 · Figure 3',
      points: [
        'Every aircraft entering the airport area flies a traffic pattern unless the air traffic controller directs otherwise.',
        'An aircraft that declares an emergency is given priority and may fly a straight-in or modified approach instead of the pattern — expect it overhead with little warning.',
        'A crew who knows the pattern can place an aircraft from a position call — downwind, base, final — and estimate how long before it is on the runway.',
        'The legs, as the manual defines them: crosswind (at right angles to the landing runway off its upwind leg), downwind (parallel to the runway, opposite direction), base (right angles off the approach end, ending in a 90° turn onto final), and final approach (lined up, heading straight in to land).',
        'The standard pattern is left-hand; the standard right-hand pattern is its mirror image. Confirm which one your aerodrome uses — and when — in the AIP entry.',
        'The pattern is also a timing tool: it tells the fire station roughly how many minutes stand between "downwind" and the aircraft being on your runway.'
      ],
      refs: [
        'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.2 and Figure 3, pp. 13–14',
        'Your AIP entry and aerodrome manual (circuit direction, pattern altitude, runway-in-use rules)',
        'Your aerodrome emergency plan (how the tower passes an inbound emergency\'s position and runway to the RFF crew)'
      ],
      body: `
        <h3>Why the pattern matters to a responder</h3>
        <p>The course manual opens this section with a requirement on the fire crew, not the
        flight crew <em>(p. 13)</em>:</p>
        <blockquote>
          <p><strong>Airport fire fighters must understand the air traffic patterns within the
          vicinity of the airport.</strong> Unless otherwise directed by the air traffic
          controller, all aircraft entering the airport area must do so by flying a traffic
          pattern.</p>
        </blockquote>
        <p>And then it makes the point that changes everything on a bad day:</p>
        <blockquote>
          <p><strong>If an aircraft declares an emergency, that aircraft is given priority and may
          not fly a traffic pattern but rather a straight in or modified approach.</strong>
          <em>— course manual, p. 13</em></p>
        </blockquote>
        <p>Why the manual wants ARFF personnel to know all this <em>(p. 13)</em>:</p>
        <blockquote>
          <p>Airport fire fighters who understand how aircraft enter the traffic pattern will
          know the aircraft's position in relation to the airport runway during inbound
          emergencies.</p>
        </blockquote>
        <p>In other words: the pattern is the language the tower uses to tell you where the
        inbound aircraft is. If you do not speak it, the position calls are noise and you are
        guessing at the staging point.</p>

        {{photo:aaff-fig03-traffic-pattern}}

        <h3>The legs of the pattern</h3>
        <p>The manual defines the components of a typical traffic pattern as follows
        <em>(pp. 13–14)</em>:</p>
        <blockquote>
          <p><strong>Crosswind leg</strong> — the flight path at right angles to the landing runway
          off its upwind leg.</p>
          <p><strong>Downwind</strong> — the flight path parallel to the landing runway in the
          direction opposite to landing. The downwind leg normally extends between the
          crosswind and base leg.</p>
          <p><strong>Base leg</strong> — the flight path at right angles to the runway off the
          approach end. The base leg normally extends from the downwind leg to the intersection
          of the extended runway line. <strong>Aircraft must make a 90-degree turn from the base
          leg before it can begin final approach.</strong></p>
          <p><strong>Final approach</strong> — this portion of the landing pattern in which the
          aircraft is lined up with the runway and is heading straight in to land.</p>
        </blockquote>
        <p class="caution">Notice what the manual does <strong>not</strong> do: it references the
        "upwind leg" in the crosswind definition without listing the upwind leg among the
        components, and Figure 3 shows the whole circuit. Read the definitions and the
        diagram together — the legs are positions in one continuous circuit, not four separate
        places an aircraft might be.</p>

        <h3>What the pattern gives the fire station</h3>
        <p>A pattern gives you two things a straight-in approach does not:</p>
        <ol>
          <li><strong>Position.</strong> "Downwind" or "on final" places the aircraft on the
          aerodrome without a map, provided you know which way the circuit runs.</li>
          <li><strong>Time.</strong> The legs are flown in order — crosswind, downwind, base,
          final. Each one is a rough countdown until the aircraft is on the runway, which is
          when your staging, positioning and access decisions all have to be made.</li>
        </ol>
        <p>An emergency that skips the pattern removes both. A straight-in approach gives you
        a bearing, a closing rate, and whatever notice the tower can pass. Confirm in your
        aerodrome emergency plan <strong>how</strong> the tower passes an inbound emergency's
        position and runway to the fire station — that handover is trained on the
        communications course (ART-18), but it only works if you can interpret what you are
        handed.</p>

        <h3>Left hand is the standard — check which one yours is</h3>
        <p>Figure 3's own caption states it plainly <em>(p. 14)</em>: it shows the
        <em>recommended standard left-hand traffic pattern</em>, and <em>the standard
        right-hand traffic pattern is the opposite</em>. Circuits are normally left-hand so the
        pilot sits on the inside of the turn with the aerodrome in view. Where your aerodrome
        requires right-hand circuits — typically for terrain or noise reasons — that will be
        stated in the AIP entry. Do not carry an assumption from one aerodrome to the next:
        read your own AIP entry and aerodrome manual, and note whether the direction changes
        with runway or time of day.</p>

        <div class="lesson-note">
          <strong>SME check before use.</strong>
          Confirm: (a) your aerodrome's circuit direction, pattern altitude and runway-in-use
          rules against the current AIP entry and aerodrome manual; (b) the exact
          position-reporting phrases and handover your AEP specifies for inbound emergencies,
          and whether they match the terms used here; (c) that the leg definitions quoted
          above are reproduced accurately from the controlled manual (pp. 13–14) and that the
          ATO's approved TPM wording does not differ. Figure 3 is scanned from AM RISK's own
          course manual and is operator-owned material.
        </div>
      `
    },

    'aaff-c1-s3': {
      id: 'aaff-c1-s3',
      chapter: 1,
      order: 3,
      title: 'Runway and taxiway numbering',
      minutes: 15,
      sme: false,
      brief: 'Why a runway is 34 from one end and 16 from the other, what L / C / R mean, and why the runway number is the first thing an ARFF crew needs when the tower hands over an emergency.',
      source: 'Course manual pp. 14–15 · Figure 4',
      points: [
        'Aircraft take off and land into the wind, so runways are laid out to take advantage of the wind — a runway has two usable directions and therefore two numbers.',
        'Runway numbers come from compass bearings, 0° to 360°, relative to magnetic north.',
        'The manual\'s example: a bearing of 340° is runway 34 for an aircraft approaching from the south, and the same strip is runway 16 from the north — the two ends differ by 180°.',
        'Where the number would be 06 or 09, a bar is placed underneath to avoid confusion.',
        'Parallel runways add a letter: L or R for two, L / C / R for three.',
        'Taxiways use a combination of letters and numbers, but numbering is not standardised and is generally determined locally — learn your own aerodrome\'s layout, do not assume a convention.',
        'In an emergency the responding unit must locate the runway and position the vehicle in the shortest possible time — the number is what makes that handover usable.'
      ],
      refs: [
        'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.3 and Figure 4, pp. 14–15',
        'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (runway designators and aerodrome layout)',
        'Your AIP entry and aerodrome manual (runway designators, parallel runway letters, taxiway designators and hot spots)',
        'Your aerodrome emergency plan (how the tower passes the runway and staging point to the RFF crew)'
      ],
      body: `
        <h3>Why the number matters before the vehicle moves</h3>
        <p>The manual does not introduce runway numbering as theory. It introduces it as a
        response-time problem <em>(p. 15)</em>:</p>
        <blockquote>
          <p>During emergencies the responding units must locate the runway and position
          the vehicle in the shortest possible time.</p>
        </blockquote>
        <p>A runway number is the shortest possible way for the tower to tell you which
        strip and which end. If you cannot convert that number into a physical position,
        every other decision — staging, access point, approach direction — starts late.</p>

        <h3>The number comes from the compass</h3>
        <p>The manual's reasoning and rule, verbatim <em>(p. 14)</em>:</p>
        <blockquote>
          <p>When aircraft takeoff or land it does so facing into the wind. That is why
          runways are laid out to take advantage of the wind.</p>
          <p>Runways are numbered according to compass bearings which run from 0º to 360º
          (relative to magnetic north).</p>
        </blockquote>
        <p>Because an aircraft can land in either direction along the same strip, the two
        ends carry two numbers. The manual's own example <em>(p. 14)</em>:</p>
        <blockquote>
          <p>A runway with a compass bearing of 340 degrees is numbered 34 for aircraft
          approaching from the south. The same runway is numbered 16 for aircraft
          approaching from the north.</p>
        </blockquote>
        <p>Read that as a pair: <strong>34 and 16 are the same strip of concrete</strong>,
        with the numbers 180° apart. The number you are given tells you which end the
        aircraft is using, and therefore which end you should be near. A crew that hears
        "runway 16" and pictures the 34 threshold has put itself on the wrong side of the
        accident.</p>

        {{photo:aaff-fig04-runway-numbering}}

        <h3>The two special cases the manual calls out</h3>
        <blockquote>
          <p>If the runway is 06 or 09, a bar is placed underneath to avoid confusion
          (06 or 09). <em>— course manual, p. 14</em></p>
        </blockquote>
        <p>And for parallel strips <em>(p. 14)</em>:</p>
        <blockquote>
          <p>At airports with parallel runways, the number followed by L or R. Three
          parallel runways are numbered L, C, and R.</p>
        </blockquote>
        <p>L, C and R are read from the pilot's point of view on approach — left, centre
        and right. Figure 4 shows the numbers and letters together, which is exactly how
        you will meet them on the aerodrome: painted on the threshold, not printed in a
        table.</p>

        <h3>Taxiways are local — learn yours</h3>
        <p>The manual is deliberately careful here <em>(p. 14)</em>:</p>
        <blockquote>
          <p>Taxiways are roadways for aircraft movement on the ground. A combination of
          letters and numbers are used. Taxiway numbering is not standardized and are
          generally determined locally.</p>
        </blockquote>
        <p>That last sentence is the operational point. A taxiway call at your home
        aerodrome means nothing at another one. Read the taxiway designators, hot spots
        and holding points in <strong>your</strong> AIP entry and aerodrome manual, and
        walk the routes in the vehicle before you need them at speed. This is the same
        discipline as the traffic pattern in §1.2: local knowledge, checked against the
        current published source, not carried over from the last aerodrome.</p>

        <div class="lesson-note">
          <strong>SME check before use.</strong>
          Confirm: (a) the exact derivation and rounding convention for runway designators
          against the current ICAO Annex 14 Volume I Chapter 9 and your AIP — the manual
          gives the 340° → 34 example but does not spell out the rounding rule, so do not
          teach one until the ATO's approved wording confirms it; (b) that the reciprocal
          explanation (34 / 16) matches the ATO's TPM; (c) your aerodrome's actual runway
          designators, parallel-runway letters and locally determined taxiway designators
          against the current AIP entry and aerodrome manual; (d) that Figure 4 is used
          with the operator's authorisation and credited as in the caption.
        </div>
      `
    },

    'aaff-c1-s4': {
      id: 'aaff-c1-s4',
      chapter: 1,
      order: 4,
      title: 'Airfield lighting',
      minutes: 15,
      sme: false,
      brief: 'Blue taxiway edges, white runway edges, green threshold, red obstruction and departure end, amber departure-end edge lights — what each colour tells a responder driving the aerodrome at night.',
      source: 'Course manual pp. 15–16 · Figure 5',
      points: [
        'ARFF personnel should understand the lights, markings and sign systems used on their airport.',
        'Blue outlines taxiways, ramps and dispersal areas, usually about 100 feet apart along the edges.',
        'White outlines the edges of runways, placed about 200 feet apart.',
        'Green marks the approach end of a runway — usually between 3 and 5 lights.',
        'Red marks obstructions (buildings, parked aircraft, unserviceable areas, construction work) and the departure end of runways.',
        'Yellow or amber lights also serve as runway edge lights for approximately 2000 feet at the departure end.',
        'Colour is position information at night: read the light before you read the landscape, and confirm the spacings and colours against your own aerodrome manual — the manual quotes imperial distances that need SME confirmation.'
      ],
      refs: [
        'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 — 2021), Chapter 1 §1.4 and Figure 5, pp. 15–16',
        'ICAO Annex 14 Volume I — Aerodromes, Chapter 9 (visual aids: lighting)',
        'Your aerodrome manual and AIP entry (lighting systems, operational status and any unserviceable lights)',
        'Your aerodrome emergency plan (night response routes and holding points)'
      ],
      body: `
        <h3>Why a responder reads the lights</h3>
        <p>The manual states the requirement plainly <em>(p. 15)</em>:</p>
        <blockquote>
          <p>ARFF personnel should understand the lights, markings and sign systems used
          on their airport.</p>
        </blockquote>
        <p>At night the lights <em>are</em> the map. A runway is a strip of white edge
        lights with a green threshold at the end the aircraft is using; a taxiway is a
        line of blue. If you can read those colours without hesitating, you know where
        you are, which way the runway runs, and where not to drive. If you cannot, you
        are navigating by memory in the dark — with an aircraft inbound.</p>

        <h3>The colour code, as the manual gives it</h3>
        <p>Quoted verbatim from the course manual <em>(p. 15)</em>:</p>
        <blockquote>
          <p><strong>Blue lights</strong> – They are used to outline taxiways, ramps or
          dispersal areas and are usually located along the edges about 100 feet apart.</p>
          <p><strong>White lights</strong> – They are used to outline the edges of runways
          and are placed 200 feet apart.</p>
          <p><strong>Green lights</strong> – They are used to mark the Approach end of a
          runway. There are usually between 3 and 5 lights.</p>
          <p><strong>Red lights</strong> – They are used to mark obstructions such as
          buildings, parked aircraft, unserviceable areas and construction work and
          departure end of runways</p>
          <p><strong>Yellow or amber lights</strong> – They also serve as runway edge lights
          for approximately 2000 feet at the departure end of runway.</p>
        </blockquote>

        {{photo:aaff-fig05-runway-lighting}}

        <h3>Reading the colours as a sequence</h3>
        <p>Do not memorise the list as five unrelated facts. Read it as a sequence along
        the direction of travel:</p>
        <ol>
          <li><strong>Green</strong> — the approach end, where the aircraft will land.</li>
          <li><strong>White</strong> — the runway edges, the strip you do not enter
          without clearance.</li>
          <li><strong>Yellow / amber</strong> — the last stretch of edge lights before
          the departure end.</li>
          <li><strong>Red</strong> — the departure end, and separately: anything that is
          an obstruction.</li>
          <li><strong>Blue</strong> — once you leave the runway, the taxiway edges that
          take you away from it.</li>
        </ol>
        <p>That is the whole picture in one line: green → white → amber → red on the
        runway, blue on the way off it. The green lights are also the visual answer to
        "which end is active tonight" — the same question the runway number answers in
        daylight (§1.3).</p>

        <h3>Caution: quoted distances and local variation</h3>
        <p class="caution">The manual gives imperial spacings — about 100 feet for blue
        taxiway lights, 200 feet for white runway edge lights, and approximately 2000
        feet of amber at the departure end. Those are quoted here exactly as the manual
        states them. They are <strong>not</strong> a substitute for the current ICAO
        Annex 14 Volume I Chapter 9 requirements or your aerodrome manual, and they
        should not be taught as current normative values until the SME has confirmed
        them against the controlled standard. Some aerodromes also have lighting that
        this simple colour list does not cover — check your AIP entry and the NOTAMs
        for unserviceable lights before a night exercise.</p>

        <div class="lesson-note">
          <strong>SME check before use.</strong>
          Confirm: (a) the colour assignments and the quoted spacings against the
          current ICAO Annex 14 Volume I Chapter 9 and your aerodrome manual; (b) whether
          the amber departure-end description in §1.4 reflects current local practice;
          (c) that your aerodrome's lighting, including any unserviceable lights, is
          reflected in the AIP entry and NOTAMs used for training; (d) that Figure 5 is
          used with the operator's authorisation and credited as in the caption.
        </div>
      `
    }
  }
};

/* ── Helpers ─────────────────────────────────────────────────────────── */

function programmeLessonsFor(courseId, chapterN) {
  const all = PROGRAMME_LESSONS[courseId] || {};
  return Object.values(all)
    .filter((l) => l.chapter === chapterN)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

function programmeLessonById(courseId, lessonId) {
  const all = PROGRAMME_LESSONS[courseId] || {};
  return all[lessonId] || null;
}

function programmeLessonSequence(courseId) {
  const all = PROGRAMME_LESSONS[courseId] || {};
  return Object.values(all).sort((a, b) =>
    (a.chapter - b.chapter) || ((a.order || 0) - (b.order || 0)));
}

function programmeLessonCount(courseId) {
  const all = PROGRAMME_LESSONS[courseId] || {};
  return Object.keys(all).length;
}
