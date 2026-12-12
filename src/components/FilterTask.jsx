import { useDispatch, useSelector } from "react-redux";
import { filterChangeAction } from "../redux/actions/filterTaskstAction";

function FilterTask() {
  const dispatch = useDispatch()
  const activeFilter = useSelector(store=> store.filter.value)

const handleFilterChange = (filterName) => {
    dispatch(filterChangeAction(filterName));
  };

  return (
    <div className="filters">
      <button
        type="button"
        className={activeFilter === "all" ? "active" : ""}
        onClick={() => handleFilterChange("all")}
      >
        All
      </button>
      <button
        type="button"
        className={activeFilter === "active" ? "active" : ""}
        onClick={() => handleFilterChange("active")}
      >
        Active
      </button>
      <button
        type="button"
        className={activeFilter === "done" ? "active" : ""}
        onClick={() => handleFilterChange("done")}
      >
        Done
      </button>
    </div>
  );
}

export default FilterTask