const insertInput = document.getElementById("insertInput");
const searchInput = document.getElementById("searchInput");
const resultsEl = document.getElementById("results");
const insertBtn = document.getElementById("insertBtn");
const searchBtn = document.getElementById("searchBtn");

function show(obj) {
  resultsEl.textContent =
    typeof obj === "string" ? obj : JSON.stringify(obj, null, 2);
}

function parseJson(textareaEl) {
  const raw = textareaEl.value.trim();
  if (!raw) throw new Error("Textarea is empty.");
  return JSON.parse(raw);
}

async function postJson(url, bodyObj) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bodyObj),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed: ${res.status}`);
  return data;
}

insertBtn.addEventListener("click", async () => {
  try {
    const doc = parseJson(insertInput);
    const inserted = await postJson("/insert", doc);
    show({ message: "Inserted!", inserted });
  } catch (err) {
    show({ error: err.message });
  }
});

searchBtn.addEventListener("click", async () => {
  try {
    const query = parseJson(searchInput);
    const results = await postJson("/search", query);
    show({ message: `Found ${results.length} result(s)`, results });
  } catch (err) {
    show({ error: err.message });
  }
});