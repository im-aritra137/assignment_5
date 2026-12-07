document.addEventListener("DOMContentLoaded", () => {
  const API_URL = "https://phi-lab-server.vercel.app/api/v1/lab/issues";
  const DEMO_USER = "admin";
  const DEMO_PASS = "admin123";

  const loginSection = document.getElementById("login-section");
  const mainSection = document.getElementById("main-section");
  const loginForm = document.getElementById("login-form");
  const loginError = document.getElementById("login-error");
  const issuesContainer = document.getElementById("issues-container");
  const searchInput = document.getElementById("search-issues");
  const clearSearchButton = document.getElementById("clear-search");
  const issueModal = document.getElementById("issue-modal");
  const tabs = [...document.querySelectorAll(".tab-btn")];

  // Safety check
  if (!loginForm || !loginSection || !mainSection) {
    console.error("Required elements not found in DOM");
    return;
  }

  let allIssues = [];
  let activeTab = "all";
  let searchTerm = "";

  const text = (value, fallback = "") =>
    value === null || value === undefined || value === "" ? fallback : String(value);

  function escapeHTML(value) {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return String(value ?? "").replace(/[&<>"']/g, char => map[char]);
  }

  function getStatus(issue) {
    const status = text(issue.status ?? issue.state, "open").toLowerCase();
    return status.includes("closed") ? "closed" : "open";
  }

  function getTitle(issue) {
    return text(issue.title, "Untitled issue");
  }

  function getDescription(issue) {
    return text(issue.description ?? issue.body, "No description available.");
  }

  function getAuthor(issue) {
    return text(issue.author ?? issue.user?.login ?? issue.createdBy, "john_doe");
  }

  function getDate(issue) {
    const rawDate = issue.createdAt ?? issue.created_at ?? issue.createdOn;
    if (!rawDate) return "Date unavailable";
    const date = new Date(rawDate);
    return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleDateString();
  }

  function getPriority(issue) {
    const priority = text(issue.priority, "medium").toLowerCase();
    if (priority.includes("high")) return "high";
    if (priority.includes("low")) return "low";
    return "medium";
  }

  function getLabels(issue) {
    if (!Array.isArray(issue.labels)) return [];
    return issue.labels.map(label => {
      if (typeof label === "string") return label;
      return text(label?.name ?? label?.title, "");
    }).filter(Boolean);
  }

  function labelClass(label) {
    const normalized = label.toLowerCase();
    if (normalized.includes("bug")) return "label-bug";
    if (normalized.includes("help")) return "label-help";
    if (normalized.includes("enhancement")) return "label-enhancement";
    return "label-default";
  }

  function labelIcon(label) {
    const normalized = label.toLowerCase();
    if (normalized.includes("bug")) return "fa-bug";
    if (normalized.includes("help")) return "fa-life-ring";
    if (normalized.includes("enhancement")) return "fa-wand-magic-sparkles";
    if (normalized.includes("documentation")) return "fa-book";
    if (normalized.includes("good first")) return "fa-star";
    if (normalized.includes("feature")) return "fa-lightbulb";
    if (normalized.includes("urgent")) return "fa-exclamation";
    return "fa-tag";
  }

  function renderLabels(labels) {
    if (!labels.length) return "";
    return labels.map(label => `
      <span class="issue-label ${labelClass(label)}">
        <i class="fa-solid ${labelIcon(label)}" aria-hidden="true"></i>
        ${escapeHTML(label)}
      </span>
    `).join("");
  }

  function renderCard(issue) {
    const status = getStatus(issue);
    const priority = getPriority(issue);
    const labels = getLabels(issue);
    const card = document.createElement("article");
    card.className = `issue-card ${status === "closed" ? "is-closed" : ""}`;
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open issue: ${getTitle(issue)}`);

    card.innerHTML = `
      <div class="card-main">
        <div class="card-topline">
          <span class="status-icon" aria-label="${status}">
            <i class="fa-solid ${status === "closed" ? "fa-circle-check" : "fa-life-ring"}" aria-hidden="true"></i>
          </span>
          <span class="priority-badge priority-${priority}">${priority}</span>
        </div>
        <h3 class="issue-title">${escapeHTML(getTitle(issue))}</h3>
        <p class="issue-description">${escapeHTML(getDescription(issue))}</p>
        <div class="label-list">${renderLabels(labels)}</div>
      </div>
      <footer class="card-footer">
        <p>#${escapeHTML(text(issue.id, "1"))} by ${escapeHTML(getAuthor(issue))}</p>
        <p>${escapeHTML(getDate(issue))}</p>
      </footer>
    `;

    card.addEventListener("click", () => openIssueModal(issue));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openIssueModal(issue);
      }
    });
    return card;
  }

  function getVisibleIssues() {
    return allIssues.filter(issue => {
      const matchesTab = activeTab === "all" || getStatus(issue) === activeTab;
      const haystack = `${getTitle(issue)} ${getDescription(issue)} ${getLabels(issue).join(" ")} ${getAuthor(issue)}`.toLowerCase();
      return matchesTab && haystack.includes(searchTerm);
    });
  }

  function renderIssues() {
    const visibleIssues = getVisibleIssues();
    document.getElementById("issues-total").textContent = allIssues.length;
    document.getElementById("result-count").textContent =
      `${visibleIssues.length} of ${allIssues.length} issues`;

    issuesContainer.replaceChildren();

    if (!visibleIssues.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `
        <i class="fa-regular fa-folder-open fa-2x" aria-hidden="true"></i>
        <strong>No issues found</strong>
        <span>Try another search term or filter.</span>
      `;
      issuesContainer.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    visibleIssues.forEach(issue => fragment.appendChild(renderCard(issue)));
    issuesContainer.appendChild(fragment);
  }

  async function fetchIssues() {
    issuesContainer.innerHTML = `
      <div class="loading-state">
        <i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>
        <span>Loading issues...</span>
      </div>
    `;

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`Server returned ${response.status}`);

      const payload = await response.json();
      const records = Array.isArray(payload)
        ? payload
        : Array.isArray(payload.issues)
          ? payload.issues
          : Array.isArray(payload.data)
            ? payload.data
            : null;

      if (!records) {
        console.error("Unexpected issues API response:", payload);
        throw new Error("The API response did not contain an issues array.");
      }

      allIssues = records;
      renderIssues();
    } catch (error) {
      console.error("Could not load issues:", error);
      issuesContainer.innerHTML = `
        <div class="loading-state error-state">
          <i class="fa-solid fa-triangle-exclamation fa-2x" aria-hidden="true"></i>
          <strong>Unable to load issues</strong>
          <span>${escapeHTML(error.message)}</span>
          <button id="retry-button" class="retry-button" type="button">Try again</button>
        </div>
      `;
      document.getElementById("retry-button").addEventListener("click", fetchIssues);
      document.getElementById("issues-total").textContent = "0";
      document.getElementById("result-count").textContent = "";
    }
  }

  function openIssueModal(issue) {
    const status = getStatus(issue);
    const priority = getPriority(issue);
    const labels = getLabels(issue);
    const modalStatusClass = status === "closed" ? "modal-status is-closed" : "modal-status";
    const createdBy = getAuthor(issue);
    const openedAt = issue.createdAt ?? issue.created_at;

    document.getElementById("modal-title").textContent = getTitle(issue);
    document.getElementById("modal-meta").innerHTML = `
      <span class="${modalStatusClass}">${status === "closed" ? "Closed" : "Opened"}</span>
      <span>•</span>
      <span>Opened by ${escapeHTML(createdBy)}</span>
      <span>•</span>
      <span>${escapeHTML(openedAt ? new Date(openedAt).toLocaleDateString() : "Date unavailable")}</span>
    `;
    document.getElementById("modal-labels").innerHTML = renderLabels(labels);
    document.getElementById("modal-description").textContent = getDescription(issue);
    document.getElementById("modal-assignee").textContent =
      text(issue.assignee?.name ?? issue.assignee ?? issue.assignedTo, "Not assigned");

    const priorityElement = document.getElementById("modal-priority");
    priorityElement.textContent = priority.toUpperCase();
    priorityElement.className = `priority-badge priority-${priority}`;

    issueModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    document.getElementById("close-modal-button").focus();
  }

  function closeIssueModal() {
    issueModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  loginForm.addEventListener("submit", async event => {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    console.log("Login attempt:", { username, password, DEMO_USER, DEMO_PASS });

    if (username !== DEMO_USER || password !== DEMO_PASS) {
      loginError.textContent = "Invalid username or password.";
      console.error("Credentials mismatch");
      return;
    }

    console.log("Login successful, switching views");
    loginError.textContent = "";
    loginSection.classList.add("hidden");
    mainSection.classList.remove("hidden");
    await fetchIssues();
  });

  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    clearSearchButton.classList.toggle("hidden", !searchTerm);
    renderIssues();
  });

  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    searchTerm = "";
    clearSearchButton.classList.add("hidden");
    renderIssues();
    searchInput.focus();
  });

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      activeTab = tab.dataset.tab;
      tabs.forEach(button => {
        const selected = button === tab;
        button.classList.toggle("active-tab", selected);
        button.setAttribute("aria-selected", String(selected));
      });
      renderIssues();
    });
  });

  document.getElementById("close-modal-icon").addEventListener("click", closeIssueModal);
  document.getElementById("close-modal-button").addEventListener("click", closeIssueModal);
  issueModal.addEventListener("click", event => {
    if (event.target === issueModal) closeIssueModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !issueModal.classList.contains("hidden")) closeIssueModal();
  });

  document.getElementById("logout-btn").addEventListener("click", () => {
    closeIssueModal();
    mainSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
    loginForm.reset();
    searchInput.value = "";
    searchTerm = "";
    activeTab = "all";
    tabs.forEach(tab => {
      const selected = tab.dataset.tab === "all";
      tab.classList.toggle("active-tab", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
    loginError.textContent = "";
  });

  document.getElementById("new-issue-btn").addEventListener("click", () => {
    window.alert("The Figma design includes a New Issue button, but the API create-issue endpoint was not included in the supplied code. Connect that endpoint to enable saving new issues.");
  });
});
