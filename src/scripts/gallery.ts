function init(viewer: HTMLDialogElement) {
  const full = viewer.querySelector("img")!;
  const count = viewer.querySelector("output")!;
  const strip = viewer.querySelector<HTMLElement>(".strip")!;
  const zoom = viewer.querySelector<HTMLButtonElement>(".zoom")!;
  const share = viewer.querySelector<HTMLButtonElement>(".share")!;
  const photos = [
    ...document.querySelectorAll<HTMLImageElement>("#about img,.prints img"),
  ];
  let current = 0;
  let origin = "";
  let zoomed = false;
  let opener: HTMLButtonElement | undefined;
  const items = photos.map((img, i) => {
    const section = img.closest("section")!;
    const group = [...section.querySelectorAll("img")];
    const name = section.querySelector("h2")!.textContent!.trim();
    const number = group.indexOf(img) + 1;
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "photo-trigger";
    trigger.setAttribute("aria-label", "Enlarge " + img.alt);
    trigger.setAttribute("aria-haspopup", "dialog");
    img.replaceWith(trigger);
    trigger.append(img);
    trigger.onclick = () => openPhoto(i, trigger);
    const thumb = document.createElement("button");
    thumb.setAttribute("aria-label", name + " " + number);
    const small = new Image();
    small.loading = "lazy";
    small.alt = "";
    small.src = img.dataset.thumb || img.src;
    thumb.append(small);
    thumb.onclick = () => show(i);
    strip.append(thumb);
    return {
      thumb,
      trigger,
      src: img.dataset.full || img.src,
      alt: img.alt,
      hash: "#photo-" + section.id + "-" + number,
      label: name + " · " + number + " / " + group.length,
    };
  });
  function setZoom(on: boolean) {
    zoomed = on;
    viewer.classList.toggle("magnified", on);
    zoom.textContent = on ? "−" : "+";
    zoom.setAttribute("aria-pressed", String(on));
    if (on)
      full.scrollIntoView({
        block: "center",
        inline: "center",
        behavior: "instant",
      });
  }
  function show(i: number) {
    current = (i + items.length) % items.length;
    const item = items[current];
    setZoom(false);
    share.textContent = "Copy link";
    full.alt = item.alt;
    full.src = item.src;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      full.animate([{ opacity: 0.3 }, { opacity: 1 }], { duration: 220 });
    count.value = item.label;
    items.forEach((x, j) =>
      x.thumb.setAttribute("aria-current", String(j === current)),
    );
    item.thumb.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: "instant",
    });
    history.replaceState(null, "", item.hash);
    for (const offset of [-1, 1])
      new Image().src =
        items[(current + offset + items.length) % items.length].src;
  }
  function openPhoto(i: number, button?: HTMLButtonElement) {
    if (!viewer.open) {
      origin = button ? location.hash : "";
      opener = button;
      viewer.showModal();
    }
    show(i);
  }
  function route() {
    const i = items.findIndex((item) => item.hash === location.hash);
    if (i >= 0) openPhoto(i);
    else if (viewer.open) {
      origin = location.hash;
      viewer.close();
    }
  }
  window.addEventListener("hashchange", route);
  route();
  viewer.querySelector<HTMLButtonElement>(".close")!.onclick = () =>
    viewer.close();
  viewer.querySelector<HTMLButtonElement>(".previous")!.onclick = () =>
    show(current - 1);
  viewer.querySelector<HTMLButtonElement>(".next-photo")!.onclick = () =>
    show(current + 1);
  viewer.onclick = (e) => {
    if (e.target === viewer || e.target === full.parentElement) viewer.close();
  };
  viewer.onclose = () => {
    history.replaceState(
      null,
      "",
      location.pathname + location.search + origin,
    );
    if (opener) opener.focus({ preventScroll: true });
    else items[current].trigger.focus();
  };
  zoom.onclick = full.ondblclick = () => setZoom(!zoomed);
  share.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      share.textContent = "Copied";
    } catch {
      window.prompt("Copy this link", location.href);
    }
  };
  viewer.onkeydown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      show(current + (e.key === "ArrowLeft" ? -1 : 1));
    }
  };
  let start: PointerEvent | null = null;
  full.onpointerdown = (e) => {
    start = e.isPrimary && !zoomed ? e : null;
  };
  full.onpointercancel = () => {
    start = null;
  };
  full.onpointerup = (e) => {
    if (!start || e.pointerId !== start.pointerId) return;
    const dx = e.clientX - start.clientX,
      dy = e.clientY - start.clientY;
    start = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy)))
      show(current + (dx < 0 ? 1 : -1));
  };
}
const viewer = document.querySelector<HTMLDialogElement>("#viewer");
if (viewer?.showModal) init(viewer);
