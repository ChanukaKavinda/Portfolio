// ─────────────────────────────────────────────────────────────
//  Edit this file and the whole site updates. Nothing else needed.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Chanuka Kavinda',
  role: 'Software Engineer',
  location: 'Homagama, Sri Lanka',
  status: 'Open to junior software engineering roles',
  email: 'chanuka.works22@gmail.com',
  resumeUrl: '/resume.pdf',
  url: 'https://chanuka.dev',

  headline: 'I build mobile apps end to end — interface, state, and the API underneath.',
  intro:
    'Software Engineering undergraduate at NSBM Green University, currently a mobile application developer intern at Sri Lanka Telecom. I work mainly in Flutter, turning designs into screens that hold up, keeping state predictable, and wiring it all to the services behind it.',

  socials: [
    { label: 'GitHub', href: 'https://github.com/ChanukaKavinda' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chanukakavinda' },
    { label: 'Email', href: 'mailto:chanuka.works22@gmail.com' },
  ],

  // Chronological — newest first.
  work: [
    {
      period: '2026 —',
      title: 'Mobile Application Developer, Intern',
      org: 'Sri Lanka Telecom',
      body: 'Building production Flutter applications with the mobile team — translating designs into screens, managing app state across multi-step flows, and integrating the REST services behind them. Day to day this means branch-based Git work and reviews before merge.',
      chips: ['Flutter', 'Dart', 'REST APIs', 'State management', 'Git'],
    },
    {
      period: '2023 — 2026',
      title: 'BSc (Hons) Software Engineering',
      org: 'NSBM Green University',
      body: 'Coursework across software architecture, artificial intelligence, computer graphics, and parallel and distributed computing. Most of my project work has been team-based, which is where I learned to work in a shared repository without breaking anyone else.',
      chips: ['Software Engineering', 'AI', 'Distributed Systems', 'Computer Graphics'],
    },
  ],

  projects: [
    {
      year: '2026',
      name: 'Bus Booking App',
      note: 'Internship project',
      body: 'A multi-step booking flow built in Flutter: route search, a seat map that stays in sync with live availability, and an in-app payment step. I built the screens and connected them to the booking service behind them.',
      chips: ['Flutter', 'Dart', 'REST APIs', 'Provider'],
      href: null,
    },
    {
      year: '2025',
      name: 'Weather App',
      note: 'Personal project',
      body: 'Search a city and get current conditions and the forecast back. Built with plain JavaScript, no framework — which meant handling the fetch, the loading and error states, and the DOM updates by hand.',
      chips: ['JavaScript', 'HTML', 'CSS', 'REST API'],
      href: 'https://github.com/ChanukaKavinda/Weather_app',
    },
    {
      year: '2025',
      name: 'SAMS — signature recognition',
      note: 'Team project, NSBM',
      body: 'An attendance system that verifies a handwritten signature against samples enrolled at registration. I built the recognition module: preprocessing, feature extraction and the match scoring that decides accept or reject.',
      chips: ['Python', 'OpenCV', 'NumPy'],
      href: 'https://github.com/LahiruDilhara/ComputerVisionAttendenceSystem',
    },
  ],

  toolkit: [
    {
      label: 'Languages',
      items: ['Dart', 'JavaScript', 'Python', 'Java', 'C#', 'C', 'HTML', 'CSS'],
    },
    { label: 'Frameworks', items: ['Flutter', 'React', 'Next.js', 'Node.js'] },
    { label: 'Tooling', items: ['Git', 'GitHub', 'Figma', 'VS Code', 'Android Studio'] },
  ],

  // Order defines the route rail stations.
  stops: [
    { id: 'intro', label: 'Intro' },
    { id: 'work', label: 'Work' },
    { id: 'projects', label: 'Projects' },
    { id: 'toolkit', label: 'Toolkit' },
    { id: 'contact', label: 'Contact' },
  ],
};
