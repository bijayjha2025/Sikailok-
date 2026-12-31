const lessonMap = {
  python: [
    { slugs: ['01-introduction'], topics: ['Introduction to Python'] },
    { slugs: ['02-firstpythonprogram'], topics: ['First Python Program'] },
    { slugs: ['03-variable'], topics: ['Variables', 'Variables and Output'] },
    { slugs: ['04-inputandoutput'], topics: ['Input and Output'] },
    { slugs: ['05-datatype'], topics: ['Data Types'] },
    { slugs: ['06-operatorsandtypes'], topics: ['Operators and Types'] },
    { slugs: ['07-conditionalstatements'], topics: ['Conditional Statements', 'Conditionals'] },
    { slugs: ['08-loops'], topics: ['Loops'] },
    { slugs: ['09-lists'], topics: ['Lists'] },
    { slugs: ['10-dictionary'], topics: ['Dictionary', 'Dictionaries'] },
    { slugs: ['11-stringfunction'], topics: ['String Functions', 'Strings'] },
    { slugs: ['12-functions'], topics: ['Functions'] },
    { slugs: ['13-library'], topics: ['Libraries', 'Library'] },
    { slugs: ['14-errorhandling'], topics: ['Error Handling', 'Errors'] },
    { slugs: ['15-pandas'], topics: ['Pandas', 'Pandas DataFrame'] },
    { slugs: ['16-datavisualization'], topics: ['Data Visualization', 'Matplotlib'] },
  ],
  html: [
    { slugs: ['01-introduction'], topics: ['Introduction to HTML', 'Page Structure'] },
    { slugs: ['02-formattingtext', '04-linksandanchor'], topics: ['Formatting Text in HTML', 'Text and Links'] },
    { slugs: ['03-lists', '06-tables'], topics: ['Lists and Tables'] },
    { slugs: ['08-form'], topics: ['Forms'] },
  ],
  css: [
    { slugs: ['05-properties'], topics: ['Colours and Fonts'] },
    { slugs: ['07-box'], topics: ['Box Model'] },
    { slugs: ['flexbox'], topics: ['Flexbox'] },
    { slugs: ['hover-and-transitions'], topics: ['Hover and Transitions'] },
    { slugs: ['responsive-design'], topics: ['Responsive Design'] },
  ],
  sql: [
    { slugs: ['08-dml'], topics: ['SELECT Basics', 'Changing Data'] },
    { slugs: ['filtering-and-sorting'], topics: ['Filtering and Sorting'] },
    { slugs: ['aggregates-and-grouping'], topics: ['Aggregates and Grouping'] },
    { slugs: ['joins'], topics: ['Joins'] },
  ],
}

export function attachPracticeLesson(question) {
  const lessonEntries = lessonMap[question.language] ?? []
  const match = lessonEntries.find((entry) => entry.topics.includes(question.topic))
  if (!match) return question
  return {
    ...question,
    lessonSlug: match.slugs[0],
    lessonAliases: match.slugs,
  }
}
