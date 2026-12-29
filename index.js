const menu = document.querySelector(".menu"),
    nav = document.querySelector("#links");
menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-label", "Open navigation");
    }),
);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-label", "Open navigation");
    }
});
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body =
        "Hi Abhay,\n\n" +
        d.get("message") +
        "\n\n" +
        d.get("name") +
        "\n" +
        d.get("email");
    location.href =
        "mailto:abhaykumarsinghcse798@gmail.com?subject=" +
        encodeURIComponent("Portfolio enquiry from " + d.get("name")) +
        "&body=" +
        encodeURIComponent(body);
    document.querySelector("#form-note").textContent =
        "Your email draft is ready to open. Review and send it in your email app.";
});
if ("IntersectionObserver" in window) {
    const links = [...nav.querySelectorAll("a")],
        map = new Map(links.map((a) => [a.hash.slice(1), a]));
    const observer = new IntersectionObserver(
        (entries) =>
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    links.forEach((a) => a.classList.remove("active"));
                    map.get(e.target.id)?.classList.add("active");
                }
            }),
        { rootMargin: "-20% 0px -60% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
}
