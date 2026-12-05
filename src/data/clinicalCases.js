// Clinical case data. Replace the placeholder entries with real cases.
//
// Each case:
//   id           unique string
//   title        shown on the carousel card
//   previewImage image shown on the carousel card
//   description  short text shown under the card title
//   images       [{ src, caption }]  one entry per image in the viewer
//
// Real entry example:
//   {
//     id: 'case-anterior-restoration',
//     title: 'Your case title',
//     previewImage: '/images/cases/case-1/preview.jpg',
//     description: 'Short description.',
//     images: [
//       { src: '/images/cases/case-1/1.jpg', caption: 'Caption for image 1' },
//       { src: '/images/cases/case-1/2.jpg', caption: 'Caption for image 2' },
//     ],
//   }



// Temporary placeholder generator. Delete together with the placeholder cases.

export const clinicalCases = [
  {
    id: 'diastema-closure-1',
    title: 'Diastema Closure.',
    previewImage: '/clinical/case1/pre/photo_2026-11-28_02-52-03.jpg',
    description: 'Diastema Closure for lower anterior teeth.',
    images: [
      { src: '/clinical/case1/pre/photo_2026-11-28_02-52-03.jpg', caption: '' },
      { src: '/clinical/case1/post/photo_2026-11-28_02-52-10.jpg', caption: '' }
    ],
  },
]