// team.js — PART 5 · Home & team pages
// Loads the team from /api/team and shows one card per member, with the files they own.

async function loadTeam() {
  const team = await (await fetch('/api/team')).json();

  document.getElementById('team').innerHTML = team.map(member => `
    <article class="card member reveal">
      <div class="member-top">
        <span class="eyebrow">Part ${String(member.part).padStart(2, '0')}</span>
        ${member.studentId ? `<span class="badge t-num">ID ${member.studentId}</span>` : ''}
      </div>
      <h2 class="t-title">${member.name || '<span class="muted">Name coming soon</span>'}</h2>
      <div>
        <p class="member-part">${member.title}</p>
        <p class="t-body member-summary">${member.summary}</p>
      </div>
      <ul class="files">
        ${member.files.map(file =>
          `<li><a href="${GITHUB_REPO}/blob/main/${file}" target="_blank" rel="noopener">${file}</a></li>`).join('')}
      </ul>
    </article>`).join('');

  animateIn();
}

loadTeam();
