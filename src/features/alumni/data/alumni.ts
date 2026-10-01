import { AlumniStory } from '../types';

export const ALUMNI_STORIES: AlumniStory[] = [
  {
    id: 'alumni-sample-a',
    alumniName: 'Sample Alumnus A',
    slug: 'sample-alumnus-a',
    batch: 'E14 Batch',
    graduationYear: 2019,
    currentTitle: 'Co-Founder & Chief Technology Officer',
    companyName: 'Sample Systems Inc. (Fictional Placeholder)',
    isStartupFounder: true,
    featuredQuote: 'The foundational rigor of computer systems and architecture at Peradeniya prepared us to design scalable infrastructure from first principles.',
    narrative: 'Following graduation with the E14 cohort, Sample Alumnus A co-founded an infrastructure automation startup that scaled to global enterprise clients. The department’s emphasis on hardware-software co-design provided the critical technical depth needed to engineer mission-critical systems.',
    photo: {
      url: '/images/placeholders/alumni-neutral-1.svg',
      alt: 'Sample Alumnus A - Fictional Placeholder'
    },
    dataStatus: 'placeholder',
    sourceFile: 'docs/DATA_SOURCES.md'
  },
  {
    id: 'alumni-sample-b',
    alumniName: 'Sample Alumna B',
    slug: 'sample-alumna-b',
    batch: 'E16 Batch',
    graduationYear: 2021,
    currentTitle: 'Senior Machine Learning Research Scientist',
    companyName: 'Global AI Lab (Fictional Placeholder)',
    isStartupFounder: false,
    featuredQuote: 'Working on embedded computer vision in the department’s laboratories laid the groundwork for my research in distributed edge intelligence.',
    narrative: 'After publishing undergraduate research at the Department of Computer Engineering, Sample Alumna B completed doctoral studies and now leads an international research team focusing on robust neural architectures and edge inference.',
    photo: {
      url: '/images/placeholders/alumni-neutral-2.svg',
      alt: 'Sample Alumna B - Fictional Placeholder'
    },
    dataStatus: 'placeholder',
    sourceFile: 'docs/DATA_SOURCES.md'
  }
];
