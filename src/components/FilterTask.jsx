function FilterTask({filter, setFilter}) {



  return (
    <div>
      <label htmlFor="all">
        all
        <input type="radio" name="filter" id="all" value="all" onChange={(e) => setFilter(e.target.value)} checked={filter === "all"}/>
      </label>
    <label htmlFor="active">active
      <input type="radio" name="filter" id="active" value="active" onChange={(e) => setFilter(e.target.value)} checked={filter === "active"}/>
    </label>
    <label htmlFor="done">
      done
      <input type="radio" name="filter" id="done" value="done" onChange={(e) => setFilter(e.target.value)} checked={filter === "done"}/>
    </label>
      
      
    </div>
  );
}

export default FilterTask