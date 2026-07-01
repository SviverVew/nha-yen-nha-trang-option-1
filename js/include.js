async function loadComponent(id, file) {
    const res = await fetch(file, { cache: "no-store" });

    if (!res.ok) {
        throw new Error(`Không thể tải ${file}: ${res.status}`);
    }

    const html = await res.text();
    const target = document.getElementById(id);

    if (target) {
        target.innerHTML = html;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    Promise.all([
        loadComponent("header", "./components/header.html"),
        loadComponent("footer", "./components/footer.html")
    ]).catch((error) => {
        console.error("Không thể tải component:", error);
    });
});
