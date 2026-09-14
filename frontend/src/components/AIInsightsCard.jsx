function AIInsightsCard({ insights }) {
  return (
    <div className="card shadow mt-5 border-0 rounded-4">
      <div className="card-body p-4">

        <h3 className="mb-4">
          🤖 AI Spending Insights
        </h3>

        {insights.length === 0 ? (
          <div className="alert alert-warning">
            No insights available.
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">

            {insights.map((item, index) => (
              <div
                key={index}
                className="ai-insight-item"
              >
                💡 {item}
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default AIInsightsCard;