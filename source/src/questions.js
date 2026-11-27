// 10 multiple-choice questions about web development and computer science.
// Each question has a category, the question text, 4 options,
// the index of the correct option, and a short explanation shown in the review.
export const TIME_PER_QUESTION = 15

export const questions = [
  {
    category: 'HTML',
    question: 'What does HTML stand for?',
    options: [
      'HyperText Markup Language',
      'HighText Machine Language',
      'Hyperlink Text Mode Language',
      'Home Tool Markup Language',
    ],
    answer: 0,
    explanation:
      'HTML stands for HyperText Markup Language — it structures the content of a web page.',
  },
  {
    category: 'CSS',
    question: 'Which CSS property is used to change the text colour of an element?',
    options: ['font-color', 'text-color', 'color', 'font-style'],
    answer: 2,
    explanation:
      'The color property sets the text colour, e.g. color: red; or color: #4f46e5;',
  },
  {
    category: 'JavaScript',
    question: 'Which keyword declares a variable whose value cannot be reassigned?',
    options: ['var', 'let', 'const', 'static'],
    answer: 2,
    explanation:
      'const creates a constant — you cannot reassign it later. Use let when the value will change.',
  },
  {
    category: 'React',
    question: 'In React, what do we use to store data that changes over time inside a component?',
    options: ['Props', 'State (useState)', 'CSS classes', 'HTML attributes'],
    answer: 1,
    explanation:
      'State (useState) holds data that can change — when state updates, React re-renders the component.',
  },
  {
    category: 'SQL',
    question: 'Which SQL statement is used to read data from a table?',
    options: ['GET', 'SELECT', 'FETCH', 'READ'],
    answer: 1,
    explanation:
      'SELECT reads rows from a table, e.g. SELECT * FROM students WHERE city = "Gujrat";',
  },
  {
    category: 'Python',
    question: 'Which symbol starts a comment in Python?',
    options: ['//', '#', '<!--', '--'],
    answer: 1,
    explanation:
      'In Python a comment starts with # — everything after it on the line is ignored.',
  },
  {
    category: 'Databases',
    question: 'Which key uniquely identifies each row in a database table?',
    options: ['Foreign Key', 'Candidate Key', 'Primary Key', 'Composite Key'],
    answer: 2,
    explanation:
      'A Primary Key is unique for every row and never empty — e.g. a student_id column.',
  },
  {
    category: 'Computer Science',
    question: 'How many bits are there in one byte?',
    options: ['4 bits', '8 bits', '16 bits', '32 bits'],
    answer: 1,
    explanation: 'One byte = 8 bits. A bit is a single 0 or 1.',
  },
  {
    category: 'JavaScript',
    question: 'What does the === operator check in JavaScript?',
    options: [
      'Only the value',
      'Only the type',
      'Both value and type',
      'Nothing — it assigns a value',
    ],
    answer: 2,
    explanation:
      '=== is strict equality: it is true only when value AND type match (5 === "5" is false).',
  },
  {
    category: 'Web',
    question: 'Which HTTP status code means "Page Not Found"?',
    options: ['200', '301', '404', '500'],
    answer: 2,
    explanation:
      '404 means the page was not found on the server. 200 means OK, 500 means a server error.',
  },
]
