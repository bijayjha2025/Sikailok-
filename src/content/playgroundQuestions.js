export const playgroundPacks = [
  {
    id: 'python',
    title: 'Python',
    icon: '🐍',
    concepts: [
      { term: 'Variable', definition: 'A named place to store a value.', falseClaim: 'A command that always repeats code.' },
      { term: 'Loop', definition: 'A structure that repeats instructions.', falseClaim: 'A container that stores one named value.' },
      { term: 'Function', definition: 'A reusable block of instructions.', falseClaim: 'A data type that can only store whole numbers.' },
    ],
    bug: {
      prompt: 'Tap the line that prevents this Python condition from working.',
      lines: ['score = 10', 'if score = 10:', '    print("Perfect score!")'],
      index: 1,
      explanation: 'A comparison in an if condition uses ==. A single = assigns a value.',
      hint: 'Look at the operator in the if condition.',
    },
    predict: (n) => ({
      prompt: 'What does this Python program print?',
      code: `value = ${n}\nprint(value * 2)`,
      answer: String(n * 2),
      explanation: `The program doubles ${n}, so it prints ${n * 2}.`,
    }),
    sequence: {
      prompt: 'Put these steps in order to safely run a Python file.',
      steps: ['Write the Python instructions', 'Save the file with a .py extension', 'Run the file with Python', 'Read the program output'],
      explanation: 'Write and save the source before running it and checking its output.',
    },
    flow: {
      prompt: 'Complete the simple score-check flow.',
      steps: ['Start', 'Read the score', 'Is the score at least 10?', 'Show the matching message', 'End'],
      options: ['Compare the score with 10', 'Repeat the score forever', 'Delete the score'],
      answer: 'Compare the score with 10',
      explanation: 'A decision step checks whether the score meets the threshold.',
    },
  },
  {
    id: 'web',
    title: 'Web',
    icon: '🌐',
    concepts: [
      { term: 'HTML', definition: 'Markup that gives web page content its structure.', falseClaim: 'A database language that stores web pages.' },
      { term: 'CSS', definition: 'Rules that control how web content looks.', falseClaim: 'A markup tag that creates a database table.' },
      { term: 'Semantic element', definition: 'An HTML element whose name describes its meaning.', falseClaim: 'A browser setting that encrypts a network connection.' },
    ],
    bug: {
      prompt: 'Tap the line with the accessibility problem.',
      lines: ['<main>', '  <img src="campus.png">', '  <p>Our campus</p>', '</main>'],
      index: 1,
      explanation: 'An informative image should have alternative text in an alt attribute.',
      hint: 'Check whether the image has a text alternative.',
    },
    predict: () => ({
      prompt: 'What text is visible inside this HTML paragraph?',
      code: `<p>Welcome to the web!</p>`,
      answer: 'Welcome to the web!',
      explanation: 'The browser displays the paragraph content, not the surrounding tags.',
    }),
    sequence: {
      prompt: 'Put these steps in order when a browser loads a web page.',
      steps: ['Browser requests a page', 'Web server returns page files', 'Browser reads the HTML and styles', 'Browser displays the page'],
      explanation: 'A browser requests resources, receives them, interprets them, and renders the page.',
    },
    flow: {
      prompt: 'Complete the browser page-loading flow.',
      steps: ['Start', 'Request the page', 'Did the server return the page?', 'Display the page or an error', 'End'],
      options: ['Check the server response', 'Change the screen brightness', 'Erase the web address'],
      answer: 'Check the server response',
      explanation: 'The browser needs to inspect the response to decide what to display.',
    },
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: '🗄️',
    concepts: [
      { term: 'Table', definition: 'A database structure organized into rows and columns.', falseClaim: 'A command that encrypts a network connection.' },
      { term: 'Primary key', definition: 'A column or set of columns that uniquely identifies a row.', falseClaim: 'A duplicate value shared by every row.' },
      { term: 'SELECT', definition: 'An SQL command used to retrieve data.', falseClaim: 'An HTML element used to format a heading.' },
    ],
    bug: {
      prompt: 'Tap the line containing the SQL comparison typo.',
      lines: ['SELECT name', 'FROM students', 'WHERE id == 3;'],
      index: 2,
      explanation: 'SQL equality comparisons use a single = rather than ==.',
      hint: 'SQL equality syntax differs slightly from some programming languages.',
    },
    predict: (n) => ({
      prompt: 'The table has Mira with score N and Ivo with score N + 3. What name does this query return?',
      code: `SELECT name FROM learners WHERE score = ${n};`,
      answer: 'Mira',
      explanation: `Mira's score is ${n}, so this query returns Mira.`,
    }),
    sequence: {
      prompt: 'Put these steps in order to retrieve selected database records.',
      steps: ['Choose the table and fields', 'Write a SELECT query', 'Run the query', 'Review the returned rows'],
      explanation: 'Define the data to retrieve, execute the query, then inspect its result.',
    },
    flow: {
      prompt: 'Complete the database lookup flow.',
      steps: ['Start', 'Receive a lookup request', 'Does a matching record exist?', 'Return the record or no-match result', 'End'],
      options: ['Search the table for matching data', 'Restart the computer', 'Rename every database column'],
      answer: 'Search the table for matching data',
      explanation: 'The decision depends on searching the table for a matching record.',
    },
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: '📡',
    concepts: [
      { term: 'Router', definition: 'A device that forwards traffic between networks.', falseClaim: 'A file format used to style web pages.' },
      { term: 'DNS', definition: 'A system that helps translate domain names to IP addresses.', falseClaim: 'A database command that deletes a table.' },
      { term: 'IP address', definition: 'A network address used to identify a device or interface.', falseClaim: 'A password rule that requires two factors.' },
    ],
    bug: {
      prompt: 'Tap the line with the invalid network port number.',
      lines: ['host = "school.example"', 'port = 70000', 'connect(host, port)'],
      index: 1,
      explanation: 'TCP and UDP port numbers range from 0 through 65535.',
      hint: 'Network port numbers have a maximum value.',
    },
    predict: () => ({
      prompt: 'What path does this routing lookup return?',
      code: `routes = {"home": "/", "help": "/help"}\nprint(routes["help"])`,
      answer: '/help',
      explanation: 'The key "help" maps to the path "/help".',
    }),
    sequence: {
      prompt: 'Put these steps in order when opening a site by domain name.',
      steps: ['Enter a domain name', 'Resolve the domain to an IP address', 'Connect to the destination server', 'Receive the site response'],
      explanation: 'A client resolves the name before connecting to the server and requesting content.',
    },
    flow: {
      prompt: 'Complete the basic network connection flow.',
      steps: ['Start', 'Request a connection', 'Can the destination be reached?', 'Continue or report a connection error', 'End'],
      options: ['Check the network route and destination', 'Format the keyboard', 'Change the page font'],
      answer: 'Check the network route and destination',
      explanation: 'Reachability depends on the network path and destination being available.',
    },
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: '🛡️',
    concepts: [
      { term: 'Least privilege', definition: 'Giving an account only the access it needs.', falseClaim: 'Giving every account administrator access.' },
      { term: 'Multi-factor authentication', definition: 'Using more than one kind of proof to verify an identity.', falseClaim: 'Reusing one password on multiple sites.' },
      { term: 'Hash', definition: 'A one-way transformation often used to verify data or passwords.', falseClaim: 'A reversible method for hiding every message.' },
    ],
    bug: {
      prompt: 'Tap the line that creates an avoidable security risk.',
      lines: ['def sign_in(username):', '    password = "secret123"', '    return authenticate(username, password)'],
      index: 1,
      explanation: 'Hard-coding a password in source code can expose it to anyone who can read the code.',
      hint: 'Look for sensitive information written directly into the program.',
    },
    predict: () => ({
      prompt: 'What does this Python expression print?',
      code: `message = "SAFE"\nprint(message.lower())`,
      answer: 'safe',
      explanation: 'The lower() string method converts each letter to lowercase.',
    }),
    sequence: {
      prompt: 'Put these steps in order to respond to a suspicious message.',
      steps: ['Pause before clicking links', 'Check the sender and request carefully', 'Report or delete the suspicious message', 'Use a trusted channel if verification is needed'],
      explanation: 'Avoid interacting first, inspect and report the message, and verify through a trusted channel.',
    },
    flow: {
      prompt: 'Complete the access-check flow.',
      steps: ['Start', 'Receive a sign-in request', 'Is the identity verified?', 'Grant allowed access or deny the request', 'End'],
      options: ['Verify the sign-in proof', 'Publish the password', 'Disable all account checks'],
      answer: 'Verify the sign-in proof',
      explanation: 'Access should only be granted after the identity proof has been checked.',
    },
  },
  {
    id: 'general',
    title: 'General Computing',
    icon: '💻',
    concepts: [
      { term: 'CPU', definition: 'A processor that executes program instructions.', falseClaim: 'Temporary memory that loses contents when power is off.' },
      { term: 'RAM', definition: 'Fast, temporary memory used by running programs.', falseClaim: 'A permanent folder used to organize files.' },
      { term: 'Operating system', definition: 'Software that manages hardware and provides common services to programs.', falseClaim: 'A physical cable that connects two computers.' },
    ],
    bug: {
      prompt: 'Tap the line that causes an index error.',
      lines: ['items = ["a", "b", "c"]', 'print(items[3])'],
      index: 1,
      explanation: 'A three-item list has indexes 0, 1, and 2, so index 3 is out of range.',
      hint: 'List indexes start at zero.',
    },
    predict: () => ({
      prompt: 'What does this Python program print?',
      code: 'numbers = [2, 3, 4]\nprint(sum(numbers))',
      answer: '9',
      explanation: 'The sum of 2, 3, and 4 is 9.',
    }),
    sequence: {
      prompt: 'Put these steps in order to save a new document.',
      steps: ['Open a document editor', 'Create or edit the document', 'Choose Save and a file location', 'Give the file a name'],
      explanation: 'Create the document, choose where to save it, and give it a recognizable name.',
    },
    flow: {
      prompt: 'Complete the safe-file-opening flow.',
      steps: ['Start', 'Choose a file', 'Is the file from a trusted source?', 'Open it or avoid opening it', 'End'],
      options: ['Check where the file came from', 'Delete the operating system', 'Share the file password publicly'],
      answer: 'Check where the file came from',
      explanation: 'Checking the source helps decide whether it is safe to open.',
    },
  },
]

export const playgroundDifficulties = ['Easy', 'Medium', 'Hard']

export const playgroundQuestionTypes = [ 'mcq', 'truefalse', 'spotbug', 'predict', 'sequence', 'match','flowchart',
]

export const playgroundQuestions = playgroundPacks.flatMap((pack) => (
  playgroundDifficulties.flatMap((difficulty, difficultyIndex) => {
    const concept = pack.concepts[difficultyIndex]
    const distractors = pack.concepts.filter((item) => item.term !== concept.term)
    const matchConcepts = pack.concepts.map((item, index) => ({
      id: `term-${index + 1}`,
      term: item.term,
      definition: item.definition,
    }))
    const prediction = pack.predict(difficultyIndex + 2)

    return [
      {
        id: `${pack.id}-${difficulty}-mcq`,
        topic: pack.title,
        difficulty,
        type: 'mcq',
        prompt: `What best describes ${concept.term}?`,
        options: [
          { id: 'correct', label: concept.definition },
          ...distractors.map((item, index) => ({ id: `other-${index + 1}`, label: item.definition })),
        ],
        answerId: 'correct',
        explanation: `${concept.term}: ${concept.definition}`,
        hint: `Think about the main purpose of ${concept.term}.`,
      },
      {
        id: `${pack.id}-${difficulty}-truefalse`,
        topic: pack.title,
        difficulty,
        type: 'truefalse',
        prompt: difficultyIndex === 1
          ? `${concept.term}: ${concept.definition}`
          : `${concept.term}: ${concept.falseClaim}`,
        answer: difficultyIndex === 1,
        explanation: `${concept.term}: ${concept.definition}`,
        hint: `Recall the role of ${concept.term}.`,
      },
      {
        id: `${pack.id}-${difficulty}-spotbug`,
        topic: pack.title,
        difficulty,
        type: 'spotbug',
        prompt: pack.bug.prompt,
        codeLines: pack.bug.lines.map((text, index) => ({ id: `line-${index + 1}`, text })),
        buggyLineId: `line-${pack.bug.index + 1}`,
        explanation: pack.bug.explanation,
        hint: pack.bug.hint,
      },
      {
        id: `${pack.id}-${difficulty}-predict`,
        topic: pack.title,
        difficulty,
        type: 'predict',
        prompt: prediction.prompt,
        code: prediction.code,
        answer: prediction.answer,
        explanation: prediction.explanation,
        hint: 'Trace the program one line at a time.',
      },
      {
        id: `${pack.id}-${difficulty}-sequence`,
        topic: pack.title,
        difficulty,
        type: 'sequence',
        prompt: pack.sequence.prompt,
        steps: pack.sequence.steps.map((label, index) => ({ id: `step-${index + 1}`, label })),
        correctOrder: pack.sequence.steps.map((_, index) => `step-${index + 1}`),
        explanation: pack.sequence.explanation,
        hint: 'Start with the first action and follow what depends on it.',
      },
      {
        id: `${pack.id}-${difficulty}-match`,
        topic: pack.title,
        difficulty,
        type: 'match',
        prompt: 'Match each term with its definition.',
        leftItems: matchConcepts.map(({ id, term }) => ({ id, label: term })),
        rightItems: matchConcepts.map(({ id, definition }) => ({ id: `definition-${id}`, label: definition })),
        pairs: matchConcepts.map(({ id }) => ({ leftId: id, rightId: `definition-${id}` })),
        explanation: 'Each term is paired with its matching definition.',
        hint: 'Match each term by its specific role.',
      },
      {
        id: `${pack.id}-${difficulty}-flowchart`,
        topic: pack.title,
        difficulty,
        type: 'flowchart',
        prompt: pack.flow.prompt,
        flowSteps: pack.flow.steps.map((label, index) => ({
          id: `flow-${index + 1}`,
          label,
          blank: index === 2,
        })),
        options: pack.flow.options.map((label, index) => ({ id: `flow-option-${index + 1}`, label })),
        answers: { 'flow-3': 'flow-option-1' },
        explanation: pack.flow.explanation,
        hint: 'A flowchart decision needs a check that determines the next step.',
      },
    ]
  })
))
