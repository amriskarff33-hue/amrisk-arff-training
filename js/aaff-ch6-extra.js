/* ============================================================================
   AFF-01 · Advanced Aircraft Firefighting · Chapter 6 — Aircraft Systems
   ============================================================================

   Loaded after programme-lessons.js. Draft source: AM RISK's Advanced
   Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021),
   Chapter 6, pp. 57–72. Every lesson is SME-unapproved and descriptive.

   SAFETY/PROVENANCE PASS: unverified fuel figures (octane, flash points,
   flammability limits, auto-ignition temperatures, flame-spread rates, tank
   loads/pressures), the hydraulic-mist extinguishing claim, the LOX
   spray/cordon/evaporation instructions, the pipe-bending/wooden-plug
   statement, jettison distances, ejection-seat pin sequences and oxygen
   system rules are withheld pending SME review. Figures 48–64 are cited
   only, not shipped (rights unconfirmed). No operational technique is taught.
   ========================================================================= */

'use strict';

(function () {
  const manual = 'Advanced Aircraft Rescue and Fire Fighting Course Manual (AARFF Issue 1 – 2021), Chapter 6';
  const local = 'Current aircraft manufacturer/operator data, safety data sheets, ATO controlled procedures and the aerodrome emergency plan';

  const lessons = [
    {
      title: 'System coding and the fuel system',
      pages: 'p. 57',
      sections: '§§6.1–6.1.1 and Figure 48',
      m: 20,
      points: [
        'Aircraft use colour, label and symbol coding to help mechanics, manufacturers and ARFF personnel identify tubing, piping, hoses and cabling.',
        'The fuel system is described as the largest system in the aircraft, with tanks, lines, valves and pumps distributed through the airframe.',
        'The manual identifies three broad fuel families used in aircraft: aviation gasoline, kerosene grades and blends of gasoline and kerosene jet fuel.',
        'The source’s coding chart is not reproduced in this draft; coding conventions must be confirmed against current type documentation and SME review.',
        'Learn your own aircraft’s system layout and markings from operator and manufacturer data before relying on a coding system during extrication.'
      ],
      detail: 'The manual introduces the aircraft systems chapter through standardised colour, label and symbol coding and the basic fuel-system layout. This draft keeps the familiarisation purpose only. The source’s coding chart is not reproduced because exact schemes vary by manufacturer and the source is unverified; confirm coding, component locations and approved isolation points against current aircraft-type documentation.',
      refs: ['Aircraft manufacturer system/coding diagrams for types operating at your aerodrome']
    },
    {
      title: 'Aviation gasoline (Avgas)',
      pages: 'pp. 57–58',
      sections: '§6.1.2',
      m: 20,
      points: [
        'The manual describes aviation gasoline as sharing the general characteristics of automotive petrol but with a higher octane rating.',
        'It states that aviation gasoline can give off sufficient vapour to form an ignitable mixture at ordinary surface temperatures and discusses its vapour behaviour.',
        'The source gives octane range, flash-point, flammability-limit and flame-spread figures; those values are withheld pending SME review and must come from the current safety data sheet.',
        'Treat any suspected Avgas release as a vapour and ignition-source hazard and use the approved local procedure and current SDS.',
        'No extinguishing, spill-response or vapour-control technique is taught from this draft.'
      ],
      detail: 'The manual describes aviation gasoline and gives numerical fuel-property data. Those figures are withheld here because they are unverified and must be confirmed against the current safety data sheet before teaching. The useful awareness point is that Avgas is a volatile fuel whose vapour can form an ignitable mixture; confirm its hazards, handling and response arrangements from the current SDS and ATO procedure rather than from a historical manual.',
      refs: ['Current aviation gasoline safety data sheet; ATO fuel-spill procedure']
    },
    {
      title: 'Jet A1 and Jet B',
      pages: 'p. 58',
      sections: '§§6.1.3–6.1.4',
      m: 20,
      points: [
        'The manual divides jet fuel into kerosene-type Jet A1 and wide-cut Jet B, describing Jet B as a kerosene/gasoline blend.',
        'It compares their flash points, auto-ignition temperatures and flame-spread behaviour; the specific values and rates are withheld pending SME review.',
        'Fuel properties differ between grades and can change with mixture and conditions; do not rely on memory of a number from a historical text.',
        'Confirm the fuel grade actually used by aircraft at your aerodrome and obtain its hazards from the current safety data sheet.',
        'No spill or firefighting tactic is established by this lesson.'
      ],
      detail: 'The manual introduces Jet A1 and Jet B and provides comparative fuel-property figures. Because those figures are unverified and safety-critical, this draft withholds them. The teaching point is only that jet fuel grades differ in volatility and behaviour; crews must confirm the grade, current SDS data and response procedure for the aircraft and fuel system involved.',
      refs: ['Current jet fuel safety data sheets; aircraft operator and fuel-handling procedures']
    },
    {
      title: 'Fuel mists, tanks and lines',
      pages: 'pp. 58–60',
      sections: '§§6.1.5–6.1.6 and Figure 49',
      m: 25,
      points: [
        'The manual warns that tank failure or rupture after impact can create fuel mists, which are readily ignitable and are treated as comparable to a vapour hazard.',
        'It describes fuel tanks and lines in wings, fuselage and tail sections of larger aircraft, with tanks sometimes made of aluminium, composite material or rubber bladders.',
        'Military aircraft may use external drop tanks; crews are reminded to inspect inside and outside the aircraft for fuel leaks, including seepage into low-lying areas.',
        'The source’s tank-load, fuel-pressure and individual tank-sizing figures are withheld pending SME review.',
        'The source suggests bending pipes or using a wooden plug to stop leaks; that instruction is withheld as unverified and potentially unsafe. Apply the approved aircraft isolation, spill-control and rescue procedure.'
      ],
      detail: 'The manual describes fuel mists, tank locations, tank construction, drop tanks, refuelling methods, vents and shutoff valves, and gives numerical capacity and pressure figures. Those figures are withheld. The source’s leak-stopping suggestions are also withheld because bending lines or plugging leaks may be ineffective or hazardous and conflicts with controlled aircraft isolation procedures. Confirm tank locations, shutoff arrangements and leak-control methods from aircraft-type data and the ATO’s procedure.',
      refs: ['Aircraft-type fuel-system and rescue diagrams; current ATO crash-rescue isolation procedure']
    },
    {
      title: 'Installed fire extinguisher systems',
      pages: 'p. 61',
      sections: '§6.2 and Figures 50–51',
      m: 20,
      points: [
        'Modern aircraft may be fitted with installed fire-extinguisher systems for engines, auxiliary power units and cargo compartments.',
        'The manual describes pressurised containers, delivery tubing, nozzles and fusible or electrically/mechanically operated activation devices.',
        'It warns that these systems may not be usable after an accident and may stop functioning once electrical power is removed.',
        'Installed-system capability and activation are aircraft-type specific; do not assume a system has operated or remains available.',
        'No activation, discharge or system-inspection procedure is taught here; confirm system details from aircraft operator and manufacturer data.'
      ],
      detail: 'The manual describes installed fire-extinguisher protection systems and cautions that they may be unusable after an accident, especially after battery disconnection or power loss. This draft keeps that as hazard awareness only. Any statement about a particular system’s status must be confirmed from the aircraft operator, manufacturer data and the ATO’s procedure; the system’s capabilities are described from aircraft-type documentation; the source illustrations are cited but not shipped.',
      refs: ['Aircraft manufacturer fire-protection system description for the type involved']
    },
    {
      title: 'Electrical and hydraulic systems',
      pages: 'pp. 62–63',
      sections: '§§6.3–6.4 and Figure 52',
      m: 25,
      points: [
        'Aircraft electrical systems use AC and DC power for fuel pumps, hydraulic pumps, warning systems and other equipment; wiring runs throughout the airframe.',
        'The source’s wiring-length figure is withheld pending SME review; treat any wiring as potentially live until the approved isolation procedure is completed.',
        'Hydraulic systems supply fluid under pressure to landing gear, flight controls and other components; pressure can remain stored in accumulators even with engines stopped.',
        'The manual warns that a ruptured pressurised hydraulic line can release a fine mist that may be flammable near hot brakes or exhausts and may irritate skin, eyes and clothing.',
        'No cutting, loosening or extinguishing procedure is taught here; confirm pressure, fluid hazards and isolation methods from aircraft-type data and the controlled procedure.'
      ],
      detail: 'The manual describes the electrical and hydraulic systems and warns about live wiring, pressurised lines, hydraulic mist and irritation. This draft retains those hazard warnings without supplying the source’s wiring-length figure or any action beyond using the approved controlled procedure. Treat hydraulic lines as pressurised and electrical circuits as live until authorised personnel confirm isolation.',
      refs: ['Aircraft-type hydraulic and electrical system data; manufacturer safety data for hydraulic fluid']
    },
    {
      title: 'Oxygen systems',
      pages: 'pp. 63–64',
      sections: '§6.5',
      m: 20,
      points: [
        'Aircraft intended for high-altitude operations carry oxygen for crew and passengers, stored as gas or liquid or generated on board.',
        'Military aircraft may carry gaseous oxygen cylinders as part of ejection-seat survival kits; small first-aid-type cylinders may also be found in aircraft.',
        'The manual stresses that oxygen does not itself burn, but it supports combustion and increases fire intensity.',
        'Oxygen system configuration, location and hazards vary by aircraft type; confirm them from operator and manufacturer data.',
        'No oxygen-system handling, leak-control or extinguishing procedure is taught in this draft; treat oxygen systems as a specialist hazard.'
      ],
      detail: 'The manual describes the locations and forms of aircraft oxygen systems and notes the distinction between oxygen supporting combustion and the additional risks of oxygen-enriched atmospheres. This draft keeps the awareness explanation and withholds any operational rule. Confirm system locations, isolation points and firefighting guidance from aircraft-type data and the ATO’s controlled procedure.',
      refs: ['Aircraft-type oxygen system data; ATO controlled oxygen/high-pressure system procedure']
    },
    {
      title: 'Liquid oxygen hazards and leak control',
      pages: 'pp. 63–64',
      sections: '§6.5 continuation',
      m: 25,
      points: [
        'The manual describes liquid oxygen (LOX) hazards, including the danger of oxygen-enriched atmospheres and contact between LOX and combustible materials.',
        'It states that LOX spills on some surfaces can create sensitised or explosive conditions and warns against disturbing such mixtures.',
        'The source gives specific instructions to spray a leak with a fine water mist, to cordon off LOX/fuel mixtures and allow evaporation, and not to use water jets; those instructions are withheld pending SME review.',
        'Do not attempt to use the source’s leak-control steps as a procedure; treat any LOX spill or suspected oxygen enrichment as a specialist emergency.',
        'Follow the current AEP, trained hazardous-material response and aircraft operator/manufacturer emergency data.'
      ],
      detail: 'This section of the manual contains specific LOX leak-control and spill instructions, including a water-mist freezing-plug claim and evaporation/cordon instructions. Those directions are safety-critical and unverified in this source, so they are withheld from teaching. The draft retains only the hazard warning: LOX and oxygen-enriched atmospheres require specialist procedures and qualified response.',
      refs: ['Current AEP hazardous-material procedure; aircraft manufacturer LOX emergency data']
    },
    {
      title: 'Anti-icing and de-icing systems',
      pages: 'pp. 64–65',
      sections: '§6.6',
      m: 20,
      points: [
        'De-icing systems may use inflatable rubber boots to break ice on leading edges; the manual describes these as having no fire hazard of their own.',
        'Anti-icing systems use flammable alcohol-based fluids; the source describes alcohol/glycerin mixtures and gives tank-size figures that are withheld pending SME review.',
        'The manual warns that alcohol flames may be difficult to see and that ordinary foam may be affected by alcohol; those claims require confirmation against current SDS and agent guidance.',
        'Fluid type, tank location and system design vary by aircraft; confirm them from aircraft-type data and current safety data sheets.',
        'No fluid-handling or firefighting technique is taught here.'
      ],
      detail: 'The manual describes anti-icing and de-icing systems and gives alcohol-mixture proportions, tank-size figures and statements about invisible flame and foam breakdown. This draft withholds the figures and treats the flame/agent comments as unverified source observations only. Confirm the actual fluid, its hazards and suitable response from the current SDS, aircraft data and ATO controlled procedure.',
      refs: ['Current anti-icing/de-icing fluid safety data sheet; aircraft-type system data']
    },
    {
      title: 'Canopy jettison systems',
      pages: 'pp. 65–66',
      sections: '§6.7 and Figures 53–54',
      m: 20,
      points: [
        'Military aircraft cockpits may be enclosed by canopies that open electrically, pneumatically, hydraulically or manually.',
        'Some high-speed aircraft use explosive cartridges or rocket-powered devices to jettison hatches and canopies.',
        'The manual states that canopy jettison should be attempted only when fire is involved or the canopy cannot be opened by normal or manual means, and that outside aircraft markings must be followed.',
        'The source’s instructions to turn away and walk a specific distance before activating jettison are withheld pending SME review; the method and hazards are aircraft-type specific.',
        'Canopy jettison can interact with ejection seats and other escape devices; use only authorised, type-specific procedures taught by qualified instructors.'
      ],
      detail: 'The manual describes canopy types and jettison methods and includes an operational sequence and distance figure for activating jettison. Because this involves explosive devices and step-by-step instructions, the draft withholds the sequence and distance. Confirm canopy operation, jettison authority and safety precautions from the aircraft type’s controlled emergency data and practical training.',
      refs: ['Aircraft-type canopy/ejection-system emergency data; ATO controlled practical training']
    },
    {
      title: 'Ejection seat systems',
      pages: 'pp. 66–67',
      sections: '§6.8 and Figure 55',
      m: 25,
      points: [
        'Ejection seats are fitted to rapidly remove aircrew from an aircraft and may be rocket-powered or gas-powered.',
        'The manual warns that these systems are extremely dangerous and that canopy jettison can automatically prime or cock an ejection seat.',
        'It lists safety pins associated with seat, canopy, drogue, guillotine, rocket-initiator and face-screen functions, while noting that pin arrangements vary by model and manufacturer.',
        'The source’s pin-by-pin arming sequence is withheld pending SME review; this draft does not teach arming, disarming or seat entry.',
        'Only personnel trained and authorised on the specific seat should make it safe; confirm procedures from aircraft-type data and the ATO’s practical programme.'
      ],
      detail: 'The manual describes ejection-seat operation and lists safety-pin positions. Because pin locations and safe-mode procedures differ by seat model and the source does not establish type-specific authority, this draft does not reproduce a disarming sequence. Treat every ejection seat as potentially armed until qualified personnel confirm otherwise.',
      refs: ['Aircraft-type ejection-seat emergency data; qualified military liaison/ATO personnel']
    },
    {
      title: 'Rocket initiators, rotary actuators and thrusters',
      pages: 'pp. 68–69',
      sections: '§§6.9–6.11 and Figures 56–59',
      m: 20,
      points: [
        'The manual describes rocket initiators as cartridge devices that generate gas pressure to start an escape-system sequence.',
        'Rotary actuators use initiator gas pressure or electrical current to perform mechanical tasks in the escape system.',
        'Thrusters are gas-operated devices that unlock or position components during the ejection sequence.',
        'These devices are part of the aircraft’s explosive/pyrotechnic escape systems and must be treated as hazardous until an authorised person confirms otherwise.',
        'No handling, removal or disarming procedure is taught here; confirm details and safe access from aircraft-type data and qualified personnel.'
      ],
      detail: 'The manual describes the functions of rocket initiators, rotary actuators and thrusters in escape systems. This draft keeps the conceptual explanation only. These are energetic devices within ejection seats and canopies; no responder should handle, cut near or disable them without type-specific training and authorisation. Figures 56–58 are cited but not shipped.',
      refs: ['Aircraft-type escape-system data; qualified military liaison/ATO personnel']
    },
    {
      title: 'Other escape devices and emergency exits',
      pages: 'pp. 69–71',
      sections: '§6.12 and Figures 60–63',
      m: 20,
      points: [
        'Aircraft escape and rescue openings include normal doors and hatches, emergency doors, hatches, windows and emergency cut-in areas.',
        'Normal doors may have emergency latch releases that disconnect hinges, and emergency exits may be located over wings or elsewhere on the fuselage.',
        'Large aircraft may have inflatable or non-inflatable slides or ropes attached to emergency exit doors; slides may deploy and inflate rapidly when a door is opened.',
        'Crews should be cautious near emergency exits and slides and must know door operation from inside as well as outside for the aircraft type.',
        'Confirm door, hatch, slide and window operation from aircraft-type data and practical training; no opening or rescue technique is taught in this draft.'
      ],
      detail: 'The manual lists escape-device categories and describes emergency latch releases, over-wing exits, slides and ropes. This draft retains the awareness warnings about rapidly deploying slides and the need to know interior door operation. Use aircraft-type familiarisation and the ATO’s practical programme for actual entry or rescue; Figures 60–63 are cited but not shipped.',
      refs: ['Aircraft-type door/slide operation data; ATO practical aircraft familiarisation']
    },
    {
      title: 'Emergency cut-in areas',
      pages: 'pp. 71–72',
      sections: '§6.13 and Figure 64',
      m: 15,
      points: [
        'The manual states that forcible entry through the aircraft skin should be attempted only after all other means of entry have failed.',
        'Military, cargo and passenger aircraft may have designated cut-in points identified by markings such as red borders and “CUT HERE” or “CUT IN” stencils.',
        'The markings identify where a manufacturer has designated an area for engineered access; they do not establish that cutting is safe in the current scene conditions.',
        'Before any cut, apply Chapter 5 scene-safety, stability, fuel-vapour and tool-spark precautions and the ATO’s controlled procedure.',
        'Confirm the cut-in locations and approved cutting method for the aircraft type from operator data and practical training; no cutting technique is taught here.'
      ],
      detail: 'The manual closes Chapter 6 by identifying marked emergency cut-in areas and stating that skin entry should be a last resort after other means have failed. This draft keeps that priority and the marking awareness only. A marked cut-in point does not override scene safety, fuel isolation or tool selection rules; confirm the actual markings and approved entry method for the aircraft type.',
      refs: ['Aircraft-type cut-in marking data; ATO controlled forcible-entry procedure']
    }
  ];

  const entries = {};
  lessons.forEach((lesson, index) => {
    const id = 'aaff-c6-s' + (index + 1);
    entries[id] = {
      id,
      chapter: 6,
      order: index + 1,
      title: lesson.title,
      minutes: lesson.m,
      sme: false,
      brief: lesson.points[0],
      source: 'Course manual ' + lesson.pages,
      points: lesson.points,
      refs: [manual + ' ' + lesson.sections + ', ' + lesson.pages, local].concat(lesson.refs || []),
      body: `
        <p class="caution"><strong>Draft · SME review required.</strong> This historical
        source is not operational authority. Unverified fuel figures and special-hazard
        instructions are withheld; use current aircraft manufacturer/operator data,
        safety data sheets, controlled procedures and incident command for any practical
        decision.</p>
        <h3>Source discussion</h3>
        <p>${lesson.detail}</p>
        ${(lesson.photos || []).map((k) => '{{photo:' + k + '}}').join('')}
        <div class="lesson-note"><strong>SME check before teaching.</strong>
        Verify the source and page reference, current aircraft-type data, terminology,
        safety data sheets and any withheld figures or instructions. Restore detailed
        tactics or quotations only after SME review and rights verification.</div>
      `
    };
  });

  Object.assign(PROGRAMME_LESSONS['advanced-aircraft-firefighting'], entries);
})();
