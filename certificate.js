// Certificate of Registration: offered after a successful donor registration
(() => {
  const form = document.getElementById("form"), msg = form.querySelector(".status");
  const btn = document.createElement("button");
  btn.type = "button"; btn.hidden = true;
  btn.textContent = "📜 Download certificate of registration";
  form.after(btn);
  let donor, code = "";
  // The code is the donor's number in the sheet (certNo column)
  const realFetch = window.fetch;
  window.fetch = async (...args) => {
    const res = await realFetch(...args);
    try {
      const out = await res.clone().json();
      if (out.certNo) code = "NSSMAC24-" + String(out.certNo).padStart(4, "0");
    } catch {}
    return res;
  };
  form.addEventListener("submit", () => {
    donor = { name: form.elements.namedItem("name").value.trim(), group: form.bloodGroup.value };
    btn.hidden = true;
    code = "";
  }, true);
  new MutationObserver(() => {
    if (donor && /^(Done|പൂർത്തിയായി)/.test(msg.textContent)) btn.hidden = false;
  }).observe(msg, { childList: true });

  btn.addEventListener("click", () => {
    const c = document.createElement("canvas"), x = c.getContext("2d");
    c.width = 1600; c.height = 1200;
    const load = src => new Promise((ok, fail) => {
      const i = new Image();
      i.onload = () => ok(i); i.onerror = fail; i.src = src;
    });
    Promise.all(["emblem-new.png", "college-crest.png", "nss-emblem.png", "college.jpg"].map(load)).then(([img, crest, nss, photo]) => {
      x.fillStyle = "#fff"; x.fillRect(0, 0, 1600, 1200);
      // college photo, faded behind the text
      x.globalAlpha = 0.13;
      const k = Math.max(1484 / photo.width, 1084 / photo.height), w = 1484 / k, h = 1084 / k;
      x.drawImage(photo, (photo.width - w) / 2, (photo.height - h) / 2, w, h, 58, 58, 1484, 1084);
      x.globalAlpha = 1;
      x.strokeStyle = "#a60f24"; x.lineWidth = 18; x.strokeRect(30, 30, 1540, 1140);
      x.lineWidth = 3; x.strokeRect(58, 58, 1484, 1084);
      x.drawImage(img, 600, 75, 400, 400);
      const cw = 270 * crest.width / crest.height;
      x.drawImage(crest, 300 - cw / 2, 140, cw, 270);
      x.drawImage(nss, 1170, 145, 260, 260);
      x.textAlign = "center";
      const line = (text, y, size, color = "#2a1115", style = "", at = 800, max = 1400) => {
        x.fillStyle = color; x.font = `${style} ${size}px Georgia, serif`; x.fillText(text, at, y, max);
      };
      line("Certificate of Registration", 560, 66, "#a60f24", "bold");
      line("This is to certify that", 625, 32);
      line(donor.name, 705, 60, "#0b1440", "bold");
      line(`(Blood group ${donor.group})`, 760, 32);
      line("has registered as a voluntary blood donor with രക്തബന്ധം MAC Blood Bank,", 825, 32);
      line("organised by NSS Unit No. 24,", 872, 32);
      line("Mar Athanasius College (Autonomous), Kothamangalam.", 919, 32);
      line("Date: " + new Date().toLocaleDateString("en-GB") + (code ? "     Certificate code: " + code : ""), 975, 28);
      line("NSS UNIT NO. 24", 1055, 38, "#a60f24", "bold");
      line("MAR ATHANASIUS COLLEGE (AUTONOMOUS), KOTHAMANGALAM", 1105, 32, "#0b1440", "bold");
      const a = document.createElement("a");
      a.href = c.toDataURL("image/png"); a.download = "MAC-Blood-Bank-certificate.png"; a.click();
    }).catch(() => alert("Could not load the certificate images. Please try again."));
  });
})();
