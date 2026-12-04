export const publications = [
  {
    title: 'Robots Influencing Humans to Reveal Their Goals during Collaboration and Competition',
    authors: 'Debasmita Ghose*, Oz Gitelson*, Michal Lewkowicz, Jake Brawer, Alessandro Roncone, Marynel Vazquez, Brian Scassellati',
    venue: 'Autonomous Robots, 50, article 38',
    year: 2026,
    links: [['Paper', 'https://doi.org/10.1007/s10514-026-10267-2']],
  },
  {
    title: 'Open-Ended Goal Inference through Actions and Language for Human-Robot Collaboration',
    authors: 'Debasmita Ghose, Oz Gitelson, Marynel Vázquez, Brian Scassellati',
    venue: 'ACM/IEEE International Conference on Human-Robot Interaction',
    year: 2026,
    links: [['Paper', 'https://doi.org/10.1145/3757279.3785540'], ['arXiv', 'https://arxiv.org/abs/2512.04453']],
  },
  {
    title: 'I’ve Changed My Mind: Robots Adapting to Changing Human Goals during Collaboration',
    authors: 'Debasmita Ghose*, Oz Gitelson*, Ryan Jin, Grace Abawe, Marynel Vázquez, Brian Scassellati',
    venue: 'IEEE Robotics and Automation Letters, 11(2), 1490–1497',
    year: 2026,
    links: [['Open-access version', 'https://arxiv.org/abs/2511.15914']],
  },
  {
    title: 'Maximal Adaptation, Minimal Guidance: Permissive Reactive Robot Task Planning with Humans in the Loop',
    authors: 'Oz Gitelson, Satya Prakash Nayak, Ritam Raha, Anne-Kathrin Schmuck',
    venue: 'arXiv preprint',
    year: 2025,
    links: [['Preprint', 'https://arxiv.org/abs/2510.12662']],
  },
  {
    title: 'Integrating Multimodal Affective Signals for Stress Detection from Audio-Visual Data',
    authors: 'Debasmita Ghose*, Oz Gitelson*, Brian Scassellati',
    venue: 'ACM International Conference on Multimodal Interaction, San Jose, Costa Rica',
    year: 2024,
    links: [
      ['Paper', 'https://drive.google.com/file/d/1YwhnJ8Oq1JTtsOZiKleKkPfPdOI4Er6D/view?usp=sharing'],
      ['Project website', 'https://sites.google.com/view/stress-detection-icmi-24'],
    ],
  },
];

export const projects = [
  {
    title: 'MAS Dataset',
    image: 'mas_dataset.png',
    alt: 'Examples from the multimodal stress dataset',
    description: 'I curated a dataset of 353 short clips of people in monologue scenarios experiencing stress. Each clip is annotated for stress across four audio-visual modalities. Labels are high quality, with an inter-rater reliability of 0.85, significantly higher than comparable datasets.',
  },
  {
    title: 'Multimodal Stress Detector',
    image: 'icmi2024.png',
    alt: 'Multimodal stress detection research',
    description: 'I designed an audio-visual stress detector that uses late fusion to interpret expressions of stress across multiple modalities. This approach allows the system to combine the strength of multiple modalities while maintaining robust performance even when some are unavailable. This system achieved an F1 score of 0.85 on the MAS dataset.',
  },
  {
    title: 'Ommie',
    image: 'ommie.png',
    alt: 'Ommie, a socially assistive robot',
    description: 'I helped write the control architecture of Ommie, a therapy robot developed for use in hospitals, wellness clinics, schools, and in the home. My changes to the high-level behavior loops and lower-level hardware drivers drastically improved Ommie’s maximum continuous runtime, uncapping it from less than five minutes to virtually unlimited.',
  },
  {
    title: 'Real-Time Course Feedback',
    image: 'course_feedback.png',
    alt: 'The real-time course feedback project',
    description: 'I led a team of undergrads to design a system that allowed students to give feedback on a class in real-time using a Kinect body-tracking system installed outside the lecture hall. Professors were also able to view aggregate statistics about their class, helping them to improve their teaching lecture-to-lecture. Out of 36 teams, our project won the class choice award for CPSC 484: Human-Computer Interaction.',
  },
];

export const email = 'mailto:oz.gitelson@yale.edu';
export const profiles = [
  ['GitHub', 'https://github.com/OzGitelson'],
  ['LinkedIn', 'https://linkedin.com/in/oz-gitelson/'],
  ['Google Scholar', 'https://scholar.google.com/citations?user=LinR27sAAAAJ'],
];
