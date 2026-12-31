// Fictional examples only. The portfolio never calls the team's workspace API.
const sampleTasks = [
  ["Maya", "Validate alert payloads", "Reject an alert with a missing timestamp.", "Passed"],
  ["Kabir", "Group duplicate alerts", "Replay the same event and check the incident count.", "Passed"],
  ["Tara", "Check the incident timeline", "Verify the latest alert appears first.", "In review"],
  ["Dev", "Test the alert feed", "Reconnect after a brief network outage.", "Pending"],
];

export function renderNidanaPreview() {
  return `
    <section id="sample" class="reading-container nw-sample" aria-labelledby="sample-title">
      <div class="nw-heading">
        <h2 id="sample-title">Sample workspace</h2>
        <span>Fictional data</span>
      </div>
      <p>Switch roles to see which assignments each person can review.</p>
      <fieldset class="nw-demo">
        <legend>View as</legend>
        <input type="radio" id="nw-member" name="view" checked>
        <label for="nw-member">Member · Maya</label>
        <input type="radio" id="nw-admin" name="view">
        <label for="nw-admin">Admin · Dev</label>
        <section class="nw-phase" aria-label="Example phase">
          <div class="nw-heading">
            <h3>Alert ingestion</h3>
            <span>2 of 4 tests passed</span>
          </div>
          <div class="nw-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <ul>
            ${sampleTasks.map(([name, title, check, status]) => `
              <li>
                <div><strong>${title}</strong><span>${name} · ${check}</span></div>
                <b class="${status === "Passed" ? "nw-ok" : ""}">${status}</b>
              </li>`).join("")}
          </ul>
          <p class="nw-personal">Maya can see her own assignment and the team’s overall progress.</p>
          <p class="nw-all">Dev can review all four assignments and their test results.</p>
        </section>
      </fieldset>
    </section>`;
}
