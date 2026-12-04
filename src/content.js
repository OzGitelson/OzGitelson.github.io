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
    title: 'Goal Inference at Critical Decision Points',
    image: 'critical-decision-points.webp',
    alt: 'Labeled robot arm, ingredients, and utensils in the collaborative cooking experiment',
    description: 'My coauthors and I built a planner that chooses actions to move a task toward moments when people with different goals would act differently. It weighs how much an action helps with the task against how much it could reveal about the person’s goal. In cooking and hide-and-seek experiments, the planner identified goals earlier and more accurately than the baselines.',
    paper: 'https://doi.org/10.1007/s10514-026-10267-2',
  },
  {
    title: 'BALI: Inferring Goals from Actions and Language',
    image: 'bali-cooking.webp',
    alt: 'Two cooking trials showing human and robot actions, clarifying questions, and predicted recipes',
    description: 'My coauthors and I built BALI to help a robot infer a collaborator’s goal from what they say and do, even when the goal is new to the robot. It asks a clarifying question when the expected benefit outweighs the interruption. In collaborative cooking tests, it made fewer mistakes and produced more stable goal predictions than the baselines.',
    paper: 'https://arxiv.org/abs/2512.04453',
  },
  {
    title: 'Robot Planning for Changing Human Goals',
    image: 'adaptive-goal-planning.webp',
    alt: 'A robot reassesses whether a person is making a salad after they pick up chocolate',
    description: 'My coauthors and I built a planner that notices when a person’s actions stop fitting their apparent goal. When that happens, the robot reassesses earlier actions and chooses a next move that helps with the task while revealing more about the new goal. In cooking tasks with up to 30 recipes, the system recovered quickly after a goal change and reduced completion time.',
    paper: 'https://arxiv.org/abs/2511.15914',
  },
  {
    title: 'Permissive Reactive Robot Task Planning',
    image: 'permissive-planning.webp',
    alt: 'A Franka Panda arm places a block on the experiment grid',
    description: 'My coauthors and I built a planner that lets a robot adapt to a person pursuing an independent goal and ask for help only when it needs cooperation to keep making progress. The planner provides formal guarantees for the robot’s task, which is specified in temporal logic. We tested it with a Franka Panda arm manipulating blocks and in Overcooked-AI.',
    paper: 'https://arxiv.org/abs/2510.12662',
  },
  {
    title: 'MAS Dataset',
    image: 'mas_dataset.png',
    alt: 'Examples from the multimodal stress dataset',
    paper: 'https://doi.org/10.1145/3678957.3685717',
    description: 'I curated a dataset of 353 short clips of people in monologue scenarios experiencing stress. Each clip is annotated for stress across four audio-visual modalities. Labels are high quality, with an inter-rater reliability of 0.85, significantly higher than comparable datasets.',
  },
  {
    title: 'Multimodal Stress Detector',
    image: 'icmi2024.png',
    alt: 'Multimodal stress detection research',
    description: 'My coauthors and I built a detector that combines predictions from facial expressions, tone of voice, the sentiment of what someone says, and fidgeting. We compared three ways of combining the signals and achieved an F1 score of 0.85 for distinguishing stressed from non-stressed clips on the MAS dataset.',
    paper: 'https://doi.org/10.1145/3678957.3685717',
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

export const profiles = [
  ['Email', 'mailto:oz.gitelson@yale.edu'],
  ['GitHub', 'https://github.com/OzGitelson'],
  ['LinkedIn', 'https://linkedin.com/in/oz-gitelson/'],
  ['Google Scholar', 'https://scholar.google.com/citations?user=LinR27sAAAAJ'],
];
