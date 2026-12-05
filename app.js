const CATEGORY_CONFIG = [
  { id: "navigation", title: "成人导航站", color: "#19c2d6", unit: "个站点" },
  { id: "content", title: "成人色情网", color: "#b358db", unit: "个站点" },
  { id: "download", title: "成人下载器", color: "#d19138", unit: "个工具" }
];
const STORAGE_KEY = "18Ziliao_Websites_v1";
let websites = loadWebsites();
let activeCategory = null;
let pendingDelete = null;
let longPressTimer = null;
let longPressTriggered = false;
let toastTimer = null;

const categoriesEl = document.getElementById("categories");
const addBackdrop = document.getElementById("addBackdrop");
const deleteBackdrop = document.getElementById("deleteBackdrop");
const form = document.getElementById("addForm");
const nameInput = document.getElementById("siteName");
const urlInput = document.getElementById("siteUrl");
const errorEl = document.getElementById("errorMessage");
const toast = document.getElementById("toast");

function loadWebsites() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return Object.fromEntries(CATEGORY_CONFIG.map(c => [
      c.id, Array.isArray(parsed[c.id]) ? parsed[c.id].filter(isValidStoredSite) : []
    ]));
  } catch {
    return Object.fromEntries(CATEGORY_CONFIG.map(c => [c.id, []]));
  }
}
function isValidStoredSite(site) {
  return site && typeof site.id === "string" &&
    typeof site.name === "string" && typeof site.url === "string";
}
function saveWebsites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(websites));
}
function render() {
  categoriesEl.innerHTML = "";
  CATEGORY_CONFIG.forEach(category => {
    const card = document.createElement("section");
    card.className = "category-card";
    card.style.setProperty("--accent", category.color);

    const heading = document.createElement("div");
    heading.className = "category-heading";
    const title = document.createElement("h2");
    title.textContent = category.title;
    const count = document.createElement("span");
    count.className = "count";
    count.textContent = `${websites[category.id].length} ${category.unit}`;
    heading.append(title, count);

    const list = document.createElement("div");
    list.className = "site-list";
    if (websites[category.id].length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "还没有添加内容";
      list.append(empty);
    } else {
      websites[category.id].forEach(site => list.append(createSiteLink(site, category)));
    }

    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.textContent = `＋ 添加${category.title}`;
    addButton.addEventListener("click", () => openAddModal(category));
    card.append(heading, list, addButton);
    categoriesEl.append(card);
  });
}
function createSiteLink(site, category) {
  const link = document.createElement("a");
  link.className = "site-link";
  link.href = site.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.dataset.siteId = site.id;
  link.dataset.categoryId = category.id;

  const name = document.createElement("span");
  name.className = "site-name";
  name.textContent = site.name;
  const arrow = document.createElement("span");
  arrow.className = "site-arrow";
  arrow.textContent = "↗";
  link.append(name, arrow);

  // 点击正常打开网址；只有长按（或桌面端右键）才进入删除确认。
  link.addEventListener("contextmenu", event => {
    event.preventDefault();
    openDeleteModal(site, category);
  });
  link.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    longPressTriggered = false;
    link.classList.add("long-pressing");
    clearTimeout(longPressTimer);
    longPressTimer = setTimeout(() => {
      longPressTriggered = true;
      link.classList.remove("long-pressing");
      openDeleteModal(site, category);
    }, 650);
  });
  const cancelLongPress = () => {
    clearTimeout(longPressTimer);
    link.classList.remove("long-pressing");
  };
  link.addEventListener("pointerup", cancelLongPress);
  link.addEventListener("pointerleave", cancelLongPress);
  link.addEventListener("pointercancel", cancelLongPress);
  link.addEventListener("click", event => {
    if (longPressTriggered) {
      event.preventDefault();
      event.stopPropagation();
      longPressTriggered = false;
    }
  });
  return link;
}
function openAddModal(category) {
  activeCategory = category;
  document.getElementById("addTitle").textContent = `添加到${category.title}`;
  form.reset();
  errorEl.textContent = "";
  addBackdrop.hidden = false;
  nameInput.focus();
}
function closeAddModal() {
  addBackdrop.hidden = true;
  activeCategory = null;
}
function openDeleteModal(site, category) {
  pendingDelete = { site, category };
  document.getElementById("deleteCopy").textContent =
    `确定要删除「${site.name}」吗？删除后将从「${category.title}」中移除。`;
  deleteBackdrop.hidden = false;
}
function closeDeleteModal() {
  deleteBackdrop.hidden = true;
  pendingDelete = null;
}
function normalizeUrl(raw) {
  let value = raw.trim();
  if (!/^https?:\/\//i.test(value)) value = `https://${value}`;
  let parsed;
  try { parsed = new URL(value); } catch { return null; }
  if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname) return null;
  return parsed.href;
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const rawUrl = urlInput.value.trim();
  if (!name) { errorEl.textContent = "请输入网站名称"; nameInput.focus(); return; }
  if (!rawUrl) { errorEl.textContent = "请输入网站网址"; urlInput.focus(); return; }
  const url = normalizeUrl(rawUrl);
  if (!url) { errorEl.textContent = "请输入正确的网址"; urlInput.focus(); return; }
  if (!activeCategory) return;
  const id = (crypto.randomUUID && crypto.randomUUID()) || `${Date.now()}-${Math.random()}`;
  websites[activeCategory.id].push({ id, name, url });
  saveWebsites();
  render();
  closeAddModal();
  showToast();
});
document.getElementById("cancelAdd").addEventListener("click", closeAddModal);
addBackdrop.addEventListener("click", event => { if (event.target === addBackdrop) closeAddModal(); });
document.getElementById("cancelDelete").addEventListener("click", closeDeleteModal);
deleteBackdrop.addEventListener("click", event => { if (event.target === deleteBackdrop) closeDeleteModal(); });
document.getElementById("confirmDelete").addEventListener("click", () => {
  if (!pendingDelete) return;
  const { site, category } = pendingDelete;
  websites[category.id] = websites[category.id].filter(item => item.id !== site.id);
  saveWebsites();
  closeDeleteModal();
  render();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!addBackdrop.hidden) closeAddModal();
    if (!deleteBackdrop.hidden) closeDeleteModal();
  }
});
function showToast() {
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1700);
}
render();
