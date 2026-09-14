function ExpenseFilters({
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  dateFilter,
  setDateFilter,
}) {
  return (
    <div className="card shadow border-0 rounded-4 mt-4 mb-4">
      <div className="card-body">

        <h4 className="mb-4">
          🔍 Filter Expenses
        </h4>

        <div className="row g-3">

          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search by title..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value)
              }
            >
              <option value="">All Categories</option>
              <option value="Food">Food</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Others">Others</option>
            </select>
          </div>

          <div className="col-md-4">
            <input
              type="date"
              className="form-control"
              value={dateFilter}
              onChange={(e) =>
                setDateFilter(e.target.value)
              }
            />
          </div>

        </div>

      </div>
    </div>
  );
}

export default ExpenseFilters;