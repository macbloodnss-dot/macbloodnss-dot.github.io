// Certificate of Registration: offered after a successful donor registration
(() => {
  const form = document.getElementById("form"), msg = form.querySelector(".status");
  const btn = document.createElement("button");
  btn.type = "button"; btn.hidden = true;
  btn.textContent = "📜 Download certificate of registration";
  form.after(btn);
  let donor;
  form.addEventListener("submit", () => {
    donor = { name: form.elements.namedItem("name").value.trim(), group: form.bloodGroup.value };
    btn.hidden = true;
  }, true);
  new MutationObserver(() => {
    if (donor && /^(Done|പൂർത്തിയായി)/.test(msg.textContent)) btn.hidden = false;
  }).observe(msg, { childList: true });

  btn.addEventListener("click", () => {
    const c = document.createElement("canvas"), x = c.getContext("2d"), img = new Image();
    c.width = 1600; c.height = 1200;
    img.onload = () => {
      x.fillStyle = "#fff"; x.fillRect(0, 0, 1600, 1200);
      x.strokeStyle = "#a60f24"; x.lineWidth = 18; x.strokeRect(30, 30, 1540, 1140);
      x.lineWidth = 3; x.strokeRect(58, 58, 1484, 1084);
      x.drawImage(img, 600, 75, 400, 400);
      x.textAlign = "center";
      const line = (text, y, size, color = "#2a1115", style = "", at = 800, max = 1400) => {
        x.fillStyle = color; x.font = `${style} ${size}px Georgia, serif`; x.fillText(text, at, y, max);
      };
      line("Certificate of Registration", 560, 66, "#a60f24", "bold");
      line("This is to certify that", 625, 32);
      line(donor.name, 705, 60, "#0b1440", "bold");
      line(`(Blood group ${donor.group})`, 760, 32);
      line("has registered as a voluntary blood donor with MAC Blood Bank,", 825, 32);
      line("organised by NSS Unit No. 24,", 872, 32);
      line("Mar Athanasius College (Autonomous), Kothamangalam.", 919, 32);
      line("Date: " + new Date().toLocaleDateString("en-GB"), 975, 28);
      [["Dr. Feba Kurian", "NSS Programme Officer", 310], ["Dr. Manju Kurian", "Principal", 800],
       ["Dr. Majid N. V.", "NSS Programme Officer", 1290]].forEach(([n, role, at]) => {
        line(n, 1075, 30, "#2a1115", "bold", at, 420);
        line(role, 1112, 25, "#2a1115", "", at, 420);
      });
      const a = document.createElement("a");
      a.href = c.toDataURL("image/png"); a.download = "MAC-Blood-Bank-certificate.png"; a.click();
    };
    img.src = "emblem.png";
  });
})();
