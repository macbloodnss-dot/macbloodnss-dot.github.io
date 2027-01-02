// "Blood needed now" board, refreshed every 5 minutes
(() => {
  const box = document.createElement("section");
  box.className = "wrap"; box.hidden = true;
  document.querySelector("main").prepend(box);
  const note = document.createElement("p");
  note.className = "note";
  note.textContent = "Your mobile number and the hospital will be shown publicly on this website for 24 hours, and sent to donors.";
  document.querySelector("#need button[type=submit], #need button:not(.otp)").before(note);
  const add = (parent, tag, text) => {
    const el = parent.appendChild(document.createElement(tag));
    el.textContent = text; return el;
  };
  async function load() {
    if (!SCRIPT_URL) return;
    try {
      const { list, total, counts } = await (await fetch(SCRIPT_URL)).json();
      box.replaceChildren();
      box.hidden = false;
      add(box, "h2", "🔔 Blood needed now (" + list.length + ")");
      if (!list.length) add(box, "p", "No active requests.");
      list.forEach(r => {
        const card = add(box, "p", "");
        card.className = "note";
        add(card, "strong", r.group + " — " + r.units + " unit(s)");
        add(card, "div", r.hospital);
        add(card, "div", "Posted " + new Date(r.time).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }));
        const call = add(card, "a", "📞 Bystander: " + r.phone);
        call.href = "tel:" + r.phone;
        call.style.cssText = "color:var(--link);display:block";
        const a = add(card, "a", "I can donate");
        a.href = "mailto:macbloodnss@gmail.com?subject=" + encodeURIComponent("I can donate " + r.group + " at " + r.hospital);
        a.style.color = "var(--link)";
      });
      add(box, "h2", "Registered donors: " + total);
      const grid = add(box, "div", "");
      grid.style.cssText = "display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center";
      ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].forEach(g => {
        const cell = add(grid, "div", "");
        cell.className = "note";
        add(cell, "strong", g);
        add(cell, "div", counts[g] || 0);
      });
    } catch {}
  }
  load();
  setInterval(load, 5 * 60 * 1000);
})();

// Credit line in small letters at the very bottom
(() => {
  const p = document.createElement("p");
  p.textContent = "Created by Dr. Majid N. V., NSS Programme Officer, Assistant Professor in Mathematics, Mar Athanasius College (Autonomous), Kothamangalam.";
  p.style.cssText = "font-size:.75rem;text-align:center;opacity:.75;margin:0;padding:0 20px 20px";
  document.body.append(p);
})();

// Website name
document.title = "രക്തബന്ധം MAC BLOOD BANK | NSS Unit No. 24";
document.querySelector("h1").replaceChildren("രക്തബന്ധം", document.createElement("br"),
  Object.assign(document.createElement("span"), { textContent: "MAC BLOOD BANK", style: "font-size:.75em" }));
document.querySelector("h1").style.fontSize = "clamp(1.8rem,8vw,3rem)";

// New emblem, under a new file name so that no saved copy of the old one is used
document.querySelector(".emblem").src = "emblem-new.png";

// Message shown for a second registration
TEXT.dupe = ["This email ID or mobile number is already registered. Use “Already a donor?” to manage it.",
  "ഈ ഇമെയിൽ ഐഡി അല്ലെങ്കിൽ മൊബൈൽ നമ്പർ ഇതിനകം രജിസ്റ്റർ ചെയ്തിട്ടുണ്ട്."];

// Registration and blood requests need no OTP
(() => {
  ["form", "need"].forEach(id => {
    const f = document.getElementById(id);
    f.querySelector(".otp").remove();
    f.elements.namedItem("otp").closest("label").remove();
  });
})();

// Hospital name and place as separate boxes in the blood request form
(() => {
  const hospital = document.getElementById("need").elements.namedItem("hospital");
  const label = hospital.closest("label");
  const place = label.cloneNode(true);
  const rename = (box, en, ml) => {
    const text = box.querySelector("span");
    text.textContent = en; text.dataset.ml = ml; delete text.dataset.en;
  };
  rename(label, "Hospital name", "ആശുപത്രിയുടെ പേര്");
  rename(place, "Place", "സ്ഥലം");
  place.querySelector("input").name = "place";
  hospital.maxLength = 60;
  place.querySelector("input").maxLength = 40;
  label.after(place);
})();
