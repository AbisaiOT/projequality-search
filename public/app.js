"use strict";

const engines = {
    google: "https://www.google.com/search?q=",
    bing: "https://www.bing.com/search?q=",
    duckduckgo: "https://duckduckgo.com/?q="
};

const defaults = [
    {name: "ProjeQuality", url: "https://projequality.com"},
    {name: "GitHub", url: "https://github.com"},
    {name: "YouTube", url: "https://youtube.com"}
];

function read(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch {
        return fallback;
    }
}

function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {}
}

function safeUrl(value) {
    try {
        const url = new URL(value);
        return ["https:", "http:"].includes(url.protocol)
            ? url.href : null;
    } catch {
        return null;
    }
}

let shortcuts = read("pq-shortcuts", defaults);

if (!Array.isArray(shortcuts)) {
    shortcuts = defaults;
}

const engine = document.getElementById("engine");
const preferredEngine = read("pq-engine", "google");

engine.value = Object.hasOwn(engines, preferredEngine)
    ? preferredEngine : "google";

document.body.classList.toggle(
    "light", read("pq-theme", "dark") === "light"
);

document.getElementById("theme").onclick = () => {
    document.body.classList.toggle("light");
    save("pq-theme",
        document.body.classList.contains("light")
        ? "light" : "dark");
};

engine.onchange = () => save("pq-engine", engine.value);

document.getElementById("search-form")
.addEventListener("submit", event => {
    event.preventDefault();

    const query = document.getElementById("query").value.trim();

    if (!query) return;

    const base = engines[engine.value] || engines.google;
    window.location.assign(base + encodeURIComponent(query));
});

function renderShortcuts() {
    const container = document.getElementById("shortcuts");
    container.replaceChildren();

    shortcuts.forEach((item, index) => {
        if (!item || typeof item.name !== "string") return;

        const url = safeUrl(item.url);
        if (!url) return;

        const wrapper = document.createElement("div");
        wrapper.className = "shortcut";

        const link = document.createElement("a");
        link.href = url;

        const icon = document.createElement("span");
        icon.className = "shortcut-icon";
        icon.textContent = item.name.slice(0, 2).toUpperCase();

        const label = document.createElement("span");
        label.textContent = item.name;

        const remove = document.createElement("button");
        remove.className = "remove";
        remove.textContent = "×";
        remove.setAttribute("aria-label", "Eliminar " + item.name);

        remove.onclick = () => {
            shortcuts.splice(index, 1);
            save("pq-shortcuts", shortcuts);
            renderShortcuts();
        };

        link.append(icon, label);
        wrapper.append(link, remove);
        container.append(wrapper);
    });
}

document.getElementById("add-shortcut").onclick = () => {
    const name = prompt("Nombre del acceso directo:");

    if (!name || !name.trim()) return;

    let address = prompt("Dirección del sitio web:");

    if (!address || !address.trim()) return;

    address = address.trim();

    if (!address.includes("://")) {
        address = "https://" + address;
    }

    const url = safeUrl(address);

    if (!url) {
        alert("Introduce una dirección HTTP o HTTPS válida.");
        return;
    }

    shortcuts.push({name: name.trim().slice(0, 60), url});
    save("pq-shortcuts", shortcuts);
    renderShortcuts();
};

renderShortcuts();
