// Navigation
function page(id, btn) {
    document.querySelectorAll(".section").forEach(s => s.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
    document.getElementById("title").innerText = id.charAt(0).toUpperCase() + id.slice(1);

    document.querySelectorAll(".nav").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
}

// Date
date.innerText = new Date().toLocaleDateString("en-IN");

// Data storage
let complaints = JSON.parse(localStorage.complaints || "[]");
let leaves = JSON.parse(localStorage.leaves || "[]");

// Display data
function render() {
    cc.innerText = complaints.length;
    lc.innerText = leaves.length;

    clist.innerHTML = complaints.map((c, i) =>
        `<div class="item"><b>${c.title}</b><p>${c.category} · ${c.description}</p>
        <button onclick="removeItem('complaints',${i})">Delete</button></div>`
    ).join("");

    llist.innerHTML = leaves.map((l, i) =>
        `<div class="item"><b>${l.reason}</b><p>${l.start} → ${l.end}</p>
        <button onclick="removeItem('leaves',${i})">Delete</button></div>`
    ).join("");
}

// Add complaint
cf.onsubmit = e => {
    e.preventDefault();
    complaints.push({ title: ct.value, category: cat.value, description: cd.value });
    localStorage.complaints = JSON.stringify(complaints);
    cf.reset();
    render();
    alert("Complaint submitted!");
};

// Add leave
lf.onsubmit = e => {
    e.preventDefault();
    leaves.push({ reason: reason.value, start: start.value, end: end.value });
    localStorage.leaves = JSON.stringify(leaves);
    lf.reset();
    render();
    alert("Leave application submitted!");
};

// Delete data
function removeItem(type, i) {
    if (!confirm("Delete this item?")) return;
    if (type === "complaints") complaints.splice(i, 1);
    else leaves.splice(i, 1);
    localStorage[type] = JSON.stringify(type === "complaints" ? complaints : leaves);
    render();
}

// Search
search.oninput = () => {
    document.querySelectorAll("#clist .item").forEach(item =>
        item.style.display = item.innerText.toLowerCase().includes(search.value.toLowerCase()) ? "" : "none"
    );
};

render();