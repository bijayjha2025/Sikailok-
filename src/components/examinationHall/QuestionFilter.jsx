import PixelSelect from '../PixelSelect.jsx'

const SELECT_LABEL = 'grid gap-1 text-sm font-bold'

function QuestionFilters({ filters, languages, difficulties, totalCount, practiceMode = false, showLanguage = true }) {
 return (
  <div className="grid gap-3">
   <label className={SELECT_LABEL} htmlFor="question-search">Search
    <input id="question-search" className="pixel-field" type="search" value={filters.search} onChange={(event) => filters.setSearch(event.target.value)} placeholder="Search a topic or question" />
   </label>

   <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
    {!practiceMode && (
     <>
      {showLanguage && (
      <div className={SELECT_LABEL}>
       <label htmlFor="language-filter">Language</label>
       <PixelSelect
        id="language-filter"
        label="Language"
        value={filters.language}
        onChange={filters.setLanguage}
        options={[
         { value: 'all', label: 'All languages' },
         ...languages.map((language) => ({ value: language.id, label: language.label })),
        ]}
       />
      </div>
      )}
      
     <div className={SELECT_LABEL}>
      <label htmlFor="topic-filter">Lesson topic</label>
      <PixelSelect
       id="topic-filter"
       label="Lesson topic"
       value={filters.topic}
       onChange={filters.setTopic}
       options={[
        { value: 'all', label: 'All topics' },
        ...filters.topicOptions.map((topic) => ({ value: topic, label: topic })),
       ]}
      />
     </div>
     </>
    )}
    
    <div className={SELECT_LABEL}>
     <label htmlFor="difficulty-filter">Difficulty</label>
     <PixelSelect
      id="difficulty-filter"
      label="Difficulty"
      value={filters.difficulty}
      onChange={filters.setDifficulty}
      options={[
       { value: 'all', label: 'All levels' },
       ...difficulties.map((level) => ({ value: level, label: level })),
      ]}
     />
    </div>
    
    <div className={SELECT_LABEL}>
     <label htmlFor="status-filter">Progress</label>
     <PixelSelect
      id="status-filter"
      label="Progress"
      value={filters.status}
      onChange={filters.setStatus}
      options={[
       { value: 'all', label: 'All questions' },
       { value: 'unsolved', label: 'Not solved yet' },
       { value: 'solved', label: 'Solved' },
      ]}
     />
    </div>
    </div>

    <div className="flex flex-wrap items-center justify-between gap-2">
     <p className="m-0 text-sm font-semibold text-slate-600" aria-live="polite">Showing {filters.filteredQuestions.length} of {totalCount} questions</p>
     {filters.hasActiveFilters && (
     <button className="game-button" type="button" onClick={filters.resetFilters}>Clear filters</button>
      )}
    </div>
   </div>
  )
}
export default QuestionFilters