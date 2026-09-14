function ExpenseTable({
  expenses,
  search,
  categoryFilter,
  dateFilter,
  handleEdit,
  handleDelete,
}) {
  return (
    <div className="card shadow border-0 rounded-4 mt-4">
      <div className="card-body">

        <h3 className="mb-4">Recent Expenses</h3>

        <div className="table-responsive">

          <table className="table table-hover align-middle">

            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
                <th width="180">Actions</th>
              </tr>
            </thead>

            <tbody>
              {expenses
                .filter((expense) => {
                  const matchesSearch = expense.title
                    .toLowerCase()
                    .includes(search.toLowerCase());

                  const matchesCategory =
                    categoryFilter === "" ||
                    expense.category === categoryFilter;

                  const matchesDate =
                    dateFilter === "" ||
                    new Date(expense.createdAt)
                      .toISOString()
                      .slice(0, 10) === dateFilter;

                  return (
                    matchesSearch &&
                    matchesCategory &&
                    matchesDate
                  );
                })
                .map((expense) => (
                  <tr key={expense._id}>
                    <td>{expense.title}</td>
                    <td>{expense.category}</td>
                    <td>₹ {expense.amount}</td>
                    <td>
                      {new Date(
                        expense.createdAt
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() =>
                          handleEdit(expense)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleDelete(expense._id)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}

export default ExpenseTable;