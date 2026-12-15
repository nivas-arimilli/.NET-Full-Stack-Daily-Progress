// PeopleDesk User Management Dashboard — DummyJSON Fetch API practical.
const API_URL = "https://dummyjson.com/users";
const PAGE_SIZE = 10;

const userGrid = document.querySelector("#userGrid");
const loadingState = document.querySelector("#loadingState");
const errorState = document.querySelector("#errorState");
const emptyState = document.querySelector("#emptyState");
const errorText = document.querySelector("#errorText");
const searchInput = document.querySelector("#searchInput");
const genderFilter = document.querySelector("#genderFilter");
const ageFilter = document.querySelector("#ageFilter");
const departmentFilter = document.querySelector("#departmentFilter");
const sortSelect = document.querySelector("#sortSelect");
const previousButton = document.querySelector("#previousButton");
const nextButton = document.querySelector("#nextButton");
const pageNumber = document.querySelector("#pageNumber");
const pageInfo = document.querySelector("#pageInfo");
const resultCount = document.querySelector("#resultCount");
const modal = document.querySelector("#userModal");
const modalContent = document.querySelector("#modalContent");

let allUsers = [];
let currentPage = 1;

// Fetch all records in API-sized pages so search/filter/sort work across
// the complete dataset, while every request uses limit and skip parameters.
async function fetchAllUsers() {
  setLoading(true);
  hideError();
  userGrid.replaceChildren();

  try {
    const firstResponse = await fetch(`${API_URL}?limit=${PAGE_SIZE}&skip=0`);
    if (!firstResponse.ok) {
      throw new Error(`Request failed with HTTP ${firstResponse.status}`);
    }

    const firstData = await firstResponse.json();
    const total = firstData.total;
    let users = firstData.users;

    // Fetch the remaining API pages concurrently.
    const pageRequests = [];
    for (let skip = PAGE_SIZE; skip < total; skip += PAGE_SIZE) {
      pageRequests.push(fetch(`${API_URL}?limit=${PAGE_SIZE}&skip=${skip}`)
        .then((response) => {
          if (!response.ok) throw new Error(`Request failed with HTTP ${response.status}`);
          return response.json();
        }));
    }

    const remainingPages = await Promise.all(pageRequests);
    remainingPages.forEach((page) => users = users.concat(page.users));

    allUsers = users;
    currentPage = 1;
    populateDepartmentFilter();
    updateStatistics();
    renderUsers();
  } catch (error) {
    console.error("Unable to fetch users:", error);
    showError(error.message || "The API could not be reached. Please try again.");
  } finally {
    setLoading(false);
  }
}

function setLoading(isLoading) {
  loadingState.hidden = !isLoading;
  if (isLoading) {
    errorState.hidden = true;
    emptyState.hidden = true;
    document.querySelector("#pagination").hidden = true;
  }
}
function hideError() {
  errorState.hidden = true;
}
function showError(message) {
  errorText.textContent = message;
  errorState.hidden = false;
  emptyState.hidden = true;
  userGrid.replaceChildren();
  document.querySelector("#pagination").hidden = true;
}
function populateDepartmentFilter() {
  const departments = [...new Set(allUsers.map((user) => user.company?.department).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b));
  departmentFilter.replaceChildren(new Option("All departments", "all"));
  departments.forEach((department) => departmentFilter.add(new Option(department, department)));
}
function updateStatistics() {
  const male = allUsers.filter((user) => user.gender.toLowerCase() === "male").length;
  const female = allUsers.filter((user) => user.gender.toLowerCase() === "female").length;
  const departments = new Set(allUsers.map((user) => user.company?.department).filter(Boolean));

  document.querySelector("#totalCount").textContent = allUsers.length;
  document.querySelector("#maleCount").textContent = male;
  document.querySelector("#femaleCount").textContent = female;
  document.querySelector("#departmentCount").textContent = departments.size;
  document.querySelector("#malePercent").textContent = `${Math.round(male / allUsers.length * 100)}% of users`;
  document.querySelector("#femalePercent").textContent = `${Math.round(female / allUsers.length * 100)}% of users`;
}

function getFilteredUsers() {
  const query = searchInput.value.trim().toLowerCase();
  const gender = genderFilter.value;
  const age = ageFilter.value;
  const department = departmentFilter.value;
  const sort = sortSelect.value;

  const filtered = allUsers.filter((user) => {
    const fullNameMatch = user.firstName.toLowerCase().includes(query) ||
      user.lastName.toLowerCase().includes(query);
    const genderMatch = gender === "all" || user.gender.toLowerCase() === gender;
    const ageMatch = age === "all" ||
      (age === "above" && user.age > 30) ||
      (age === "below" && user.age < 30);
    const departmentMatch = department === "all" || user.company?.department === department;
    return fullNameMatch && genderMatch && ageMatch && departmentMatch;
  });

  filtered.sort((a, b) => {
    switch (sort) {
      case "first-desc": return b.firstName.localeCompare(a.firstName);
      case "age-asc": return a.age - b.age;
      case "age-desc": return b.age - a.age;
      default: return a.firstName.localeCompare(b.firstName);
    }
  });
  return filtered;
}

function createUserCard(user) {
  const card = document.createElement("article");
  card.className = "user-card";

  const image = document.createElement("img");
  image.className = "avatar";
  image.src = user.image;
  image.alt = `${user.firstName} ${user.lastName}`;
  image.loading = "lazy";

  const main = document.createElement("div");
  main.className = "user-card-main";

  const top = document.createElement("div");
  top.className = "user-card-top";

  const identity = document.createElement("div");
  identity.style.minWidth = "0";

  const name = document.createElement("h3");
  name.className = "user-name";
  name.textContent = `${user.firstName} ${user.lastName}`;

  const role = document.createElement("div");
  role.className = "user-role";
  role.textContent = user.company?.title || user.company?.department || "Team member";

  const id = document.createElement("div");
  id.className = "user-id";
  id.textContent = `ID #${user.id}`;

  identity.append(name, role, id);

  const gender = document.createElement("span");
  gender.className = `gender-tag ${user.gender.toLowerCase()}`;
  gender.textContent = user.gender;

  top.append(identity, gender);

  const meta = document.createElement("div");
  meta.className = "user-meta";
  meta.append(
    makeMeta("Email", user.email),
    makeMeta("Age", `${user.age} years`),
    makeMeta("Phone", user.phone),
    makeMeta("Department", user.company?.department || "—")
  );

  const viewButton = document.createElement("button");
  viewButton.type = "button";
  viewButton.className = "view-button";
  viewButton.textContent = "View details →";
  viewButton.addEventListener("click", () => openUserModal(user));

  main.append(top, meta, viewButton);
  card.append(image, main);
  return card;
}

function makeMeta(label, value) {
  const item = document.createElement("div");
  item.className = "meta-item";
  const heading = document.createElement("b");
  heading.textContent = label;
  const text = document.createElement("span");
  text.textContent = value ?? "—";
  item.append(heading, text);
  return item;
}

function renderUsers() {
  const filteredUsers = getFilteredUsers();
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  currentPage = Math.min(currentPage, totalPages);

  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageUsers = filteredUsers.slice(startIndex, startIndex + PAGE_SIZE);

  userGrid.replaceChildren();
  emptyState.hidden = filteredUsers.length !== 0;
  document.querySelector("#pagination").hidden = filteredUsers.length === 0;

  pageUsers.forEach((user) => userGrid.appendChild(createUserCard(user)));

  resultCount.textContent = `${filteredUsers.length} result${filteredUsers.length === 1 ? "" : "s"}`;
  pageNumber.textContent = `Page ${currentPage} of ${totalPages}`;
  pageInfo.textContent = filteredUsers.length
    ? `Showing ${startIndex + 1}–${startIndex + pageUsers.length} of ${filteredUsers.length} users`
    : "Showing 0–0 of 0 users";
  previousButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalPages || filteredUsers.length === 0;
}

function openUserModal(user) {
  modalContent.replaceChildren();

  const profile = document.createElement("div");
  profile.className = "modal-profile";
  const image = document.createElement("img");
  image.src = user.image;
  image.alt = `${user.firstName} ${user.lastName}`;
  const identity = document.createElement("div");
  const name = document.createElement("h2");
  name.id = "modalName";
  name.textContent = `${user.firstName} ${user.lastName}`;
  const subtitle = document.createElement("p");
  subtitle.textContent = `${user.company?.title || "User"} · User ID #${user.id}`;
  identity.append(name, subtitle);
  profile.append(image, identity);

  const personalTitle = document.createElement("h3");
  personalTitle.className = "modal-section-title";
  personalTitle.textContent = "PERSONAL INFORMATION";
  const personal = document.createElement("div");
  personal.className = "detail-grid";
  [
    ["First name", user.firstName], ["Last name", user.lastName],
    ["Age", user.age], ["Gender", user.gender],
    ["Email", user.email], ["Phone", user.phone],
    ["Birth date", user.birthDate], ["Blood group", user.bloodGroup],
    ["Height", `${user.height} cm`], ["Weight", `${user.weight} kg`],
    ["Eye color", user.eyeColor], ["Username", user.username]
  ].forEach(([label, value]) => personal.appendChild(makeDetail(label, value)));

  const addressTitle = document.createElement("h3");
  addressTitle.className = "modal-section-title";
  addressTitle.textContent = "ADDRESS";
  const address = document.createElement("div");
  address.className = "detail-grid";
  [
    ["Address", user.address?.address], ["City", user.address?.city],
    ["State", user.address?.state], ["Postal code", user.address?.postalCode],
    ["Country", user.address?.country], ["University", user.university]
  ].forEach(([label, value]) => address.appendChild(makeDetail(label, value)));

  const companyTitle = document.createElement("h3");
  companyTitle.className = "modal-section-title";
  companyTitle.textContent = "COMPANY";
  const company = document.createElement("div");
  company.className = "detail-grid";
  [
    ["Company", user.company?.name], ["Department", user.company?.department],
    ["Job title", user.company?.title], ["Office address", user.company?.address?.address],
    ["Company city", user.company?.address?.city], ["Company state", user.company?.address?.state]
  ].forEach(([label, value]) => company.appendChild(makeDetail(label, value)));

  const actions = document.createElement("div");
  actions.className = "modal-actions";
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Close details";
  close.addEventListener("click", closeUserModal);
  actions.append(close);

  modalContent.append(profile, personalTitle, personal, addressTitle, address, companyTitle, company, actions);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function makeDetail(label, value) {
  const item = document.createElement("div");
  item.className = "detail-item";
  const key = document.createElement("small");
  key.textContent = label;
  const val = document.createElement("strong");
  val.textContent = value ?? "—";
  item.append(key, val);
  return item;
}
function closeUserModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Search and filter changes reset pagination to page one.
[searchInput, genderFilter, ageFilter, departmentFilter, sortSelect].forEach((control) => {
  control.addEventListener(control === searchInput ? "input" : "change", () => {
    currentPage = 1;
    renderUsers();
  });
});

previousButton.addEventListener("click", () => {
  if (currentPage > 1) { currentPage--; renderUsers(); }
});
nextButton.addEventListener("click", () => {
  const totalPages = Math.ceil(getFilteredUsers().length / PAGE_SIZE);
  if (currentPage < totalPages) { currentPage++; renderUsers(); }
});

document.querySelector("#refreshButton").addEventListener("click", fetchAllUsers);
document.querySelector("#retryButton").addEventListener("click", fetchAllUsers);
document.querySelector("#resetButton").addEventListener("click", () => {
  searchInput.value = "";
  genderFilter.value = "all";
  ageFilter.value = "all";
  departmentFilter.value = "all";
  sortSelect.value = "first-asc";
  currentPage = 1;
  renderUsers();
});
document.querySelector("#closeModal").addEventListener("click", closeUserModal);
modal.addEventListener("click", (event) => {
  if (event.target.matches("[data-close-modal]")) closeUserModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeUserModal();
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

// Initial API request.
fetchAllUsers();
