(() => {
    const icons = {
        copy: '<svg class="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
        check: '<svg class="i-check" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>',
    };

    // Copy buttons
    document.querySelectorAll(".code-block").forEach(block => {
        const btn = block.querySelector(".copy");
        if (!btn) return;
        btn.innerHTML = icons.copy + icons.check;
        btn.addEventListener("click", async () => {
            const panel = block.querySelector("pre:not([hidden])");
            await navigator.clipboard.writeText(panel.innerText.trim());
            btn.dataset.copied = "";
            setTimeout(() => delete btn.dataset.copied, 1500);
        });
    });

    // Mobile nav
    const toggle = document.getElementById("nav-toggle");
    const setNav = open => {
        document.body.classList.toggle("nav-open", open);
        toggle.setAttribute("aria-expanded", open);
    };
    toggle.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
    document.getElementById("scrim").addEventListener("click", () => setNav(false));

    // Highlight the current section in the toc
    const tocLinks = [...document.querySelectorAll(".toc a")];
    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                tocLinks.forEach(a => a.classList.toggle("active", a.hash === "#" + entry.target.id));
            });
        },
        { rootMargin: "0px 0px -70% 0px" }
    );
    document.querySelectorAll("main h2[id]").forEach(h => observer.observe(h));
})();
