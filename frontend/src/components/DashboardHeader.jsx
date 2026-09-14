function DashboardHeader({
  handleExportPDF,
  handleExportExcel,
}) {
  return (
    <div className="dashboard-header mb-4">
      <div>
        <h2>👋 Welcome Back</h2>
        <p>
          Track your income, expenses and
          savings all in one place.
        </p>
      </div>

      <div className="header-buttons">
        <button
          className="btn export-pdf"
          onClick={handleExportPDF}
        >
          📄 Export PDF
        </button>

        <button
          className="btn export-excel"
          onClick={handleExportExcel}
        >
          📊 Export Excel
        </button>
      </div>
    </div>
  );
}

export default DashboardHeader;