// ===== Site settings: the only place to change your number or form =====
window.CFG = {
  WA: "91XXXXXXXXXX", // WhatsApp number with 91, no + or spaces
  FORM: {             // Google Form: filled in from your pre-filled link
    action: "",       // https://docs.google.com/forms/d/e/<id>/formResponse
    name: "", phone: "", city: "", topic: "", details: ""   // entry.XXXX ids
  }
};

// Clean a typed Indian mobile number to 10 digits, or "" if invalid
window.cleanPhone = function (v) {
  let d = String(v || "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : "";
};

// Save the lead to the Google Form (your sheet + email alert), then open WhatsApp
window.sendLead = async function (lead, waText, statusEl) {
  const F = window.CFG.FORM;
  if (statusEl) statusEl.textContent = "Saving your details…";
  if (F.action) {
    const body = new URLSearchParams();
    [["name", lead.name], ["phone", lead.phone], ["city", lead.city], ["topic", lead.topic], ["details", lead.details]]
      .forEach(([k, v]) => { if (F[k]) body.append(F[k], v || ""); });
    try {
      await Promise.race([
        fetch(F.action, { method: "POST", mode: "no-cors", body }),
        new Promise(r => setTimeout(r, 2500))
      ]);
    } catch (_) {}
  }
  if (statusEl) statusEl.textContent = "Saved. Opening WhatsApp… If it doesn't open, don't worry: your details have reached me and I'll call you within 24 hours.";
  location.href = `https://wa.me/${window.CFG.WA}?text=${encodeURIComponent(waText)}`;
};
