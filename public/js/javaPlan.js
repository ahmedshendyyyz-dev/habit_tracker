// The Java Job Plan 2027: one goal, two projects, the courses to finish and a day-by-day
// schedule for 23 weeks (Sunday to Thursday). Added once from Settings, and removable again.
// Everything it adds carries planId, so removing it never touches anything you made yourself.
import { commit, items } from './store.js';

export const PLAN_ID = 'java-2027';
const START = '2026-12-19'; // Saturday that opens week 1
const STUDY_DAYS = [0, 1, 2, 3, 4]; // Sun to Thu

const yt = (query) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

// Must do and Do after courses from the Java Learning Path.
const COURSES = {
  brocode: { title: 'Java Full Course for free (Bro Code)', platform: 'YouTube', link: yt('Bro Code Java Full Course for free'), role: 'Must do', weeks: '1–2' },
  goetz: { title: 'Java 21 by Brian Goetz', platform: 'YouTube', link: yt('Java 21 by Brian Goetz'), role: 'Do after', weeks: '1' },
  princeton: { title: 'Algorithms, Part I (Princeton)', platform: 'Coursera (free)', link: 'https://www.coursera.org/learn/algorithms-part1', role: 'Must do', weeks: '1–5' },
  dsapatterns: { title: 'DSA Patterns for LeetCode Interviews (freeCodeCamp)', platform: 'YouTube', link: yt('freeCodeCamp Data Structure and Algorithm Patterns for LeetCode Interviews'), role: 'Do after', weeks: '5' },
  postgres: { title: 'Learn PostgreSQL – Full Course (freeCodeCamp)', platform: 'YouTube', link: yt('freeCodeCamp Learn PostgreSQL Tutorial Full Course for Beginners'), role: 'Must do', weeks: '3' },
  indexluke: { title: 'Use The Index, Luke', platform: 'Website', link: 'https://use-the-index-luke.com/', role: 'Do after', weeks: '4' },
  missing: { title: 'The Missing Semester (MIT): Shell, Git, Debugging', platform: 'YouTube / MIT', link: 'https://missing.csail.mit.edu/', role: 'Must do', weeks: '5' },
  springboot: { title: 'Spring Boot Tutorial for Beginners 2025 (Amigoscode)', platform: 'YouTube', link: yt('Amigoscode Spring Boot Tutorial for Beginners Full Course 2025'), role: 'Must do', weeks: '6' },
  jpa: { title: 'Spring Boot & Spring Data JPA – Complete Course (freeCodeCamp)', platform: 'YouTube', link: yt('freeCodeCamp Spring Boot & Spring Data JPA Complete Course'), role: 'Do after', weeks: '7' },
  hussein: { title: 'Backend Engineering (Beginner) – Hussein Nasser', platform: 'YouTube', link: yt('Hussein Nasser Backend Engineering Beginner playlist'), role: 'Must do', weeks: '6–9, one video at a time' },
  security: { title: 'Spring Boot 3 + Spring Security 6 JWT (Amigoscode)', platform: 'YouTube', link: yt('Amigoscode Spring Boot 3 Spring Security 6 JWT Authentication'), role: 'Must do', weeks: '9' },
  oauth: { title: 'An Illustrated Guide to OAuth and OpenID Connect (OktaDev)', platform: 'YouTube', link: yt('OktaDev An Illustrated Guide to OAuth and OpenID Connect'), role: 'Do after', weeks: '9' },
  testing: { title: 'Spring Boot Testing with JUnit and Mockito (Java Techie)', platform: 'YouTube', link: yt('Java Techie Spring Boot Testing JUnit Mockito'), role: 'Must do', weeks: '10' },
  testcontainers: { title: 'Spring Boot Testcontainers (Dan Vega)', platform: 'YouTube', link: yt('Dan Vega Spring Boot Testcontainers Integration Testing made easy'), role: 'Do after', weeks: '10' },
  docker: { title: 'Docker Crash Course (TechWorld with Nana)', platform: 'YouTube', link: yt('TechWorld with Nana Docker Crash Course for Absolute Beginners'), role: 'Must do', weeks: '11' },
  actions: { title: 'GitHub Actions Tutorial (TechWorld with Nana)', platform: 'YouTube', link: yt('TechWorld with Nana GitHub Actions Tutorial CI/CD Pipeline with Docker'), role: 'Must do', weeks: '11' },
  microservices: { title: 'Spring Boot Microservice Project Full Course (Programming Techie)', platform: 'YouTube', link: yt('Programming Techie Spring Boot Microservice Project Full Course in 6 Hours'), role: 'Must do', weeks: '13' },
  kafka101: { title: 'Apache Kafka 101 (Confluent)', platform: 'Confluent Developer', link: 'https://developer.confluent.io/courses/apache-kafka/', role: 'Must do', weeks: '14' },
  kafkaspring: { title: 'Kafka Tutorial – Spring Boot Microservices (Amigoscode)', platform: 'YouTube', link: yt('Amigoscode Kafka Tutorial Spring Boot Microservices'), role: 'Do after', weeks: '14' },
  redis: { title: 'Redis Crash Course (TechWorld with Nana)', platform: 'YouTube', link: yt('TechWorld with Nana Redis Crash Course'), role: 'Must do', weeks: '15' },
  k8s: { title: 'Kubernetes Crash Course (TechWorld with Nana)', platform: 'YouTube', link: yt('TechWorld with Nana Kubernetes Crash Course for Absolute Beginners'), role: 'Must do', weeks: '15' },
  aws: { title: 'AWS Cloud Practitioner course, selected parts (freeCodeCamp)', platform: 'YouTube', link: yt('freeCodeCamp AWS Certified Cloud Practitioner Certification Course CLF-C02'), role: 'Must do', weeks: '16' },
  springai: { title: 'AI for Java Developers: Spring AI workshop (Dan Vega)', platform: 'YouTube', link: yt('Dan Vega AI for Java Developers Full Course Spring AI'), role: 'Must do', weeks: '16' },
  claudecode: { title: 'Claude Code in Action (Anthropic Academy)', platform: 'Anthropic Academy', link: 'https://anthropic.skilljar.com/', role: 'Do after', weeks: '17' },
  sysdesign: { title: 'System Design Concepts Course and Interview Prep (freeCodeCamp)', platform: 'YouTube', link: yt('freeCodeCamp System Design Concepts Course and Interview Prep'), role: 'Must do', weeks: '10–18' },
  patterns: { title: 'Design Patterns in OOP (Christopher Okhravi)', platform: 'YouTube', link: yt('Christopher Okhravi Design Patterns in Object Oriented Programming'), role: 'Must do', weeks: '18–19' },
  refguru: { title: 'Refactoring.Guru Design Patterns', platform: 'Website', link: 'https://refactoring.guru/design-patterns', role: 'Do after', weeks: '19' },
  senior: { title: 'Design Software Systems Like a Senior Engineer (freeCodeCamp)', platform: 'YouTube', link: yt('freeCodeCamp Design Software Systems Like a Senior Engineer Complete Course'), role: 'Must do', weeks: '19' },
  goodbackend: { title: 'How to Become a Good Backend Engineer (Hussein Nasser)', platform: 'YouTube', link: yt('Hussein Nasser How to Become a Good Backend Engineer Fundamentals'), role: 'Must do', weeks: '20' },
};

// Each study day: [what it belongs to, task, course key]. "c" = course (goal), "w" = Wallet API,
// "a" = AI project, "g" = job hunt (goal).
const WEEKS = [
  // Week 1 · 20–24 Dec: Java refresh, Princeton week 1
  [
    [['g', 'Set up JDK 21, IntelliJ and Git; enrol in Princeton Algorithms on Coursera (free)'], ['c', 'Bro Code Java: basics up to methods (1.5×, skip what you know)', 'brocode']],
    [['c', 'Bro Code Java: OOP, inheritance, interfaces, polymorphism', 'brocode'], ['c', 'Princeton: Union-Find lectures', 'princeton']],
    [['c', 'Bro Code Java: exceptions, generics, collections', 'brocode'], ['c', 'Princeton: Analysis of Algorithms lectures', 'princeton']],
    [['c', 'Bro Code Java: lambdas, streams, threads', 'brocode'], ['c', 'Princeton: start the Percolation assignment', 'princeton']],
    [['c', 'Watch "Java 21" by Brian Goetz, then try records, switch patterns and sealed types', 'goetz'], ['c', 'Princeton: finish Percolation', 'princeton']],
  ],
  // Week 2 · 27–31 Dec
  [
    [['c', 'Bro Code Java: finish the remaining chapters', 'brocode'], ['c', 'Princeton: Stacks and Queues lectures', 'princeton']],
    [['g', 'Java 21 practice: rewrite 5 small programs with records, pattern matching and virtual threads'], ['c', 'Princeton: Elementary Sorts lectures', 'princeton']],
    [['c', 'Princeton: start Deques and Randomized Queues', 'princeton'], ['g', 'Collections and streams: 10 small exercises']],
    [['c', 'Princeton: finish Deques and Randomized Queues', 'princeton']],
    [['c', 'Princeton: Mergesort lectures', 'princeton'], ['g', 'Weekly review: what was hard, what to repeat']],
  ],
  // Week 3 · 3–7 Jan: SQL
  [
    [['c', 'PostgreSQL course: install, create tables, insert and select', 'postgres'], ['c', 'Princeton: Mergesort (finish)', 'princeton']],
    [['c', 'PostgreSQL course: joins, GROUP BY, aggregates', 'postgres'], ['c', 'Princeton: Quicksort lectures', 'princeton']],
    [['c', 'PostgreSQL course: constraints, foreign keys, relationships', 'postgres'], ['c', 'Princeton: start Collinear Points', 'princeton']],
    [['c', 'PostgreSQL course: finish, then write 10 practice queries on your own tables', 'postgres'], ['c', 'Princeton: Collinear Points', 'princeton']],
    [['c', 'Princeton: finish Collinear Points', 'princeton'], ['w', 'Sketch the wallet tables on paper: users, wallets, transactions']],
  ],
  // Week 4 · 10–14 Jan: indexes
  [
    [['c', 'Use The Index, Luke: Anatomy of an Index and The Where Clause', 'indexluke'], ['c', 'Princeton: Priority Queues lectures', 'princeton']],
    [['c', 'Use The Index, Luke: performance and joins', 'indexluke'], ['c', 'Princeton: start 8 Puzzle', 'princeton']],
    [['c', 'Use The Index, Luke: sorting and grouping; run EXPLAIN on your own queries', 'indexluke'], ['c', 'Princeton: 8 Puzzle', 'princeton']],
    [['c', 'Princeton: Symbol Tables and Binary Search Trees lectures; finish 8 Puzzle', 'princeton']],
    [['c', 'Princeton: Balanced Search Trees lectures', 'princeton'], ['g', 'Weekly review']],
  ],
  // Week 5 · 17–21 Jan: finish fundamentals
  [
    [['c', 'Princeton: Geometric Applications of BSTs lectures', 'princeton'], ['c', 'Missing Semester: Shell lecture', 'missing']],
    [['c', 'Princeton: Hash Tables lectures (end of Part I)', 'princeton'], ['c', 'Missing Semester: Version Control (Git) lecture', 'missing']],
    [['c', 'DSA Patterns for LeetCode Interviews: first half', 'dsapatterns'], ['c', 'Missing Semester: Debugging and Profiling lecture', 'missing']],
    [['c', 'DSA Patterns for LeetCode Interviews: second half', 'dsapatterns'], ['w', 'Create the wallet-api GitHub repo with a README outline']],
    [['g', 'Fundamentals check: list the topics to revisit later'], ['g', 'Weekly review: mark the "Fundamentals done" milestone']],
  ],
  // Week 6 · 24–28 Jan: Spring Boot
  [
    [['c', 'Amigoscode Spring Boot: setup and first REST endpoint', 'springboot'], ['c', 'Hussein Nasser: one video on how HTTP works', 'hussein']],
    [['c', 'Amigoscode Spring Boot: layers, dependency injection, configuration', 'springboot']],
    [['c', 'Amigoscode Spring Boot: database and repositories', 'springboot'], ['w', 'Generate the Spring Boot 3 project (Java 21, Web, JPA, PostgreSQL, Validation)']],
    [['c', 'Amigoscode Spring Boot: finish', 'springboot'], ['w', 'User entity and repository; connect to PostgreSQL']],
    [['w', 'Flyway migrations for users, wallets, transactions'], ['c', 'Hussein Nasser: one video on request/response and REST', 'hussein']],
  ],
  // Week 7 · 31 Jan – 4 Feb: JPA and the first endpoints
  [
    [['c', 'Spring Data JPA course: entities and relationships', 'jpa'], ['w', 'Wallet and Transaction entities (BigDecimal money, @Version)']],
    [['c', 'Spring Data JPA course: queries and paging', 'jpa'], ['w', 'GET /api/wallets/me and POST /api/wallets/me/topups']],
    [['c', 'Spring Data JPA course: finish', 'jpa'], ['w', 'Validation and one @ControllerAdvice error format']],
    [['w', 'GET /api/transactions with paging, newest first'], ['c', 'Hussein Nasser: one video on databases or connections', 'hussein']],
    [['w', 'Write a short design note: why BigDecimal and NUMERIC(19,2)'], ['g', 'Weekly review']],
  ],
  // Week 8 · 7–11 Feb: transfers, start applying
  [
    [['w', 'POST /api/transfers: debit, credit and record in one @Transactional method'], ['g', 'Set LinkedIn job alerts: Junior Java, Software Engineer I, Graduate Software Engineer']],
    [['w', 'Idempotency-Key: unique column, return the first result on retry'], ['g', 'Applications start today (see the repeating task)']],
    [['w', 'Concurrency: optimistic locking and a test that fires two transfers at once']],
    [['w', 'Rules: no negative balance, no self-transfer, frozen wallets, daily limit'], ['c', 'Hussein Nasser: one video on idempotency or locking', 'hussein']],
    [['w', 'OpenAPI / Swagger UI for every endpoint'], ['g', 'Weekly review']],
  ],
  // Week 9 · 14–18 Feb: security
  [
    [['c', 'Amigoscode Spring Security JWT: first third', 'security']],
    [['c', 'Amigoscode Spring Security JWT: second third', 'security']],
    [['c', 'Amigoscode Spring Security JWT: finish', 'security'], ['c', 'OktaDev: An Illustrated Guide to OAuth and OpenID Connect', 'oauth']],
    [['w', 'Register and login endpoints returning a JWT']],
    [['w', 'Protect every endpoint; admin-only wallet freeze'], ['g', 'Weekly review']],
  ],
  // Week 10 · 21–25 Feb: testing, first system design
  [
    [['c', 'Java Techie: JUnit and Mockito, first half', 'testing']],
    [['c', 'Java Techie: JUnit and Mockito, finish', 'testing'], ['w', 'Unit tests for the transfer service']],
    [['w', 'Unit tests for validation and error handling']],
    [['c', 'Dan Vega: Spring Boot Testcontainers', 'testcontainers'], ['w', 'Integration tests with Testcontainers PostgreSQL']],
    [['w', 'Integration test for two transfers at the same moment'], ['c', 'System Design course: first hour (light start)', 'sysdesign']],
  ],
  // Week 11 · 28 Feb – 4 Mar: Docker and CI
  [
    [['c', 'Nana Docker Crash Course: first half', 'docker']],
    [['c', 'Nana Docker Crash Course: finish', 'docker'], ['w', 'Dockerfile for the app']],
    [['w', 'docker-compose: app and PostgreSQL start with one command']],
    [['c', 'Nana GitHub Actions tutorial', 'actions']],
    [['w', 'GitHub Actions: build and run all tests on every push'], ['g', 'Weekly review']],
  ],
  // Week 12 · 7–11 Mar: ship it (Eid al-Fitr falls around this week; move tasks if needed)
  [
    [['w', 'Deploy live (Render, Railway or AWS free tier)']],
    [['w', 'Check the live link end to end through Swagger UI']],
    [['w', 'README: architecture diagram, how to run, live link, design decisions']],
    [['g', 'Add the Wallet API and your GitHub link to your CV and LinkedIn']],
    [['g', 'Mark the "Wallet API v1 live" milestone; weekly review']],
  ],
  // Week 13 · 14–18 Mar: microservices
  [
    [['c', 'Programming Techie microservices course: first part', 'microservices']],
    [['c', 'Programming Techie microservices course: second part', 'microservices']],
    [['c', 'Programming Techie microservices course: third part', 'microservices']],
    [['c', 'Programming Techie microservices course: finish', 'microservices']],
    [['w', 'Design note: why a separate notification service, and what it listens to'], ['g', 'Weekly review']],
  ],
  // Week 14 · 21–25 Mar: Kafka
  [
    [['c', 'Confluent Kafka 101: first half', 'kafka101']],
    [['c', 'Confluent Kafka 101: finish (with the hands-on exercises)', 'kafka101']],
    [['c', 'Amigoscode: Kafka with Spring Boot', 'kafkaspring']],
    [['w', 'Publish a TransferCompleted event to Kafka after each transfer']],
    [['w', 'Small notification service that consumes the event'], ['g', 'Weekly review']],
  ],
  // Week 15 · 28 Mar – 1 Apr: Redis and Kubernetes
  [
    [['c', 'Nana Redis Crash Course', 'redis']],
    [['w', 'Redis: cache wallet lookups and rate-limit login']],
    [['c', 'Nana Kubernetes Crash Course: first half', 'k8s']],
    [['c', 'Nana Kubernetes Crash Course: finish', 'k8s']],
    [['w', 'Run the wallet on a local Kubernetes cluster (minikube or kind)'], ['g', 'Weekly review']],
  ],
  // Week 16 · 4–8 Apr: AWS and Spring AI
  [
    [['c', 'AWS course: cloud concepts, IAM, EC2 and ECS sections', 'aws']],
    [['c', 'AWS course: S3, RDS and networking basics', 'aws']],
    [['c', 'Dan Vega Spring AI workshop: first half', 'springai']],
    [['c', 'Dan Vega Spring AI workshop: finish', 'springai']],
    [['a', 'Plan the AI feature: spending categories or a docs assistant; write the design note'], ['g', 'Weekly review']],
  ],
  // Week 17 · 11–15 Apr: build the AI project
  [
    [['a', 'Spring AI setup: call the model from the wallet project']],
    [['a', 'Build the main AI feature end to end']],
    [['a', 'Tests and error handling for the AI feature; add it to the README']],
    [['c', 'Anthropic Academy: Claude Code in Action', 'claudecode']],
    [['c', 'System Design course: next section', 'sysdesign'], ['g', 'Mark the "Kafka, Redis and Spring AI added" milestone']],
  ],
  // Week 18 · 18–22 Apr: system design
  [
    [['c', 'System Design course: load balancing and caching', 'sysdesign']],
    [['c', 'System Design course: databases, sharding and replication', 'sysdesign']],
    [['c', 'System Design course: finish', 'sysdesign']],
    [['c', 'Okhravi Design Patterns: Strategy, Observer, Decorator', 'patterns']],
    [['c', 'Okhravi Design Patterns: Factory, Abstract Factory, Singleton', 'patterns'], ['g', 'Weekly review']],
  ],
  // Week 19 · 25–29 Apr: patterns and senior thinking
  [
    [['c', 'Okhravi Design Patterns: Command, Adapter, Facade, Proxy', 'patterns']],
    [['c', 'Okhravi Design Patterns: finish; review each on Refactoring.Guru', 'refguru']],
    [['c', 'Design Software Systems Like a Senior Engineer: first half', 'senior']],
    [['c', 'Design Software Systems Like a Senior Engineer: finish', 'senior']],
    [['w', 'Refactor one part of the wallet using a pattern you learned; write why'], ['g', 'Weekly review']],
  ],
  // Week 20 · 2–6 May: interview prep
  [
    [['c', 'Hussein Nasser: How to Become a Good Backend Engineer', 'goodbackend'], ['g', 'Interview prep: core Java questions (collections, equals/hashCode, threads)']],
    [['g', 'Interview prep: Spring Boot and JPA questions']],
    [['g', 'Interview prep: SQL and indexes questions']],
    [['g', 'Write 5 stories: Atos internship, Wallet API, a hard bug, a decision, what you did since graduating']],
    [['g', 'Mock interview 1 (a friend, Pramp or recorded yourself)'], ['g', 'Weekly review']],
  ],
  // Week 21 · 9–13 May
  [
    [['g', 'System design practice: design a URL shortener out loud']],
    [['g', 'System design practice: design a payment or wallet system']],
    [['g', 'Mock interview 2']],
    [['w', 'Polish: fix open issues, update the README and the live demo']],
    [['g', 'Follow up on every application older than 7 days'], ['g', 'Weekly review']],
  ],
  // Week 22 · 16–20 May (Eid al-Adha falls around this week; move tasks if needed)
  [
    [['g', 'Light day: review your notes from the system design course']],
    [['g', 'Light day: 3 Java interview questions out loud']],
    [['g', 'Interview prep: explain the Wallet API in 2 minutes and in 10 minutes']],
    [['g', 'Mock interview 3']],
    [['g', 'Update your CV and LinkedIn with everything new'], ['g', 'Weekly review']],
  ],
  // Week 23 · 23–27 May
  [
    [['g', 'Revisit the weakest topics from your mock interviews']],
    [['g', 'One more system design practice: design a notification service']],
    [['g', 'Message 5 more people for referrals']],
    [['g', 'Follow up on all open applications']],
    [['g', 'Final review: what worked, what to keep doing until you are hired']],
  ],
];

// Tasks that repeat on study days until you turn them off.
const REPEATING = [
  { title: 'NeetCode: 2 problems (try first, then watch the explanation)', from: '2026-12-27', days: STUDY_DAYS, tag: 'g' },
  { title: 'Apply: 2 tailored applications (log them in your job tracker)', from: '2027-02-07', days: STUDY_DAYS, tag: 'g' },
  { title: 'Referrals: message 3 people (Sadat alumni or engineers at target companies)', from: '2027-02-11', days: [4], tag: 'g' },
];

const MILESTONES = [
  ['Fundamentals done: Java 21, Princeton Part I, SQL', '2027-01-21'],
  ['First 20 applications sent', '2027-02-18'],
  ['Wallet API v1 live with tests and CI', '2027-03-11'],
  ['Kafka, Redis and Spring AI added', '2027-04-15'],
  ['System design and design patterns done', '2027-04-29'],
  ['3 mock interviews done', '2027-05-20'],
  ['Hired', '2027-06-01'],
];

function addDaysISO(day, count) {
  const [y, m, d] = day.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + count, 12));
  return date.toISOString().slice(0, 10);
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];

// Builds everything fresh, with new ids. Pure: it reads nothing and saves nothing.
export function buildPlan(now = new Date().toISOString()) {
  const id = () => crypto.randomUUID();
  const base = { createdAt: now, planId: PLAN_ID, archived: false };

  const goal = {
    ...base, id: id(), title: 'Get hired as a Java backend developer', horizon: 'Short term', area: 'Career',
    targetDate: '2027-06-01', progress: 0, log: [], parentId: '',
    notes: 'Java Job Plan 2027: 23 weeks, Sunday to Thursday, 4–5 hours a day. Courses are in Learning, projects in Projects, and every day has its tasks.',
    milestones: MILESTONES.map(([title, due]) => ({ id: id(), createdAt: now, title, due, done: false, doneDate: '' })),
  };
  const wallet = {
    ...base, id: id(), title: 'Wallet API', type: 'Project', status: 'Idea', startDate: '2027-01-24', link: '', photos: [],
    notes: 'Spring Boot 3, Java 21, PostgreSQL, JWT, transfers with transactions, locking and idempotency keys, tests with JUnit, Mockito and Testcontainers, Docker, GitHub Actions, deployed live. Later: Kafka notification service and Redis.',
  };
  const ai = {
    ...base, id: id(), title: 'Spring AI feature for the Wallet API', type: 'Project', status: 'Idea', startDate: '2027-04-08', link: '', photos: [],
    notes: 'Automatic spending categories for transactions, or an assistant that answers questions from the API docs. Built with Spring AI.',
  };

  const courses = Object.entries(COURSES).map(([key, c], index) => ({
    ...base, id: id(), courseKey: key, title: c.title, platform: c.platform, link: c.link, playlist: '',
    status: 'Planned', totalLessons: '', doneLessons: 0, startDate: '',
    notes: `${c.role} · Java Job Plan week ${c.weeks}.`, order: index,
  }));

  const task = (tag, title, date, courseKey) => {
    const course = courseKey && COURSES[courseKey];
    return {
      ...base, id: id(), title, kind: 'Task', date, time: '', repeat: 'Does not repeat', days: [],
      goalId: tag === 'c' || tag === 'g' ? goal.id : '',
      projectId: tag === 'w' ? wallet.id : tag === 'a' ? ai.id : '',
      notes: course ? `${course.title} (${course.role})\n${course.link}` : '',
      done: false, doneDate: '', doneDates: [],
    };
  };

  const tasks = [];
  WEEKS.forEach((week, w) => {
    week.forEach((dayTasks, d) => {
      const date = addDaysISO(START, w * 7 + 1 + d);
      for (const [tag, title, courseKey] of dayTasks) tasks.push(task(tag, title, date, courseKey));
    });
  });
  for (const r of REPEATING) {
    tasks.push({ ...task(r.tag, r.title, r.from), repeat: 'On certain days', days: r.days });
  }
  return { goal, projects: [wallet, ai], courses, tasks, dayNames: DAY_NAMES };
}

export const planAdded = () => ['goals', 'projects', 'courses', 'tasks'].some((key) => items(key).some((item) => item.planId === PLAN_ID));

export function planCounts() {
  const plan = buildPlan();
  return { courses: plan.courses.length, tasks: plan.tasks.length, weeks: WEEKS.length, milestones: plan.goal.milestones.length };
}

export function addJavaPlan() {
  const plan = buildPlan();
  return commit((next) => {
    if (['goals', 'projects', 'courses', 'tasks'].some((key) => (next[key] || []).some((item) => item.planId === PLAN_ID))) {
      throw new Error('The Java plan is already in your tracker.');
    }
    const now = new Date().toISOString();
    const stamp = (item) => ({ ...item, updatedAt: now });
    next.goals.push(stamp(plan.goal));
    next.projects.push(...plan.projects.map(stamp));
    next.courses.push(...plan.courses.map(stamp));
    next.tasks.push(...plan.tasks.map(stamp));
  });
}

// Removes only what the plan added, including anything you ticked inside it.
export function removeJavaPlan() {
  return commit((next) => {
    const gone = new Set();
    for (const key of ['goals', 'projects', 'courses', 'tasks']) {
      next[key] = (next[key] || []).filter((item) => {
        if (item.planId === PLAN_ID) { gone.add(item.id); return false; }
        return true;
      });
    }
    // Your own tasks that you linked to the plan's goal or projects keep living, unlinked.
    next.tasks.forEach((item) => { if (gone.has(item.goalId)) item.goalId = ''; if (gone.has(item.projectId)) item.projectId = ''; });
    next.goals.forEach((item) => { if (gone.has(item.parentId)) item.parentId = ''; });
    next.bucket.forEach((item) => { if (gone.has(item.goalId)) item.goalId = ''; });
  });
}
