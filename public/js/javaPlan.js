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
  aicap: { title: 'AI capabilities and limitations (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/', role: 'Must do', weeks: '2' },
  cc101: { title: 'Claude Code 101 (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/collections/build-with-claude', role: 'Must do', weeks: '5' },
  claudecode: { title: 'Claude Code in Action (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/collections/build-with-claude', role: 'Must do', weeks: '5' },
  skills: { title: 'Claude Code skills tutorials (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/collections/build-with-claude', role: 'Do after', weeks: '5' },
  subagents: { title: 'Introduction to subagents (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/collections/build-with-claude', role: 'Do after', weeks: '12' },
  platform101: { title: 'Claude Platform 101 (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/products/platform', role: 'Must do', weeks: '16' },
  claudeapi: { title: 'Building with the Claude API (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/products/platform', role: 'Must do', weeks: '17' },
  evals: { title: 'Introduction to evals (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/products/platform', role: 'Must do', weeks: '17' },
  articles: { title: 'Anthropic engineering articles on agents (linked from Claude Academy)', platform: 'anthropic.com', link: 'https://academy.claude.com/products/platform', role: 'Do after', weeks: '18–19' },
  mcp: { title: 'Introduction to Model Context Protocol (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/products/platform', role: 'Must do', weeks: '20' },
  mcpadv: { title: 'Model Context Protocol: Advanced topics (Claude Academy)', platform: 'Claude Academy', link: 'https://academy.claude.com/products/platform', role: 'Do after', weeks: '20' },
  sysdesign: { title: 'System Design Concepts Course and Interview Prep (freeCodeCamp)', platform: 'YouTube', link: yt('freeCodeCamp System Design Concepts Course and Interview Prep'), role: 'Must do', weeks: '10–18' },
  patterns: { title: 'Design Patterns in OOP (Christopher Okhravi)', platform: 'YouTube', link: yt('Christopher Okhravi Design Patterns in Object Oriented Programming'), role: 'Must do', weeks: '18–19' },
  refguru: { title: 'Refactoring.Guru Design Patterns', platform: 'Website', link: 'https://refactoring.guru/design-patterns', role: 'Do after', weeks: '19' },
  senior: { title: 'Design Software Systems Like a Senior Engineer (freeCodeCamp)', platform: 'YouTube', link: yt('freeCodeCamp Design Software Systems Like a Senior Engineer Complete Course'), role: 'Must do', weeks: '19' },
  goodbackend: { title: 'How to Become a Good Backend Engineer (Hussein Nasser)', platform: 'YouTube', link: yt('Hussein Nasser How to Become a Good Backend Engineer Fundamentals'), role: 'Must do', weeks: '20' },
};

// What to actually do in the tasks that would otherwise just say "practice".
const N = {
  goetzPractice: [
    'Try each feature in a small file:',
    '1. A record Point(int x, int y) with a compact constructor that rejects negative values.',
    '2. A sealed interface Shape permits Circle, Square, Rectangle (all records).',
    '3. A switch expression with pattern matching that returns the area of any Shape.',
    '4. A text block holding a JSON string, printed with formatted().',
  ].join('\n'),
  fivePrograms: [
    '1. Bank account: record Account(String owner, BigDecimal balance); deposit and withdraw return a new Account and throw on a negative balance.',
    '2. Shapes: sealed interface Shape with Circle, Square, Triangle; print total area of a List<Shape> using switch pattern matching.',
    '3. Word counter: read a text file, print the 10 most frequent words (Files.lines, streams, Collectors.groupingBy, counting).',
    '4. Grades report: record Student(String name, String course, int grade); print the average per course and the top student per course.',
    '5. Virtual threads: start 1,000 tasks that each sleep 1 second with Executors.newVirtualThreadPerTaskExecutor(), and time how long it takes compared with a fixed pool of 10 threads.',
  ].join('\n'),
  tenExercises: [
    'Use a List<Employee> record (name, department, city, salary) with about 15 sample rows.',
    '1. Remove duplicates from a list while keeping order (LinkedHashSet).',
    '2. Count how often each character appears in a string (Map.merge).',
    '3. The 3 longest words in a sentence (sorted, limit).',
    '4. Group employees by city (groupingBy).',
    '5. Average salary per department (groupingBy + averagingDouble).',
    '6. Flatten a List<List<Integer>> into one list (flatMap).',
    '7. Split numbers into even and odd (partitioningBy).',
    '8. The first character that does not repeat in a string.',
    '9. Join all names with ", " (Collectors.joining).',
    '10. Sort employees by department, then by salary from high to low (Comparator.comparing().thenComparing()).',
  ].join('\n'),
  tenQueries: [
    'Create 4 tables: customers(id, name, city), products(id, name, price), orders(id, customer_id, created_at), order_items(order_id, product_id, qty). Insert about 20 rows each.',
    '1. Customers who never ordered (LEFT JOIN … IS NULL).',
    '2. Total spent per customer, top 5.',
    '3. Number of orders per month.',
    '4. Products that were never sold.',
    '5. Average order value per city.',
    '6. Customers with more than 3 orders (HAVING).',
    '7. The second-highest order total.',
    '8. Running total of spending per customer (SUM … OVER).',
    '9. Rank products by revenue (RANK()).',
    '10. The latest order of each customer (ROW_NUMBER() or DISTINCT ON).',
  ].join('\n'),
  explain: [
    '1. Fill a table with 500,000 rows: INSERT INTO orders … SELECT … FROM generate_series(1, 500000).',
    '2. Run EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 42; note the time and "Seq Scan".',
    '3. CREATE INDEX ON orders(customer_id); run it again and note "Index Scan" and the new time.',
    '4. Try WHERE created_at > now() - interval \'7 days\' with and without an index on created_at.',
    '5. Write 3 lines in your notes: what changed and why.',
  ].join('\n'),
  fundCheck: [
    'Answer from memory, then check:',
    '- When is a HashMap lookup not O(1)?',
    '- ArrayList vs LinkedList: when would you pick each?',
    '- What does equals/hashCode have to do with HashSet?',
    '- Why is mergesort stable and quicksort usually not?',
    '- What does a database index cost you?',
    '- What is the difference between INNER and LEFT JOIN?',
    'Anything you could not answer goes on a "revisit" list.',
  ].join('\n'),
  review: [
    'Answer in 5 minutes (the Reflect page works well for this):',
    '1. What did I finish this week, and what did I skip?',
    '2. What was hardest, and what will I repeat?',
    '3. Am I on schedule? If not, which tasks move to next week?',
  ].join('\n'),
  claudeMd: [
    'Create CLAUDE.md in the repo root with:',
    '- What the project is (one paragraph) and the stack (Java 21, Spring Boot 3, PostgreSQL).',
    '- Commands: how to build, run and test (./mvnw test).',
    '- Rules: money is BigDecimal, every endpoint gets a test, errors go through @ControllerAdvice, no secrets in code.',
    '- Where things live: controllers, services, repositories, migrations.',
    'Then ask Claude Code to explain the project back to you, to check it understood.',
  ].join('\n'),
  howAI: [
    'Add a short README section, honest and specific:',
    '- Which tools you used (Claude Code, Copilot) and for what (tests, boilerplate, reviews).',
    '- What you wrote yourself (the transfer logic, the locking).',
    '- One mistake the AI made and how your tests or review caught it.',
    'This is the proof SIHAMCO and SPICE asked for in their posts.',
  ].join('\n'),
  javaQuestions: [
    '1. What is the difference between == and equals()?',
    '2. Why must equals() and hashCode() be overridden together?',
    '3. How does a HashMap work inside? What happens on a collision?',
    '4. ArrayList vs LinkedList vs ArrayDeque.',
    '5. Checked vs unchecked exceptions, and when to use each.',
    '6. Why are Strings immutable? What is the string pool?',
    '7. What does final mean on a variable, a method and a class?',
    '8. What is a race condition, and how do synchronized and AtomicInteger fix it?',
    '9. What are virtual threads, and when do they help?',
    '10. Records vs classes: what do records give you, and what can they not do?',
  ].join('\n'),
  springQuestions: [
    '1. What does @SpringBootApplication do?',
    '2. What is dependency injection, and why constructor injection?',
    '3. @Component vs @Service vs @Repository vs @Controller.',
    '4. Bean scopes: singleton vs prototype.',
    '5. How does @Transactional work, and when does it not work (self-calls, private methods)?',
    '6. What is the N+1 query problem, and how do you fix it (fetch join, @EntityGraph)?',
    '7. Lazy vs eager loading.',
    '8. How does JWT authentication work in your Wallet API, step by step?',
    '9. How do you handle errors globally (@ControllerAdvice)?',
    '10. Optimistic vs pessimistic locking, using your transfer endpoint as the example.',
  ].join('\n'),
  sqlQuestions: [
    '1. INNER vs LEFT vs RIGHT vs FULL JOIN.',
    '2. WHERE vs HAVING.',
    '3. What is an index, and when does it slow things down?',
    '4. What are ACID transactions? Give an example from the wallet.',
    '5. Isolation levels and what a dirty read is.',
    '6. What is normalization, and when would you denormalize?',
    '7. How would you find duplicate emails in a users table?',
    '8. Write a query for the top 3 salaries per department.',
  ].join('\n'),
  mock: [
    '45 minutes, timed, camera on or recorded:',
    '- 5 min: introduce yourself and the Wallet API.',
    '- 25 min: one NeetCode medium you have not seen, talking out loud.',
    '- 10 min: 3 questions from the Java, Spring or SQL lists.',
    '- 5 min: your questions for them.',
    'Free partners: a friend, Pramp (pramp.com) or interviewing.io practice. Afterwards write down 3 things to fix.',
  ].join('\n'),
};

// NeetCode 150, in NeetCode's own order. Two a day from week 2 finishes them on Thursday 8 April.
const NEETCODE_150 = [
  ['Arrays & Hashing', ['Contains Duplicate', 'Valid Anagram', 'Two Sum', 'Group Anagrams', 'Top K Frequent Elements', 'Encode and Decode Strings', 'Product of Array Except Self', 'Valid Sudoku', 'Longest Consecutive Sequence']],
  ['Two Pointers', ['Valid Palindrome', 'Two Sum II – Input Array Is Sorted', '3Sum', 'Container With Most Water', 'Trapping Rain Water']],
  ['Sliding Window', ['Best Time to Buy and Sell Stock', 'Longest Substring Without Repeating Characters', 'Longest Repeating Character Replacement', 'Permutation in String', 'Minimum Window Substring', 'Sliding Window Maximum']],
  ['Stack', ['Valid Parentheses', 'Min Stack', 'Evaluate Reverse Polish Notation', 'Generate Parentheses', 'Daily Temperatures', 'Car Fleet', 'Largest Rectangle in Histogram']],
  ['Binary Search', ['Binary Search', 'Search a 2D Matrix', 'Koko Eating Bananas', 'Find Minimum in Rotated Sorted Array', 'Search in Rotated Sorted Array', 'Time Based Key-Value Store', 'Median of Two Sorted Arrays']],
  ['Linked List', ['Reverse Linked List', 'Merge Two Sorted Lists', 'Reorder List', 'Remove Nth Node From End of List', 'Copy List with Random Pointer', 'Add Two Numbers', 'Linked List Cycle', 'Find the Duplicate Number', 'LRU Cache', 'Merge K Sorted Lists', 'Reverse Nodes in K-Group']],
  ['Trees', ['Invert Binary Tree', 'Maximum Depth of Binary Tree', 'Diameter of Binary Tree', 'Balanced Binary Tree', 'Same Tree', 'Subtree of Another Tree', 'Lowest Common Ancestor of a BST', 'Binary Tree Level Order Traversal', 'Binary Tree Right Side View', 'Count Good Nodes in Binary Tree', 'Validate Binary Search Tree', 'Kth Smallest Element in a BST', 'Construct Binary Tree from Preorder and Inorder Traversal', 'Binary Tree Maximum Path Sum', 'Serialize and Deserialize Binary Tree']],
  ['Heap / Priority Queue', ['Kth Largest Element in a Stream', 'Last Stone Weight', 'K Closest Points to Origin', 'Kth Largest Element in an Array', 'Task Scheduler', 'Design Twitter', 'Find Median from Data Stream']],
  ['Backtracking', ['Subsets', 'Combination Sum', 'Permutations', 'Subsets II', 'Combination Sum II', 'Word Search', 'Palindrome Partitioning', 'Letter Combinations of a Phone Number', 'N-Queens']],
  ['Tries', ['Implement Trie (Prefix Tree)', 'Design Add and Search Words Data Structure', 'Word Search II']],
  ['Graphs', ['Number of Islands', 'Clone Graph', 'Max Area of Island', 'Pacific Atlantic Water Flow', 'Surrounded Regions', 'Rotting Oranges', 'Walls and Gates', 'Course Schedule', 'Course Schedule II', 'Redundant Connection', 'Number of Connected Components in an Undirected Graph', 'Graph Valid Tree', 'Word Ladder']],
  ['Advanced Graphs', ['Reconstruct Itinerary', 'Min Cost to Connect All Points', 'Network Delay Time', 'Swim in Rising Water', 'Alien Dictionary', 'Cheapest Flights Within K Stops']],
  ['1-D Dynamic Programming', ['Climbing Stairs', 'Min Cost Climbing Stairs', 'House Robber', 'House Robber II', 'Longest Palindromic Substring', 'Palindromic Substrings', 'Decode Ways', 'Coin Change', 'Maximum Product Subarray', 'Word Break', 'Longest Increasing Subsequence', 'Partition Equal Subset Sum']],
  ['2-D Dynamic Programming', ['Unique Paths', 'Longest Common Subsequence', 'Best Time to Buy and Sell Stock with Cooldown', 'Coin Change II', 'Target Sum', 'Interleaving String', 'Longest Increasing Path in a Matrix', 'Distinct Subsequences', 'Edit Distance', 'Burst Balloons', 'Regular Expression Matching']],
  ['Greedy', ['Maximum Subarray', 'Jump Game', 'Jump Game II', 'Gas Station', 'Hand of Straights', 'Merge Triplets to Form Target Triplet', 'Partition Labels', 'Valid Parenthesis String']],
  ['Intervals', ['Insert Interval', 'Merge Intervals', 'Non-overlapping Intervals', 'Meeting Rooms', 'Meeting Rooms II', 'Minimum Interval to Include Each Query']],
  ['Math & Geometry', ['Rotate Image', 'Spiral Matrix', 'Set Matrix Zeroes', 'Happy Number', 'Plus One', 'Pow(x, n)', 'Multiply Strings', 'Detect Squares']],
  ['Bit Manipulation', ['Single Number', 'Number of 1 Bits', 'Counting Bits', 'Reverse Bits', 'Missing Number', 'Sum of Two Integers', 'Reverse Integer']],
].flatMap(([topic, names]) => names.map((name) => ({ topic, name })));

// The Blind 75 minus 5 of its hardest, redone under a 25-minute timer in weeks 17–23.
const REDO_70 = [
  'Two Sum', 'Best Time to Buy and Sell Stock', 'Contains Duplicate', 'Product of Array Except Self', 'Maximum Subarray',
  'Maximum Product Subarray', 'Find Minimum in Rotated Sorted Array', 'Search in Rotated Sorted Array', '3Sum', 'Container With Most Water',
  'Sum of Two Integers', 'Number of 1 Bits', 'Counting Bits', 'Missing Number', 'Reverse Bits',
  'Climbing Stairs', 'Coin Change', 'Longest Increasing Subsequence', 'Longest Common Subsequence', 'Word Break',
  'Combination Sum', 'House Robber', 'House Robber II', 'Decode Ways', 'Unique Paths',
  'Jump Game', 'Clone Graph', 'Course Schedule', 'Pacific Atlantic Water Flow', 'Number of Islands',
  'Longest Consecutive Sequence', 'Graph Valid Tree', 'Number of Connected Components in an Undirected Graph', 'Insert Interval', 'Merge Intervals',
  'Non-overlapping Intervals', 'Meeting Rooms', 'Meeting Rooms II', 'Reverse Linked List', 'Linked List Cycle',
  'Merge Two Sorted Lists', 'Merge K Sorted Lists', 'Remove Nth Node From End of List', 'Reorder List', 'Set Matrix Zeroes',
  'Spiral Matrix', 'Rotate Image', 'Word Search', 'Longest Substring Without Repeating Characters', 'Longest Repeating Character Replacement',
  'Valid Anagram', 'Group Anagrams', 'Valid Parentheses', 'Valid Palindrome', 'Longest Palindromic Substring',
  'Palindromic Substrings', 'Encode and Decode Strings', 'Maximum Depth of Binary Tree', 'Same Tree', 'Invert Binary Tree',
  'Binary Tree Level Order Traversal', 'Serialize and Deserialize Binary Tree', 'Subtree of Another Tree', 'Construct Binary Tree from Preorder and Inorder Traversal', 'Validate Binary Search Tree',
  'Kth Smallest Element in a BST', 'Lowest Common Ancestor of a BST', 'Implement Trie (Prefix Tree)', 'Design Add and Search Words Data Structure', 'Top K Frequent Elements',
];

const DSA_HOW = 'Find both on neetcode.io/practice (NeetCode 150 list) or leetcode.com. Try alone for 25 minutes; if stuck, watch NeetCode\'s video, then write the solution again yourself without looking.';
const REDO_HOW = 'Redo from scratch with a 25-minute timer, talking out loud as in an interview. Write the time and space complexity in a comment.';

// The coding problems for a study day: week index w (0 = week 1), day index d (0 = Sunday).
function dsaFor(w, d) {
  if (w === 0) return null; // Week 1 is Java and Princeton only.
  if (w <= 15) {
    const first = ((w - 1) * 5 + d) * 2;
    const pair = NEETCODE_150.slice(first, first + 2);
    if (!pair.length) return null;
    const topics = [...new Set(pair.map((p) => p.topic))].join(' / ');
    return {
      title: `NeetCode #${first + 1}–${first + pair.length}: ${pair.map((p) => p.name).join(' + ')}`,
      notes: `Topic: ${topics}.\n${DSA_HOW}`,
    };
  }
  const first = ((w - 16) * 5 + d) * 2;
  const pair = REDO_70.slice(first, first + 2);
  if (!pair.length) return null;
  return { title: `Timed redo: ${pair.join(' + ')}`, notes: REDO_HOW };
}

// Each study day: [what it belongs to, task, course key, notes]. "c" = course (goal), "w" = Wallet API,
// "a" = AI project, "g" = job hunt (goal).
const WEEKS = [
  // Week 1 · 20–24 Dec: Java refresh, Princeton week 1
  [
    [['g', 'Set up JDK 21, IntelliJ and Git; enrol in Princeton Algorithms on Coursera (free)'], ['c', 'Bro Code Java: basics up to methods (1.5×, skip what you know)', 'brocode']],
    [['c', 'Bro Code Java: OOP, inheritance, interfaces, polymorphism', 'brocode'], ['c', 'Princeton: Union-Find lectures', 'princeton']],
    [['c', 'Bro Code Java: exceptions, generics, collections', 'brocode'], ['c', 'Princeton: Analysis of Algorithms lectures', 'princeton']],
    [['c', 'Bro Code Java: lambdas, streams, threads', 'brocode'], ['c', 'Princeton: start the Percolation assignment', 'princeton']],
    [['c', 'Watch "Java 21" by Brian Goetz, then try records, switch patterns and sealed types', 'goetz', N.goetzPractice], ['c', 'Princeton: finish Percolation', 'princeton']],
  ],
  // Week 2 · 27–31 Dec
  [
    [['c', 'Bro Code Java: finish the remaining chapters', 'brocode'], ['c', 'Princeton: Stacks and Queues lectures', 'princeton']],
    [['g', 'Java 21 practice: write the 5 small programs in the notes', null, N.fivePrograms], ['c', 'Princeton: Elementary Sorts lectures', 'princeton']],
    [['c', 'Princeton: start Deques and Randomized Queues', 'princeton'], ['g', 'Collections and streams: the 10 exercises in the notes', null, N.tenExercises]],
    [['c', 'Princeton: finish Deques and Randomized Queues', 'princeton'], ['c', 'Claude Academy: AI capabilities and limitations, lessons 1–7', 'aicap']],
    [['c', 'Princeton: Mergesort lectures', 'princeton'], ['c', 'Claude Academy: AI capabilities and limitations, lessons 8–13 and the quiz', 'aicap'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 3 · 3–7 Jan: SQL
  [
    [['c', 'PostgreSQL course: install, create tables, insert and select', 'postgres'], ['c', 'Princeton: Mergesort (finish)', 'princeton']],
    [['c', 'PostgreSQL course: joins, GROUP BY, aggregates', 'postgres'], ['c', 'Princeton: Quicksort lectures', 'princeton']],
    [['c', 'PostgreSQL course: constraints, foreign keys, relationships', 'postgres'], ['c', 'Princeton: start Collinear Points', 'princeton']],
    [['c', 'PostgreSQL course: finish, then write the 10 practice queries in the notes', 'postgres', N.tenQueries], ['c', 'Princeton: Collinear Points', 'princeton']],
    [['c', 'Princeton: finish Collinear Points', 'princeton'], ['w', 'Sketch the wallet tables on paper: users, wallets, transactions']],
  ],
  // Week 4 · 10–14 Jan: indexes
  [
    [['c', 'Use The Index, Luke: Anatomy of an Index and The Where Clause', 'indexluke'], ['c', 'Princeton: Priority Queues lectures', 'princeton']],
    [['c', 'Use The Index, Luke: performance and joins', 'indexluke'], ['c', 'Princeton: start 8 Puzzle', 'princeton']],
    [['c', 'Use The Index, Luke: sorting and grouping; then the EXPLAIN experiment in the notes', 'indexluke', N.explain], ['c', 'Princeton: 8 Puzzle', 'princeton']],
    [['c', 'Princeton: Symbol Tables and Binary Search Trees lectures; finish 8 Puzzle', 'princeton']],
    [['c', 'Princeton: Balanced Search Trees lectures', 'princeton'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 5 · 17–21 Jan: finish fundamentals
  [
    [['c', 'Princeton: Geometric Applications of BSTs lectures', 'princeton'], ['c', 'Missing Semester: Shell lecture', 'missing']],
    [['c', 'Princeton: Hash Tables lectures (end of Part I)', 'princeton'], ['c', 'Missing Semester: Version Control (Git) lecture', 'missing']],
    [['c', 'DSA Patterns for LeetCode Interviews: first half', 'dsapatterns'], ['c', 'Missing Semester: Debugging and Profiling lecture', 'missing']],
    [['c', 'DSA Patterns for LeetCode Interviews: second half', 'dsapatterns'], ['w', 'Create the wallet-api GitHub repo with a README outline'], ['c', 'Claude Academy: Claude Code 101 (install Claude Code while you watch)', 'cc101']],
    [['g', 'Fundamentals check: answer the questions in the notes without looking anything up', null, N.fundCheck], ['c', 'Claude Academy: Claude Code in Action', 'claudecode'], ['c', 'Claude Academy: skills tutorials (What are skills? and Creating your first skill)', 'skills'], ['g', 'Weekly review: mark the "Fundamentals done" milestone', null, N.review]],
  ],
  // Week 6 · 24–28 Jan: Spring Boot
  [
    [['c', 'Amigoscode Spring Boot: setup and first REST endpoint', 'springboot'], ['c', 'Hussein Nasser: one video on how HTTP works', 'hussein']],
    [['c', 'Amigoscode Spring Boot: layers, dependency injection, configuration', 'springboot']],
    [['c', 'Amigoscode Spring Boot: database and repositories', 'springboot'], ['w', 'Generate the Spring Boot 3 project (Java 21, Web, JPA, PostgreSQL, Validation)']],
    [['c', 'Amigoscode Spring Boot: finish', 'springboot'], ['w', 'User entity and repository; connect to PostgreSQL']],
    [['w', 'Flyway migrations for users, wallets, transactions'], ['c', 'Hussein Nasser: one video on request/response and REST', 'hussein'], ['w', 'Write a CLAUDE.md for wallet-api (what to put in it is in the notes)', null, N.claudeMd]],
  ],
  // Week 7 · 31 Jan – 4 Feb: JPA and the first endpoints
  [
    [['c', 'Spring Data JPA course: entities and relationships', 'jpa'], ['w', 'Wallet and Transaction entities (BigDecimal money, @Version)']],
    [['c', 'Spring Data JPA course: queries and paging', 'jpa'], ['w', 'GET /api/wallets/me and POST /api/wallets/me/topups']],
    [['c', 'Spring Data JPA course: finish', 'jpa'], ['w', 'Validation and one @ControllerAdvice error format']],
    [['w', 'GET /api/transactions with paging, newest first'], ['c', 'Hussein Nasser: one video on databases or connections', 'hussein']],
    [['w', 'Write a short design note: why BigDecimal and NUMERIC(19,2)'], ['g', 'Sign up for the next free "Claude Code: Advanced" webinar on academy.claude.com'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 8 · 7–11 Feb: transfers, start applying
  [
    [['w', 'POST /api/transfers: debit, credit and record in one @Transactional method'], ['g', 'Set LinkedIn job alerts: Junior Java, Software Engineer I, Graduate Software Engineer']],
    [['w', 'Idempotency-Key: unique column, return the first result on retry'], ['g', 'Applications start today (see the repeating task)']],
    [['w', 'Concurrency: optimistic locking and a test that fires two transfers at once']],
    [['w', 'Rules: no negative balance, no self-transfer, frozen wallets, daily limit'], ['c', 'Hussein Nasser: one video on idempotency or locking', 'hussein']],
    [['w', 'OpenAPI / Swagger UI for every endpoint'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 9 · 14–18 Feb: security
  [
    [['c', 'Amigoscode Spring Security JWT: first third', 'security']],
    [['c', 'Amigoscode Spring Security JWT: second third', 'security']],
    [['c', 'Amigoscode Spring Security JWT: finish', 'security'], ['c', 'OktaDev: An Illustrated Guide to OAuth and OpenID Connect', 'oauth']],
    [['w', 'Register and login endpoints returning a JWT']],
    [['w', 'Protect every endpoint; admin-only wallet freeze'], ['g', 'Weekly review', null, N.review]],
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
    [['w', 'GitHub Actions: build and run all tests on every push'], ['w', 'Add a Claude Code hook that runs the tests after Claude edits code'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 12 · 7–11 Mar: ship it (Eid al-Fitr falls around this week; move tasks if needed)
  [
    [['w', 'Deploy live (Render, Railway or AWS free tier)']],
    [['w', 'Check the live link end to end through Swagger UI']],
    [['w', 'README: architecture diagram, how to run, live link, design decisions'], ['w', 'README: add a "How I used AI" section', null, N.howAI]],
    [['g', 'Add the Wallet API and your GitHub link to your CV and LinkedIn']],
    [['c', 'Claude Academy: Introduction to subagents', 'subagents'], ['g', 'Mark the "Wallet API v1 live" milestone; weekly review', null, N.review]],
  ],
  // Week 13 · 14–18 Mar: microservices
  [
    [['c', 'Programming Techie microservices course: first part', 'microservices']],
    [['c', 'Programming Techie microservices course: second part', 'microservices']],
    [['c', 'Programming Techie microservices course: third part', 'microservices']],
    [['c', 'Programming Techie microservices course: finish', 'microservices']],
    [['w', 'Design note: why a separate notification service, and what it listens to'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 14 · 21–25 Mar: Kafka
  [
    [['c', 'Confluent Kafka 101: first half', 'kafka101']],
    [['c', 'Confluent Kafka 101: finish (with the hands-on exercises)', 'kafka101']],
    [['c', 'Amigoscode: Kafka with Spring Boot', 'kafkaspring']],
    [['w', 'Publish a TransferCompleted event to Kafka after each transfer']],
    [['w', 'Small notification service that consumes the event'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 15 · 28 Mar – 1 Apr: Redis and Kubernetes
  [
    [['c', 'Nana Redis Crash Course', 'redis']],
    [['w', 'Redis: cache wallet lookups and rate-limit login']],
    [['c', 'Nana Kubernetes Crash Course: first half', 'k8s']],
    [['c', 'Nana Kubernetes Crash Course: finish', 'k8s']],
    [['w', 'Run the wallet on a local Kubernetes cluster (minikube or kind)'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 16 · 4–8 Apr: AWS and Spring AI
  [
    [['c', 'AWS course: cloud concepts, IAM, EC2 and ECS sections', 'aws']],
    [['c', 'AWS course: S3, RDS and networking basics', 'aws']],
    [['c', 'Dan Vega Spring AI workshop: first half', 'springai']],
    [['c', 'Dan Vega Spring AI workshop: finish', 'springai']],
    [['c', 'Claude Academy: Claude Platform 101', 'platform101'], ['a', 'Plan the AI feature: spending categories or a docs assistant; write the design note'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 17 · 11–15 Apr: build the AI project
  [
    [['a', 'Spring AI setup: call the model from the wallet project'], ['c', 'Building with the Claude API: lessons 1–17', 'claudeapi']],
    [['a', 'Build the main AI feature end to end'], ['c', 'Building with the Claude API: lessons 18–34', 'claudeapi']],
    [['a', 'Tests and error handling for the AI feature; add it to the README'], ['c', 'Building with the Claude API: lessons 35–50', 'claudeapi']],
    [['c', 'Building with the Claude API: lessons 51–67 and the last quizzes', 'claudeapi']],
    [['c', 'Introduction to evals: write a small eval for your AI feature', 'evals'], ['c', 'System Design course: next section', 'sysdesign'], ['g', 'Mark the "Kafka, Redis and Spring AI added" milestone']],
  ],
  // Week 18 · 18–22 Apr: system design
  [
    [['c', 'System Design course: load balancing and caching', 'sysdesign']],
    [['c', 'System Design course: databases, sharding and replication', 'sysdesign']],
    [['c', 'System Design course: finish', 'sysdesign'], ['c', 'Read "Building effective agents" and "Writing effective tools for agents"', 'articles']],
    [['c', 'Okhravi Design Patterns: Strategy, Observer, Decorator', 'patterns']],
    [['c', 'Okhravi Design Patterns: Factory, Abstract Factory, Singleton', 'patterns'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 19 · 25–29 Apr: patterns and senior thinking
  [
    [['c', 'Okhravi Design Patterns: Command, Adapter, Facade, Proxy', 'patterns']],
    [['c', 'Okhravi Design Patterns: finish; review each on Refactoring.Guru', 'refguru']],
    [['c', 'Design Software Systems Like a Senior Engineer: first half', 'senior']],
    [['c', 'Design Software Systems Like a Senior Engineer: finish', 'senior']],
    [['w', 'Refactor one part of the wallet using a pattern you learned; write why'], ['c', 'Read "Effective context engineering for AI agents" and "Contextual retrieval"', 'articles'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 20 · 2–6 May: interview prep
  [
    [['c', 'Hussein Nasser: How to Become a Good Backend Engineer', 'goodbackend'], ['g', 'Interview prep: answer the 10 core Java questions in the notes out loud', null, N.javaQuestions]],
    [['g', 'Interview prep: answer the 10 Spring Boot and JPA questions in the notes', null, N.springQuestions], ['c', 'Claude Academy: Introduction to Model Context Protocol', 'mcp']],
    [['g', 'Interview prep: answer the 8 SQL and index questions in the notes', null, N.sqlQuestions], ['c', 'Claude Academy: MCP Advanced topics', 'mcpadv']],
    [['g', 'Write 5 stories: Atos internship, Wallet API, a hard bug, a decision, what you did since graduating']],
    [['g', 'Mock interview 1: follow the format in the notes', null, N.mock], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 21 · 9–13 May
  [
    [['g', 'System design practice: design a URL shortener out loud']],
    [['g', 'System design practice: design a payment or wallet system']],
    [['g', 'Mock interview 2: same format, different questions', null, N.mock]],
    [['w', 'Polish: fix open issues, update the README and the live demo']],
    [['g', 'Follow up on every application older than 7 days'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 22 · 16–20 May (Eid al-Adha falls around this week; move tasks if needed)
  [
    [['g', 'Light day: review your notes from the system design course']],
    [['g', 'Light day: answer questions 1–3 from the core Java list out loud', null, N.javaQuestions]],
    [['g', 'Interview prep: explain the Wallet API in 2 minutes and in 10 minutes']],
    [['g', 'Mock interview 3: include one system design question', null, N.mock]],
    [['g', 'Update your CV and LinkedIn with everything new'], ['g', 'Weekly review', null, N.review]],
  ],
  // Week 23 · 23–27 May
  [
    [['g', 'Revisit the weakest topics from your mock interviews']],
    [['g', 'One more system design practice: design a notification service']],
    [['g', 'Message 5 more people for referrals']],
    [['g', 'Follow up on all open applications']],
    [['g', 'Final review: what worked, what to keep doing until you are hired', null, N.review]],
  ],
];

// Tasks that repeat on study days until you turn them off.
const REPEATING = [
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

  const task = (tag, title, date, courseKey, extra) => {
    const course = courseKey && COURSES[courseKey];
    const parts = [course ? `${course.title} (${course.role})\n${course.link}` : '', extra || ''].filter(Boolean);
    return {
      ...base, id: id(), title, kind: 'Task', date, time: '', repeat: 'Does not repeat', days: [],
      goalId: tag === 'c' || tag === 'g' ? goal.id : '',
      projectId: tag === 'w' ? wallet.id : tag === 'a' ? ai.id : '',
      notes: parts.join('\n\n'),
      done: false, doneDate: '', doneDates: [],
    };
  };

  const tasks = [];
  WEEKS.forEach((week, w) => {
    week.forEach((dayTasks, d) => {
      const date = addDaysISO(START, w * 7 + 1 + d);
      for (const [tag, title, courseKey, extra] of dayTasks) tasks.push(task(tag, title, date, courseKey, extra));
      const daily = dsaFor(w, d);
      if (daily) tasks.push(task('g', daily.title, date, null, daily.notes));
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
