{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const items = {};
for (const [group, list] of Object.entries(MENU)) for (const i of list) items[i.id] = { ...i, group };

// The mode actually used: falls back to Instagram DM if its setting is empty
const need = { google: CONFIG.googleForm.id, form: CONFIG.formEndpoint, whatsapp: CONFIG.whatsapp, link: CONFIG.bookingUrl, embed: CONFIG.bookingUrl };
const mode = need[CONFIG.bookingMode] ? CONFIG.bookingMode : "dm";
const fields = ["date", "name", "mobile", "address", "notes"];
let cart = {}; // "og|4": 2

// Collection-only or delivery wording
document.querySelectorAll("[data-when]").forEach(e => e.hidden = (e.dataset.when === "delivery") !== CONFIG.delivery);

// ---- Menu
const buys = i => `<div class="buys">${Object.entries(i.boxes).map(([n, p]) =>
  `<div class="buy" data-key="${i.id}|${n}" data-label="box of ${n} ${esc(i.name)}"></div>`).join("")}</div>`;
$("signature").innerHTML = MENU.signature.map(i => `<article class="card"><div class="pic"><img src="images/${i.photo}" alt="${esc(i.name)} salt bread"></div><h3>${esc(i.name)}</h3><p>${esc(i.about)}</p>${buys(i)}</article>`).join("");
$("festive").innerHTML = MENU.festive.map(i => `<div class="row"><div class="ph"><span>Photo to come</span><img src="images/${i.photo}" alt="${esc(i.name)}"></div><b>${esc(i.name)}</b>${buys(i)}</div>`).join("");
$("tteok").innerHTML = MENU.tteok.map(i => `<div class="row"><b>${esc(i.name)}</b>${buys(i)}</div>`).join("");

// A missing photo shows its labelled placeholder; add the file and it appears by itself
document.querySelectorAll(".ph img").forEach(img => {
  const miss = () => img.parentNode.classList.add("missing");
  if (img.complete && !img.naturalWidth && img.loading !== "lazy") miss();
  img.addEventListener("error", miss);
});

const lines = () => Object.entries(cart).filter(([k]) => items[k.split("|")[0]]).map(([k, q]) => {
  const [id, n] = k.split("|"), i = items[id];
  return { k, q, n, name: (i.group === "tteok" ? "Butter tteok, " : "") + i.name, cost: q * i.boxes[n] };
});
const sum = () => lines().reduce((t, l) => t + l.cost, 0);

function draw() {
  document.querySelectorAll("#menu .buy").forEach(b => {
    const [id, n] = b.dataset.key.split("|"), q = cart[b.dataset.key] || 0, l = b.dataset.label;
    b.classList.toggle("on", q > 0);
    b.innerHTML = (q ? `<button type="button" class="less" data-d="-1" aria-label="Remove one ${l}">−</button>` : "") +
      `<button type="button" data-d="1" aria-label="Add a ${l}, £${items[id].boxes[n]}${q ? `, ${q} in your order` : ""}">${n} for £${items[id].boxes[n]}${q ? ` × ${q}` : ""}</button>`;
  });
  const ls = lines(), count = ls.reduce((t, l) => t + l.q, 0);
  $("lines").innerHTML = ls.map(l => `<div class="line"><span>${esc(l.name)}<small>${l.q} × box of ${l.n}, £${l.cost}</small></span><div class="buy" data-key="${l.k}"><button type="button" class="less" data-d="-1" aria-label="Remove one box of ${l.n} ${esc(l.name)}">−</button><button type="button" data-d="1" aria-label="Add another box of ${l.n} ${esc(l.name)}">+</button></div></div>`).join("")
    || `<p>Nothing here yet. <a href="#menu">Choose from the menu</a> and your boxes will show up here.</p>`;
  $("total").textContent = "£" + sum();
  $("bar-text").textContent = count ? `Review order (${count})` : "Order a box";
  $("bar-total").textContent = count ? "£" + sum() : "";
  $("bar").href = count ? "#order" : "#menu";
  save();
}
document.addEventListener("click", e => {
  const b = e.target.closest(".buy button");
  if (!b) return;
  const box = b.closest(".buy"), k = box.dataset.key, inMenu = !!box.closest("#menu"), d = +b.dataset.d;
  cart[k] = (cart[k] || 0) + d;
  if (cart[k] < 1) delete cart[k];
  showForm();
  draw();
  // Keep keyboard focus where it was
  const scope = $(inMenu ? "menu" : "lines").querySelector(`[data-key="${k}"]`);
  scope?.querySelector(`[data-d="${d}"]`)?.focus({ preventScroll: true }) ?? scope?.querySelector("button")?.focus({ preventScroll: true });
});

// ---- Dates
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const nice = s => new Date(s + "T12:00").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
function earliest() {
  const d = new Date(); d.setHours(12, 0, 0, 0);
  for (let n = 0; n < CONFIG.noticeDays;) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() % 6 && !CONFIG.bankHolidays.includes(iso(d))) n++;
  }
  while (CONFIG.collectionDays.length && !CONFIG.collectionDays.includes(d.getDay())) d.setDate(d.getDate() + 1);
  return iso(d);
}
$("date").min = earliest();
$("date-note").textContent = `The earliest is ${nice(earliest())}.`;

// ---- Form
const delivering = () => CONFIG.delivery && $("m-deliver").checked;
$("fulfil").addEventListener("change", () => { $("addr-box").hidden = !delivering(); save(); });
$("send").textContent = { dm: "Prepare my order", google: "Place my order", form: "Send my order", whatsapp: "Send on WhatsApp", link: "Continue to order", embed: "" }[mode];
$("send-note").textContent = {
  dm: "We'll write your order out for you to send as an Instagram message. Nothing is paid now.",
  google: "Nothing is paid now. We'll be in touch to arrange payment.",
  form: "Nothing is paid now. We'll be in touch to arrange payment.",
  whatsapp: "Opens WhatsApp with your order written out. Nothing is paid now.", link: "", embed: "" }[mode];
if (mode === "embed") {
  $("form").hidden = true; $("embed").hidden = false;
  const f = document.createElement("iframe"); f.src = CONFIG.bookingUrl; f.title = "Order form"; $("embed").append(f);
}

const message = () => [
  "Hi Dilly Dally Bakery! I'd like to order:", "",
  ...lines().map(l => `${l.q} x ${l.name} (box of ${l.n}): £${l.cost}`),
  `Total: £${sum()}`, "",
  `${delivering() ? "Delivery" : "Collection"} date: ${nice($("date").value)}`,
  `Name: ${$("name").value.trim()}`, `Mobile: ${$("mobile").value.trim()}`,
  delivering() ? `Address: ${$("address").value.trim()}` : null,
  $("notes").value.trim() ? `Allergies or notes: ${$("notes").value.trim()}` : null
].filter(x => x !== null).join("\n");

function check() {
  fields.forEach(f => $(f).removeAttribute("aria-invalid"));
  const v = $("date").value, bad = (id, t) => { if (id) { $(id).setAttribute("aria-invalid", "true"); $(id).focus(); } return t; };
  if (!lines().length) return "Add at least one box from the menu first.";
  if (!v) return bad("date", "Choose a date.");
  if (v < earliest()) return bad("date", `We need ${CONFIG.noticeDays} working days' notice. The earliest date is ${nice(earliest())}.`);
  if (CONFIG.collectionDays.length && !CONFIG.collectionDays.includes(new Date(v + "T12:00").getDay())) return bad("date", "We're not open for collection that day. Please pick another.");
  if (!$("name").value.trim()) return bad("name", "Add your name.");
  if ($("mobile").value.replace(/\D/g, "").length < 10) return bad("mobile", "Add a full mobile number.");
  if (delivering() && !$("address").value.trim()) return bad("address", "Add your delivery address.");
  return "";
}
function showForm() { if (mode !== "embed") { $("done").hidden = true; $("form").hidden = false; } }
function finish(title, text, extra) {
  $("form").hidden = true;
  $("done").innerHTML = `<h3>${title}</h3><p>${text}</p>${extra || ""}`;
  $("done").hidden = false; $("done").focus();
}
$("form").addEventListener("submit", async e => {
  e.preventDefault();
  if (mode === "link") { location.href = CONFIG.bookingUrl; return; }
  const err = $("error").textContent = check();
  if (err) return;
  const msg = message();
  if (mode === "google") {
    const g = CONFIG.googleForm, day = $("date").value, body = new URLSearchParams();
    const put = (q, v) => q && body.append(q, v);
    put(g.order, lines().map(l => `${l.q} x ${l.name} (box of ${l.n}): £${l.cost}`).join("\n"));
    put(g.total, "£" + sum());
    put(g.date, `${delivering() ? "Delivery" : "Collection"}, ${nice(day)} ${day.slice(0, 4)}`);
    put(g.name, $("name").value.trim());
    put(g.mobile, $("mobile").value.trim());
    put(g.notes, [delivering() && "Address: " + $("address").value.trim(), $("notes").value.trim()].filter(Boolean).join("\n"));
    const label = $("send").textContent;
    $("send").disabled = true; $("send").textContent = "Sending...";
    try {
      // Google doesn't let a website read its reply, so this only fails if the connection does
      await fetch(`https://docs.google.com/forms/d/e/${g.id}/formResponse`, { method: "POST", mode: "no-cors", body });
      const summary = `<div class="sent">${lines().map(l => `<p>${l.q} × ${esc(l.name)}, box of ${l.n}</p>`).join("")}<p><b>£${sum()}, for ${nice(day)}</b></p></div>`;
      cart = {}; $("form").reset(); $("addr-box").hidden = true; draw();
      finish("Thank you, your order is in", `We'll be in touch about payment, and your order is confirmed within 24 hours of paying. Not heard from us? <a href="https://ig.me/m/${esc(CONFIG.instagram)}">Message us on Instagram</a>.`, summary);
    } catch { $("error").textContent = "That didn't send. Check your connection and try again, or message us on Instagram."; }
    $("send").disabled = false; $("send").textContent = label;
    return;
  }
  if (mode === "form") {
    $("send").disabled = true;
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ subject: `Order from ${$("name").value.trim()}`, name: $("name").value.trim(), mobile: $("mobile").value.trim(), message: msg }) });
      if (!r.ok) throw 0;
      cart = {}; $("form").reset(); draw();
      finish("Order sent", "Thank you! We'll be in touch about payment. Your order is confirmed within 24 hours of paying.");
    } catch { $("error").textContent = "That didn't send. Check your connection and try again, or message us on Instagram."; }
    $("send").disabled = false;
    return;
  }
  const wa = mode === "whatsapp";
  const url = wa ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}` : `https://ig.me/m/${CONFIG.instagram}`;
  finish("One last step", wa ? "Open WhatsApp and press send. Your order isn't placed until you do." : "Copy your order, then paste it into a message to us. Your order isn't placed until you send it.",
    `<textarea id="msg" rows="10" readonly aria-label="Your order message">${esc(msg)}</textarea>
     <button type="button" class="copy" id="copy">Copy order</button>
     <a class="btn" href="${esc(url)}" target="_blank" rel="noopener">Open ${wa ? "WhatsApp" : "Instagram"}</a>
     <button type="button" class="edit" id="edit">Change something</button>`);
  $("edit").onclick = () => { showForm(); $("date").focus(); };
  $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText(msg); $("copy").textContent = "Copied"; }
    catch { $("msg").focus(); $("msg").select(); $("copy").textContent = "Selected: now copy it"; }
  };
});

// ---- Contact details, shown only if filled in
$("contact").innerHTML = [CONFIG.phone && `<a href="tel:${esc(CONFIG.phone)}">${esc(CONFIG.phone)}</a>`, CONFIG.email && `<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`].filter(Boolean).join("<br>");

// ---- Keep an unsent order if the page reloads (this tab only)
function save() { try { sessionStorage.setItem("ddb-order", JSON.stringify({ cart, d: delivering(), f: fields.map(f => $(f).value) })); } catch {} }
try {
  const s = JSON.parse(sessionStorage.getItem("ddb-order"));
  if (s) {
    for (const [k, q] of Object.entries(s.cart)) { const [id, n] = k.split("|"); if (items[id]?.boxes[n] && q > 0) cart[k] = q; }
    fields.forEach((f, i) => $(f).value = s.f[i] || "");
    if (s.d && CONFIG.delivery) { $("m-deliver").checked = true; $("addr-box").hidden = false; }
  }
} catch {}
$("form").addEventListener("input", save);
draw();

// Hide the phone order bar while the main button or the order form is on screen
const onScreen = new Set();
const seen = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target));
  $("bar").classList.toggle("away", onScreen.size > 0);
}, { rootMargin: "0px 0px -15% 0px" });
seen.observe($("hero-btn")); seen.observe($("order"));
}
