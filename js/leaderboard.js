// ===== LEADERBOARD.JS =====
const Leaderboard = (() => {
  const tbody = document.getElementById('leaderboardBody');
  const emptyState = document.getElementById('leaderboardEmpty');

  function render() {
    if (!tbody) return;
    const data = Storage.getLeaderboard();
    tbody.innerHTML = '';

    if (data.length === 0) {
      if (emptyState) emptyState.style.display = 'block';
      tbody.parentElement.style.display = 'none';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    tbody.parentElement.style.display = 'table';

    data.forEach((entry, index) => {
      const tr = document.createElement('tr');
      if (index < 3) tr.className = `rank-${index + 1}`;
      
      const date = new Date(entry.id).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
      
      tr.innerHTML = `
        <td><span class="rank-badge">${index + 1}</span></td>
        <td style="font-family: var(--font-mono); font-weight: 700;">${entry.wpm}</td>
        <td>${entry.accuracy}%</td>
        <td><span class="badge badge-${entry.difficulty}">${entry.difficulty}</span></td>
        <td>${entry.timer}s</td>
        <td style="color: var(--text-muted); font-size: 0.8rem;">${date}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function clear() {
    Storage.clearLeaderboard();
    render();
  }

  return { render, clear };
})();
