export default function DynamicDashboard() {
  const userName = "Danny";
  const today = new Date().toLocaleDateString();

  // Steps to upgrade an existing account to Premium
  const tasks = [
    { taskName: "Open Account → Billing/Plans", completed: true },
    { taskName: "Choose the Premium plan",      completed: false },
    { taskName: "Confirm payment details",      completed: false },
    { taskName: "Select monthly or yearly",     completed: false },
    { taskName: "Click Upgrade / Subscribe",    completed: false },
  ];

  // Show ONLY what's left
  const remaining = tasks.filter(t => !t.completed);
  const total = tasks.length;
  const done = total - remaining.length;

  return (
    <div>
      <div className="muted">{today}</div>
      <h1>Welcome, {userName} 👋</h1>

      {remaining.length === 0 ? (
        <p className="ok">🎉 You’re premium! Enjoy all the features.</p>
      ) : (
        <>
          <p className="warn">Finish these steps to upgrade to Premium:</p>
          <ul className="list">
            {remaining.map((t, i) => (
              <li key={i}>
                <span aria-hidden>❌</span> {t.taskName}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="counts muted">
        Completed: <strong>{done}</strong> · Left: <strong>{remaining.length}</strong> · Total: <strong>{total}</strong>
      </div>
    </div>
  );
}
