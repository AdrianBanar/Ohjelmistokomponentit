const KEY_FALLBACK = "auto-elementti:cart";
const i = (v, fb = 0) => (Number.isFinite((v = parseInt(v, 10))) ? v : fb);
const eur = (() => {
  try {
    const nf = new Intl.NumberFormat("fi-FI", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
    return (v) => nf.format(Number(v) || 0);
  } catch {
    return (v) => `${Number(v) || 0} €`;
  }
})();
const CSS_URL = new URL("./autokomponentti.css", import.meta.url);
const norm = (x) =>
  x && Number.isFinite(i(x.ID, NaN))
    ? { ID: i(x.ID, 0), hinta: Number(x.hinta) || 0, nimi: `${x.nimi ?? ""}`, malli: `${x.malli ?? ""}`, lukumäärä: i(x.lukumäärä, 0) }
    : null;

export class AutoElementti extends HTMLElement {
  static get observedAttributes() {
    return ["src", "title", "storage-key"];
  }
  #data = [];
  #cart = new Map();
  #bound = false;
  #ui = null;

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.#load();
  }

  connectedCallback() {
    if (!this.#bound) this.#bind();
    if (!this.#ui) this.#initUI();
    this.#render();
    if (this.src) this.load();
  }

  attributeChangedCallback(name, o, n) {
    if (o === n) return;
    if (name === "storage-key") this.#load();
    if (name === "src" && this.isConnected) this.load();
    this.#render();
  }

  get src() {
    return this.getAttribute("src") ?? "";
  }
  set src(v) {
    v ? this.setAttribute("src", v) : this.removeAttribute("src");
  }

  get title() {
    return this.getAttribute("title") ?? "Autot";
  }
  set title(v) {
    v ? this.setAttribute("title", v) : this.removeAttribute("title");
  }

  get storageKey() {
    return this.getAttribute("storage-key") ?? KEY_FALLBACK;
  }
  set storageKey(v) {
    v ? this.setAttribute("storage-key", v) : this.removeAttribute("storage-key");
  }

  get data() {
    return this.#data.map((x) => ({ ...x }));
  }
  set data(arr) {
    this.#data = (Array.isArray(arr) ? arr : []).map(norm).filter(Boolean);
    this.#render();
  }

  addToCart(id, qty = 1) {
    id = i(id, NaN);
    if (!Number.isFinite(id)) return;
    this.#cart.set(id, (this.#cart.get(id) ?? 0) + Math.max(1, i(qty, 1)));
    this.#save();
    this.#render();
  }
  setCartQuantity(id, qty) {
    id = i(id, NaN);
    if (!Number.isFinite(id)) return;
    qty = i(qty, 0);
    qty <= 0 ? this.#cart.delete(id) : this.#cart.set(id, qty);
    this.#save();
    this.#render();
  }
  removeFromCart(id) {
    this.setCartQuantity(id, 0);
  }
  clearCart() {
    this.#cart.clear();
    this.#save();
    this.#render();
  }

  get cartItems() {
    return [...this.#cart.entries()].map(([ID, qty]) => ({
      car: this.#data.find((c) => c.ID === ID) ?? { ID, hinta: 0, nimi: "", malli: "", lukumäärä: 0 },
      qty,
    }));
  }
  getCartTotal() {
    return this.cartItems.reduce((s, it) => s + (Number(it.car.hinta) || 0) * i(it.qty, 0), 0);
  }

  async load() {
    if (!this.src) return;
    const res = await fetch(this.src, { headers: { Accept: "application/json" } });
    const json = res.ok ? await res.json() : [];
    this.data = Array.isArray(json) ? json : [];
  }

  #bind() {
    this.#bound = true;
    this.shadowRoot?.addEventListener("click", (e) => {
      const el = e.target instanceof Element ? e.target : null;
      const add = el?.closest("[data-add]")?.getAttribute("data-add");
      const rm = el?.closest("[data-rm]")?.getAttribute("data-rm");
      if (add) this.addToCart(add, 1);
      if (rm) {
        const id = i(rm, NaN);
        if (Number.isFinite(id)) this.setCartQuantity(id, (this.#cart.get(id) ?? 0) - 1);
      }
      if (el?.id === "clr") this.clearCart();
    });
    this.shadowRoot?.addEventListener("change", (e) => {
      const el = e.target;
      if (!(el instanceof HTMLInputElement)) return;
      const id = el.getAttribute("data-qty");
      if (id) this.setCartQuantity(id, el.value);
    });
  }

  #load() {
    this.#cart.clear();
    try {
      const raw = localStorage.getItem(this.storageKey);
      const entries = Array.isArray(JSON.parse(raw || "{}")?.entries) ? JSON.parse(raw || "{}").entries : [];
      for (const it of entries) {
        const ID = i(it?.ID, NaN);
        const qty = i(it?.qty, 0);
        if (Number.isFinite(ID) && qty > 0) this.#cart.set(ID, qty);
      }
    } catch {}
  }
  #save() {
    try {
      localStorage.setItem(
        this.storageKey,
        JSON.stringify({ entries: [...this.#cart.entries()].map(([ID, qty]) => ({ ID, qty })) }),
      );
    } catch {}
  }

  #initUI() {
    if (!this.shadowRoot) return;
    this.shadowRoot.innerHTML = `
      <link rel="stylesheet" href="${CSS_URL.toString()}">
      <div class="grid">
        <section class="box">
          <div class="row">
            <b id="t"></b>
            <span id="c" class="muted"></span>
          </div>
          <div id="cars"></div>
        </section>
        <aside class="box">
          <div class="row">
            <b>Ostoskori</b>
            <button id="clr" class="alt" disabled>Tyhjennä</button>
          </div>
          <div id="cart"></div>
          <div class="row" style="margin-top:10px"><b>Yhteensä</b><b id="sum"></b></div>
        </aside>
      </div>
    `;
    const t = this.shadowRoot.getElementById("t");
    const c = this.shadowRoot.getElementById("c");
    const cars = this.shadowRoot.getElementById("cars");
    const cart = this.shadowRoot.getElementById("cart");
    const sum = this.shadowRoot.getElementById("sum");
    const clr = this.shadowRoot.getElementById("clr");
    if (t && c && cars && cart && sum && clr) this.#ui = { t, c, cars, cart, sum, clr };
  }

  #render() {
    if (!this.shadowRoot) return;
    if (!this.#ui) this.#initUI();
    if (!this.#ui) return;
    const cars = this.#data;
    const items = this.cartItems.filter((x) => x.qty > 0);
    const total = this.getCartTotal();
    this.#ui.t.textContent = this.title;
    this.#ui.c.textContent = `${cars.length} autoa`;
    this.#ui.sum.textContent = eur(total);
    this.#ui.clr.toggleAttribute("disabled", items.length === 0);

    this.#ui.cars.innerHTML = cars
      .map(
        (c) => `<div class="box" style="margin-top:8px">
          <div class="row">
            <div>
              <b>${c.nimi}</b> <span class="muted">${c.malli}</span>
              <div class="muted">ID:${c.ID} · Varastossa:${c.lukumäärä}</div>
            </div>
            <b>${eur(c.hinta)}</b>
          </div>
          <div style="margin-top:8px">
            <button data-add="${c.ID}" ${c.lukumäärä <= 0 ? "disabled" : ""}>Lisää</button>
          </div>
        </div>`,
      )
      .join("");

    this.#ui.cart.innerHTML = items.length
      ? items
          .map(({ car, qty }) => {
            const line = (Number(car.hinta) || 0) * i(qty, 0);
            return `<div class="row" style="margin-top:8px">
              <div>${car.nimi} <span class="muted">${car.malli}</span></div>
              <div class="row" style="gap:6px">
                <input type="number" min="1" step="1" value="${qty}" data-qty="${car.ID}"/>
                <span class="muted">${eur(line)}</span>
                <button class="alt" data-rm="${car.ID}">x</button>
              </div>
            </div>`;
          })
          .join("")
      : `<div class="muted" style="margin-top:8px">Kori on tyhjä.</div>`;
  }
}

customElements.define("auto-elementti", AutoElementti);
