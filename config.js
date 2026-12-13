// ===== Site settings: the only place to change your number or form =====
window.CFG = {
  WA: "918283040096", // WhatsApp number with 91, no + or spaces
  FORM: {             // Google Form: filled in from your pre-filled link
    action: "https://docs.google.com/forms/d/e/1FAIpQLSehK_cOP4-3fmSC9f7ePkFiNv6q3tOAN4v_2MykQr4va0Lx9g/formResponse",
    name: "entry.1508667213", phone: "entry.574052891", city: "entry.257654807",
    topic: "entry.752293112", details: "entry.143064552", email: "entry.82692557"
  }
};

// Clean a typed Indian mobile number to 10 digits, or "" if invalid
// A valid email address, or ""
window.cleanEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||"").trim()) ? String(v).trim() : "";

// True once a real number is set
window.hasWA = () => !/X/i.test(window.CFG.WA);

window.cleanPhone = function (v) {
  let d = String(v || "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : "";
};

// Save the lead to the Google Form (your sheet + email alert), then open WhatsApp
window.sendLead = async function (lead, waText, statusEl, openWA = true) {
  const F = window.CFG.FORM;
  if (statusEl) statusEl.textContent = "Saving your details…";
  if (F.action) {
    const body = new URLSearchParams();
    [["name", lead.name], ["phone", lead.phone], ["email", lead.email], ["city", lead.city], ["topic", lead.topic], ["details", lead.details]]
      .forEach(([k, v]) => { if (F[k]) body.append(F[k], v || ""); });
    try {
      await Promise.race([
        fetch(F.action, { method: "POST", mode: "no-cors", body }),
        new Promise(r => setTimeout(r, 2500))
      ]);
    } catch (_) {}
  }
  if (!openWA) { if (statusEl) statusEl.textContent = "Thank you! Your details have reached me. I'll reply on your email within 24 hours."; return; }
  if (statusEl) statusEl.textContent = F.action
    ? "Saved. Opening WhatsApp… If it doesn't open, don't worry: your details have reached me and I'll call you within 24 hours."
    : "Opening WhatsApp… Please press send there so your message reaches me.";
  location.href = `https://wa.me/${window.CFG.WA}?text=${encodeURIComponent(waText)}`;
};
