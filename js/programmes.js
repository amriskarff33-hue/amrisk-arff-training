/* =========================================================================
   AM RISK AND TRAINING — Aviation & ARFF Training Platform
   PROGRAMME LAYER
   -------------------------------------------------------------------------
   One app, several training programmes. This file groups the ATO's approved
   courses into families so a learner picks a programme first, then a course.

   Source of truth for the approved course titles and dates: the SACAA
   Operations Specification for ATO SACAA/1596/ATO (effective 18/11/2026,
   expires 30/11/2027). Titles are reproduced as approved; do not rename one
   to fit a layout.

   `status`:
     'live'   Lessons exist in the platform and render offline.
     'build'  The course is approved on the OpSpec but its lessons are not
              yet authored and SME-reviewed. It is listed honestly as in
              build rather than shown as something a learner can complete.
   ========================================================================= */

const PROGRAMMES = [
  {
    id: 'arff',
    name: 'ARFF Foundations',
    blurb: 'The 25-course foundation curriculum: the regulatory framework, aircraft, agents, ' +
           'operations, emergency response, command and readiness. This is the programme ' +
           'that is live in the platform today.',
    colour: 'var(--tr-core)',
    status: 'live',
    curriculum: true
  },
  {
    id: 'firefighting-core',
    name: 'Firefighting & ARFF Core',
    blurb: 'The practical ARFF skills spine: advanced aircraft firefighting, basic ARFF, ' +
           'breathing apparatus, engine and wheel fires, and pump operation.',
    colour: 'var(--tr-ops)',
    status: 'build',
    courses: [
      { id: 'advanced-aircraft-firefighting', title: 'Advanced Aircraft Firefighting', approved: '31/10/2021' },
      { id: 'breathing-apparatus', title: 'Breathing Apparatus', approved: '31/10/2021' },
      { title: 'Basic Fire Fighting Training for ARFFS', approved: '31/10/2021' },
      { title: 'Aircraft Engine and Wheel Fires', approved: '31/10/2021' },
      { title: 'Driver – Pump Operators', approved: '31/10/2021' },
      { title: 'Basic Driver Pump Operator', approved: '22/09/2023' },
      { title: 'ARFF Learnership (POE)', approved: '22/09/2023' }
    ]
  },
  {
    id: 'airport-ops',
    name: 'Airport & Airside Operations',
    blurb: 'Marshalling, wing and tail walking, pushback towing, airside induction, AVOP, ' +
           'radiotelephony and aerodrome inspections.',
    colour: 'var(--tr-equip)',
    status: 'build',
    courses: [
      { title: 'Aircraft Marshalling', approved: '31/10/2021' },
      { title: 'Aircraft Wing and Tail Walker', approved: '31/10/2021' },
      { title: 'Aircraft Pushback Towing & Headsets Procedures', approved: '22/09/2023' },
      { title: 'Airside Safety Induction', approved: '22/09/2023' },
      { title: 'Airside Driver Training (AVOP)', approved: '22/09/2023' },
      { title: 'Aerodrome Radiotelephony', approved: '22/09/2023' },
      { title: 'Aerodrome Inspections and Reporting', approved: '22/09/2023' }
    ]
  },
  {
    id: 'fire-officer',
    name: 'Fire Officer & Command',
    blurb: 'Fire Officer 1 and 2, airport emergency response planning and basic ' +
           'aircraft accident and incident investigation.',
    colour: 'var(--tr-lead)',
    status: 'build',
    courses: [
      { title: 'Fire Officer 1', approved: '31/10/2021' },
      { title: 'Fire Officer 2', approved: '31/10/2021' },
      { title: 'Airport Emergency Response Planning', approved: '31/10/2021' },
      { title: 'Basic Aircraft Accident/Incident Investigation', approved: '22/09/2023' }
    ]
  },
  {
    id: 'hazmat',
    name: 'Hazmat & Special Hazards',
    blurb: 'Hazmat first response, fire prevention and disabled aircraft recovery.',
    colour: 'var(--tr-emrg)',
    status: 'build',
    courses: [
      { title: 'Hazmat First Responder', approved: '22/09/2023' },
      { title: 'Fire Prevention', approved: '22/09/2023' },
      { title: 'Disabled Aircraft Recovery (DAR)', approved: '22/09/2023' }
    ]
  },
  {
    id: 'flight-crew',
    name: 'Flight Crew & Technical',
    blurb: 'Fire fighting for flight crew and the aircraft technical overview and ' +
           'construction course.',
    colour: 'var(--tr-equip)',
    status: 'build',
    courses: [
      { title: 'Fire Fighting for Flight Crew', approved: '31/10/2021' },
      { title: 'Aircraft Technical Overview and Construction', approved: '31/10/2021' }
    ]
  },
  {
    id: 'wildlife',
    name: 'Bird & Wildlife',
    blurb: 'Bird and wildlife hazard management and control for aerodrome operations.',
    colour: 'var(--tr-ops)',
    status: 'build',
    courses: [
      { title: 'Bird and Wildlife Hazard Management', approved: '31/10/2021' },
      { title: 'Bird and Wildlife Control', approved: '31/10/2021' }
    ]
  }
];

function programmeById(id) {
  return PROGRAMMES.find((p) => p.id === id) || null;
}

function programmeCourseCount(p) {
  if (!p) return 0;
  return p.curriculum ? CURRICULUM.length : (p.courses || []).length;
}
