// Digital Dentistry · Exocad case data. Replace the placeholder entries with real cases.
// Add a case by adding one object to the array; no component changes are needed.
//
// Each case:
//   id           unique string
//   title        case title
//   description  short description
//   details      [{ label, value }]  a few relevant facts about the digital work
//   model        the 3D models of this case. Each one is a complete, self-contained HTML page
//                stored in /public and shown inside the 3D area (PRE / POST buttons):
//                  label  short name of the 3D area
//                  pre    path of the PRE HTML file, relative to /public (or null)
//                  post   path of the POST HTML file, relative to /public (or null)

export const exocadCases = [
  {
    id: 'exocad-case-01',
    title: 'mockup guided prep ',
    description:
      'Doctor needs a mockup to be a guide for the prep from 5 - 5.',
    details: [
      { label: 'Software', value: 'Exocad' },
      { label: 'Case type', value: 'mockup' },
      // { label: 'Workflow', value: 'Placeholder' },
    ],
    model: {
      label: '3D dental design · Case 01',
      pre: 'exocad/case-01/pre/dr medhatt.html',
      // post: 'exocad/case-01/post/tohami.html',
    },
  },
  {
    id: 'exocad-case-02',
    title: 'veneers',
    description:
      'venners to generalized spaced teeth with large diastema with virtual guided smile   .',
    details: [
      { label: 'Software', value: 'Exocad' },
      { label: 'Case type', value: 'veneers' },
      // { label: 'Workflow', value: 'Placeholder' },
    ],
    model: {
      label: '3D dental design · Case 02',
      pre: 'exocad/case-02/pre/dr abdullah veneers 2.html',
      // post: 'exocad/case-02/post/index.html',
    },
  },
  {
    id: 'exocad-case-03',
    title: 'smile design',
    description:
      'mockup guided prep aided by DSD.',
    details: [
      { label: 'Software', value: 'Exocad' },
      { label: 'Case type', value: 'DSD' },
      { label: 'Workflow', value: 'Placeholder' },
    ],
    model: {
      label: '3D dental design · Case 01',
      pre: 'exocad/case-03/pre/1.html',
      // post: 'exocad/case-03/post/index.html',
    },
  },
  {
    id: 'exocad-case-04',
    title: 'difficult compromised anterior bridge ',
    description:
      'difficult compromised anterior bridge with multible correction , pink porcelain used --> follow the clinical photo .',
    details: [
      { label: 'Software', value: 'Exocad' },
      { label: 'Case type', value: 'Anterior bridge' },
      { label: 'Workflow', value: 'Placeholder' },
    ],
    model: {
      label: '3D dental design · Case 01',
      pre: 'exocad/case-04/pre/mega-smile.html',
      post: 'exocad/case-04/post/photo_2026-11-15_01-27-42.jpg',
    },
  },
  {
    id: 'exocad-case-05',
    title: 'Lower full arch ',
    description:
      'Lower full arch prosthesis with compromised anterior bone .',
    details: [
      { label: 'Software', value: 'Exocad' },
      { label: 'Case type', value: 'full arch ' },
      { label: 'Workflow', value: 'Placeholder' },
    ],
    model: {
      label: '3D dental design · Case 01',
      pre: 'exocad/case-05/pre/tohami.html',
      post: 'exocad/case-05/post/photo_2026-11-15_01-27-20.jpg',
    },
  },
  {
    id: 'exocad-case-06',
    title: 'Digital smile design ',
    description:
      'Mockup guided prep , smile design .',
    details: [
      { label: 'Software', value: 'Exocad' },
      { label: 'Case type', value: 'DSD' },
      { label: 'Workflow', value: 'Placeholder' },
    ],
    model: {
      label: '3D dental design · Case 01',
      pre: 'exocad/case-06/pre/SALMA.html',
      // post: 'exocad/case-06/post/index.html',
    },
  },
  {
    id: 'exocad-case-07',
    title: 'Anterior single crowns ',
    description:
      'anterior single crowns (retreatment to old crowns ) .',
    details: [
      { label: 'Software', value: 'Exocad' },
      { label: 'Case type', value: 'crowns' },
      { label: 'Workflow', value: 'Placeholder' },
    ],
    model: {
      label: '3D dental design · Case 01',
      pre: 'exocad/case-07/pre/4 ag.html',
      // post: 'exocad/case-07/post/index.html',
    },
  },
  {
    id: 'exocad-case-08',
    title: 'lower full arch ',
    description:
      'implant based lower full arch .',
    details: [
      { label: 'Software', value: 'Exocad' },
      { label: 'Case type', value: 'Full arch ' },
      { label: 'Workflow', value: 'Placeholder' },
    ],
    model: {
      label: '3D dental design · Case 01',
      pre: 'exocad/case-08/pre/yos.html',
      // post: 'exocad/case-08/post/index.html',
    },
  },
]