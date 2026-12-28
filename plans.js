/* Make Plans, from Menu15. Everything typed here stays on this phone until someone taps Share. */
var MNO_WEB_STORE = {
  getItem: function (k, cb) { var v = null; try { v = window.localStorage.getItem(k); } catch (e) { v = null; } cb(v); },
  setItem: function (k, v) { window.localStorage.setItem(k, v); }
};
var MNO_STORAGE_KEY = "oneapp-plans";
var MNO_DEFAULT_ITEMS = ["Keys: car, house, fob", "Wallet, ID, cards, cash", "Phone charged, bring a charger", "Lip balm, mints, hand lotion"];
var mnoPlan = null;
var mnoEventsBound = false;
var mnoInteractionRevision = 0;
var mnoLoadStartedRevision = 0;
var mnoClearTimer = null;
var mnoShareText = "";
var mnoIncoming = null;
var mnoIncomingHandled = false;

function mnoFreshPlan() {
  var checks = [];
  for (var i = 0; i < MNO_DEFAULT_ITEMS.length; i += 1) checks.push({ name: MNO_DEFAULT_ITEMS[i], done: false, custom: false });
  return { place: "", date: "", time: "", reservationChoice: "", reservationName: "", notes: "", crew: [], checks: checks,
           occasion: "", ideas: "", venueName: "", venueCross: "", venueLink: "" };
}

function mnoElement(selector) { return document.querySelector(".tool " + selector); }

function mnoSetStorageUnavailable() { var w = mnoElement("[data-storage-warning]"); if (w) w.hidden = false; }
function mnoSetStorageAvailable() { var w = mnoElement("[data-storage-warning]"); if (w) w.hidden = true; }

function mnoSavePlan() {
  try {
    MNO_WEB_STORE.setItem(MNO_STORAGE_KEY, JSON.stringify(mnoPlan));
    mnoSetStorageAvailable();
    return true;
  } catch (error) { mnoSetStorageUnavailable(); return false; }
}

function mnoStr(value, max) { return typeof value === "string" ? value.slice(0, max) : ""; }
function mnoSafeLink(value) { return (typeof value === "string" && value.indexOf("https://") === 0) ? value.slice(0, 500) : ""; }

function mnoValidatePlan(saved) {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return null;
  var plan = mnoFreshPlan();
  plan.place = mnoStr(saved.place, 200);
  plan.date = /^\d{4}-\d{2}-\d{2}$/.test(saved.date || "") ? saved.date : "";
  plan.time = /^\d{2}:\d{2}$/.test(saved.time || "") ? saved.time : "";
  plan.reservationChoice = ["", "Yes", "No", "N/A"].indexOf(saved.reservationChoice) !== -1 ? saved.reservationChoice : "";
  plan.reservationName = mnoStr(saved.reservationName, 80);
  plan.notes = mnoStr(saved.notes, 2000);
  plan.ideas = mnoStr(saved.ideas, 2000);
  plan.occasion = mnoStr(saved.occasion, 60);
  plan.venueName = mnoStr(saved.venueName, 80);
  plan.venueCross = mnoStr(saved.venueCross, 80);
  plan.venueLink = mnoSafeLink(saved.venueLink);
  if (Array.isArray(saved.crew)) {
    var seen = [];
    for (var i = 0; i < saved.crew.length; i += 1) {
      if (typeof saved.crew[i] !== "string") continue;
      var person = saved.crew[i].trim().slice(0, 80);
      if (!person || seen.indexOf(person.toLowerCase()) !== -1) continue;
      seen.push(person.toLowerCase());
      plan.crew.push(person);
    }
  }
  if (Array.isArray(saved.checks)) {
    for (var d = 0; d < plan.checks.length; d += 1) {
      for (var s = 0; s < saved.checks.length; s += 1) {
        var c = saved.checks[s];
        if (c && c.name === plan.checks[d].name && typeof c.done === "boolean") plan.checks[d].done = c.done;
      }
    }
    for (var j = 0; j < saved.checks.length; j += 1) {
      var item = saved.checks[j];
      if (!item || typeof item.name !== "string" || item.custom !== true) continue;
      var nm = item.name.trim().slice(0, 100);
      if (!nm || MNO_DEFAULT_ITEMS.indexOf(nm) !== -1) continue;
      plan.checks.push({ name: nm, done: item.done === true, custom: true });
    }
  }
  return plan;
}

/* ---------- Incoming restaurant details ---------- */
function mnoParamsFrom(query) {
  if (!query) return null;
  try {
    var params = new URLSearchParams(query.charAt(0) === "?" || query.charAt(0) === "#" ? query.slice(1) : query);
    var venue = (params.get("venue") || "").trim();
    if (!venue) return null;
    return { name: venue.slice(0, 80), cross: (params.get("cross") || "").trim().slice(0, 80), link: mnoSafeLink(params.get("link") || "") };
  } catch (e) { return null; }
}

function mnoReadIncoming() { return mnoParamsFrom(window.location.search); }

function mnoApplyVenue(venue) {
  mnoPlan.place = venue.name;
  mnoPlan.venueName = venue.name;
  mnoPlan.venueCross = venue.cross;
  mnoPlan.venueLink = venue.link;
}

function mnoRenderStartCard() {
  var card = mnoElement("[data-start-card]");
  if (!mnoIncoming) { card.hidden = true; return; }
  card.hidden = false;
  mnoElement("[data-start-name]").textContent = mnoIncoming.name;
  var cross = mnoElement("[data-start-cross]");
  cross.textContent = mnoIncoming.cross;
  cross.hidden = !mnoIncoming.cross;
  var link = mnoElement("[data-start-link]");
  if (mnoIncoming.link) { link.href = mnoIncoming.link; link.hidden = false; } else { link.hidden = true; }
}

function mnoHandleIncoming() {
  if (!mnoIncoming || mnoIncomingHandled) return;
  mnoIncomingHandled = true;
  var current = mnoPlan.place.trim();
  if (!current || current.toLowerCase() === mnoIncoming.name.toLowerCase()) {
    mnoApplyVenue(mnoIncoming);
    mnoSavePlan();
    mnoRenderPlan();
    return;
  }
  mnoElement("[data-conflict-text]").textContent = "You already have plans for " + current + ".";
  mnoElement("[data-conflict-new]").textContent = "Start new plans for " + mnoIncoming.name;
  mnoElement("[data-conflict]").hidden = false;
}

function mnoHandleConflictNew() {
  var keptChecks = mnoPlan.checks;
  mnoPlan = mnoFreshPlan();
  mnoPlan.checks = keptChecks.map(function (c) { return { name: c.name, done: false, custom: c.custom }; });
  mnoApplyVenue(mnoIncoming);
  mnoInteractionRevision += 1;
  mnoSavePlan();
  mnoRenderPlan();
  mnoElement("[data-conflict]").hidden = true;
  mnoElement("[data-status]").textContent = "";
  mnoElement("#mno-ideas").focus();
}

function mnoHandleConflictKeep() {
  mnoElement("[data-conflict]").hidden = true;
  mnoElement("#mno-place").focus();
}

/* ---------- Rendering ---------- */
function mnoRenderFields() {
  mnoElement("#mno-place").value = mnoPlan.place;
  mnoElement("#mno-date").value = mnoPlan.date;
  mnoElement("#mno-time").value = mnoPlan.time;
  mnoElement("#mno-reservation-name").value = mnoPlan.reservationName;
  mnoElement("#mno-notes").value = mnoPlan.notes;
  mnoElement("#mno-ideas").value = mnoPlan.ideas;
  var radios = document.querySelectorAll(".tool input[name='mno-reservation']");
  for (var i = 0; i < radios.length; i += 1) radios[i].checked = radios[i].value === mnoPlan.reservationChoice;
  mnoElement("[data-reservation-name-wrap]").hidden = mnoPlan.reservationChoice !== "Yes";
  mnoElement("#mno-occasion").value = mnoPlan.occasion;
}

function mnoRenderCrew() {
  var list = mnoElement("[data-crew-list]");
  list.replaceChildren();
  if (!mnoPlan.crew.length) {
    var empty = document.createElement("li");
    empty.className = "empty-list";
    empty.textContent = "No one added yet.";
    list.appendChild(empty);
    return;
  }
  for (var i = 0; i < mnoPlan.crew.length; i += 1) {
    var item = document.createElement("li");
    var text = document.createElement("span");
    text.textContent = mnoPlan.crew[i];
    var remove = document.createElement("button");
    remove.type = "button";
    remove.className = "secondary";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", "Remove " + mnoPlan.crew[i]);
    remove.setAttribute("data-remove-person", String(i));
    item.append(text, remove);
    list.appendChild(item);
  }
}

function mnoRenderChecks() {
  var list = mnoElement("[data-checks]");
  list.replaceChildren();
  for (var i = 0; i < mnoPlan.checks.length; i += 1) {
    var check = mnoPlan.checks[i];
    var item = document.createElement("li");
    var label = document.createElement("label");
    label.className = "check-label";
    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = check.done;
    checkbox.setAttribute("data-check-index", String(i));
    var name = document.createElement("span");
    name.textContent = check.name;
    label.append(checkbox, name);
    item.appendChild(label);
    if (check.custom) {
      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "secondary";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", "Remove checklist item " + check.name);
      remove.setAttribute("data-remove-check", String(i));
      item.appendChild(remove);
    }
    list.appendChild(item);
  }
}

function mnoRenderPlan() {
  mnoRenderFields();
  mnoRenderCrew();
  mnoRenderChecks();
  mnoRenderStartCard();
  mnoUpdateCalendar();
}

/* ---------- Formatting ---------- */
function mnoDateParts(dateStr) { var p = dateStr.split("-"); return { y: +p[0], m: +p[1], d: +p[2] }; }
function mnoPrettyDate(dateStr) {
  if (!dateStr) return "";
  var p = mnoDateParts(dateStr);
  try { return new Date(p.y, p.m - 1, p.d).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  catch (e) { return dateStr; }
}
function mnoPrettyTime(timeStr) {
  if (!timeStr) return "";
  var h = +timeStr.slice(0, 2), m = timeStr.slice(3, 5);
  var ap = h >= 12 ? "PM" : "AM";
  return (h % 12 || 12) + ":" + m + " " + ap;
}
function mnoPad(n) { return (n < 10 ? "0" : "") + n; }
function mnoStamp(dt) { return dt.getFullYear() + mnoPad(dt.getMonth() + 1) + mnoPad(dt.getDate()) + "T" + mnoPad(dt.getHours()) + mnoPad(dt.getMinutes()) + "00"; }
function mnoDay(dt) { return dt.getFullYear() + mnoPad(dt.getMonth() + 1) + mnoPad(dt.getDate()); }

function mnoVenueMatches() { return mnoPlan.venueName && mnoPlan.place.trim().toLowerCase() === mnoPlan.venueName.toLowerCase(); }

function mnoBuildSummary() {
  var lines = [];
  lines.push(mnoPlan.occasion.trim() ? "Plans: " + mnoPlan.occasion.trim() : "Plans");
  lines.push(mnoPlan.place.trim() ? mnoPlan.place.trim() : "Place: Not set");
  if (mnoVenueMatches() && mnoPlan.venueCross) lines.push(mnoPlan.venueCross);
  if (mnoPlan.date) lines.push("Date: " + mnoPrettyDate(mnoPlan.date));
  if (mnoPlan.time) lines.push("Meet time: " + mnoPrettyTime(mnoPlan.time));
  if (mnoPlan.reservationChoice) lines.push("Reservation: " + mnoPlan.reservationChoice);
  if (mnoPlan.reservationChoice === "Yes" && mnoPlan.reservationName.trim()) lines.push("Reservation under: " + mnoPlan.reservationName.trim());
  if (mnoPlan.crew.length) lines.push("Going: " + mnoPlan.crew.join(", "));
  if (mnoPlan.notes.trim()) lines.push("Notes:", mnoPlan.notes.trim());
  if (mnoVenueMatches() && mnoPlan.venueLink) lines.push("See the menu: " + mnoPlan.venueLink);
  lines.push("", "Planned with Menu15");
  return lines.join("\n");
}

function mnoUpdateCalendar() {
  var link = mnoElement("[data-calendar]");
  if (!mnoPlan.date) { link.hidden = true; return; }
  var p = mnoDateParts(mnoPlan.date);
  var dates;
  if (mnoPlan.time) {
    var start = new Date(p.y, p.m - 1, p.d, +mnoPlan.time.slice(0, 2), +mnoPlan.time.slice(3, 5));
    var end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    dates = mnoStamp(start) + "/" + mnoStamp(end);
  } else {
    var day = new Date(p.y, p.m - 1, p.d);
    var next = new Date(p.y, p.m - 1, p.d + 1);
    dates = mnoDay(day) + "/" + mnoDay(next);
  }
  var place = mnoPlan.place.trim();
  var title = (mnoPlan.occasion.trim() || "Plans") + (place ? " at " + place : "");
  var details = [];
  if (mnoPlan.notes.trim()) details.push(mnoPlan.notes.trim());
  if (mnoVenueMatches() && mnoPlan.venueLink) details.push("See the menu: " + mnoPlan.venueLink);
  var location = place + (mnoVenueMatches() && mnoPlan.venueCross ? ", " + mnoPlan.venueCross : "");
  link.href = "https://calendar.google.com/calendar/render?action=TEMPLATE"
    + "&text=" + encodeURIComponent(title)
    + "&dates=" + dates
    + "&ctz=America%2FLos_Angeles"
    + (details.length ? "&details=" + encodeURIComponent(details.join("\n\n")) : "")
    + (location ? "&location=" + encodeURIComponent(location) : "");
  link.hidden = false;
}

/* ---------- Handlers ---------- */
function mnoTouched() { mnoInteractionRevision += 1; mnoSavePlan(); mnoUpdateCalendar(); }

function mnoHandlePlaceInput() { mnoPlan.place = mnoElement("#mno-place").value; mnoTouched(); }
function mnoHandleDateInput() { mnoPlan.date = mnoElement("#mno-date").value; mnoTouched(); }
function mnoHandleTimeInput() { mnoPlan.time = mnoElement("#mno-time").value; mnoTouched(); }
function mnoHandleReservationChange(event) {
  mnoPlan.reservationChoice = event.target.value;
  mnoElement("[data-reservation-name-wrap]").hidden = mnoPlan.reservationChoice !== "Yes";
  mnoTouched();
}
function mnoHandleReservationNameInput() { mnoPlan.reservationName = mnoElement("#mno-reservation-name").value; mnoTouched(); }
function mnoHandleNotesInput() { mnoPlan.notes = mnoElement("#mno-notes").value; mnoTouched(); }
function mnoHandleIdeasInput() { mnoPlan.ideas = mnoElement("#mno-ideas").value; mnoTouched(); }

function mnoHandleOccasionInput() { mnoPlan.occasion = mnoElement("#mno-occasion").value; mnoTouched(); }

function mnoHandleCrewSubmit(event) {
  event.preventDefault();
  var input = mnoElement("#mno-name");
  var name = input.value.trim().slice(0, 80);
  if (!name) { input.focus(); return; }
  for (var i = 0; i < mnoPlan.crew.length; i += 1) {
    if (mnoPlan.crew[i].toLowerCase() === name.toLowerCase()) { mnoElement("[data-crew-status]").textContent = "That name is already listed."; return; }
  }
  mnoPlan.crew.push(name);
  input.value = "";
  mnoRenderCrew();
  mnoTouched();
  mnoElement("[data-crew-status]").textContent = name + " added.";
  input.focus();
}

function mnoHandleCrewClick(event) {
  var button = event.target.closest("[data-remove-person]");
  if (!button) return;
  var index = Number(button.getAttribute("data-remove-person"));
  if (!Number.isInteger(index) || index < 0 || index >= mnoPlan.crew.length) return;
  var name = mnoPlan.crew.splice(index, 1)[0];
  mnoRenderCrew();
  mnoTouched();
  mnoElement("[data-crew-status]").textContent = name + " removed.";
  mnoElement("#mno-name").focus();
}

function mnoHandleCheckSubmit(event) {
  event.preventDefault();
  var input = mnoElement("#mno-new-check");
  var name = input.value.trim().slice(0, 100);
  if (!name) { input.focus(); return; }
  for (var i = 0; i < mnoPlan.checks.length; i += 1) {
    if (mnoPlan.checks[i].name.toLowerCase() === name.toLowerCase()) { mnoElement("[data-check-status]").textContent = "That item is already listed."; return; }
  }
  mnoPlan.checks.push({ name: name, done: false, custom: true });
  input.value = "";
  mnoRenderChecks();
  mnoTouched();
  mnoElement("[data-check-status]").textContent = name + " added.";
  input.focus();
}

function mnoHandleCheckChange(event) {
  var checkbox = event.target.closest("[data-check-index]");
  if (!checkbox) return;
  var index = Number(checkbox.getAttribute("data-check-index"));
  if (!Number.isInteger(index) || index < 0 || index >= mnoPlan.checks.length) return;
  mnoPlan.checks[index].done = checkbox.checked;
  mnoTouched();
}

function mnoHandleCheckClick(event) {
  var button = event.target.closest("[data-remove-check]");
  if (!button) return;
  var index = Number(button.getAttribute("data-remove-check"));
  if (!Number.isInteger(index) || index < 0 || index >= mnoPlan.checks.length || !mnoPlan.checks[index].custom) return;
  var name = mnoPlan.checks[index].name;
  mnoPlan.checks.splice(index, 1);
  mnoRenderChecks();
  mnoTouched();
  mnoElement("[data-check-status]").textContent = name + " removed.";
  mnoElement("#mno-new-check").focus();
}

/* ---------- Share ---------- */
function mnoShowManualCopy() {
  var wrap = mnoElement("[data-copy-wrap]");
  var textarea = mnoElement("#mno-copy");
  wrap.hidden = false;
  textarea.value = mnoShareText;
  textarea.focus();
  textarea.select();
  mnoElement("[data-status]").textContent = "Select and copy the plan text below.";
}
function mnoTryClipboard() {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(mnoShareText).then(function () {
        mnoElement("[data-status]").textContent = "Plans copied. Paste them into a message.";
      }).catch(mnoShowManualCopy);
      return;
    }
  } catch (error) {}
  mnoShowManualCopy();
}
function mnoHandleShare() {
  mnoShareText = mnoBuildSummary();
  mnoElement("[data-status]").textContent = "";
  mnoElement("[data-copy-wrap]").hidden = true;
  try {
    if (navigator.share && typeof navigator.share === "function") {
      navigator.share({ title: "Make Plans", text: mnoShareText }).then(function () {
        mnoElement("[data-status]").textContent = "Plans shared.";
      }).catch(function (error) {
        if (error && error.name === "AbortError") return;
        mnoTryClipboard();
      });
      return;
    }
  } catch (error) {}
  mnoTryClipboard();
}

/* ---------- Clear ---------- */
function mnoReturnClearToNormal() {
  mnoElement("[data-clear]").textContent = "Clear plans";
  mnoElement("[data-cancel-clear]").hidden = true;
  if (mnoClearTimer !== null) { window.clearTimeout(mnoClearTimer); mnoClearTimer = null; }
}
function mnoArmClear() {
  mnoElement("[data-clear]").textContent = "Tap again to clear";
  mnoElement("[data-cancel-clear]").hidden = false;
  if (mnoClearTimer !== null) window.clearTimeout(mnoClearTimer);
  mnoClearTimer = window.setTimeout(mnoReturnClearToNormal, 5000);
}
function mnoHandleClear() {
  var clearButton = mnoElement("[data-clear]");
  if (clearButton.textContent !== "Tap again to clear") { mnoArmClear(); return; }
  mnoReturnClearToNormal();
  mnoPlan = mnoFreshPlan();
  mnoInteractionRevision += 1;
  mnoElement("[data-conflict]").hidden = true;
  mnoRenderPlan();
  mnoElement("[data-copy-wrap]").hidden = true;
  mnoElement("#mno-copy").value = "";
  mnoElement("[data-crew-status]").textContent = "";
  mnoElement("[data-check-status]").textContent = "";
  mnoSavePlan();
  mnoElement("[data-status]").textContent = "Plans cleared.";
  clearButton.focus();
}
function mnoHandleCancelClear() { mnoReturnClearToNormal(); mnoElement("[data-clear]").focus(); }

/* ---------- Wiring ---------- */
function mnoBindEvents() {
  if (mnoEventsBound) return;
  mnoEventsBound = true;
  mnoElement("#mno-place").addEventListener("input", mnoHandlePlaceInput);
  mnoElement("#mno-date").addEventListener("input", mnoHandleDateInput);
  mnoElement("#mno-time").addEventListener("input", mnoHandleTimeInput);
  var radios = document.querySelectorAll(".tool input[name='mno-reservation']");
  for (var i = 0; i < radios.length; i += 1) radios[i].addEventListener("change", mnoHandleReservationChange);
  mnoElement("#mno-reservation-name").addEventListener("input", mnoHandleReservationNameInput);
  mnoElement("#mno-notes").addEventListener("input", mnoHandleNotesInput);
  mnoElement("#mno-ideas").addEventListener("input", mnoHandleIdeasInput);
  mnoElement("#mno-occasion").addEventListener("input", mnoHandleOccasionInput);
  mnoElement("[data-crew-form]").addEventListener("submit", mnoHandleCrewSubmit);
  mnoElement("[data-crew-list]").addEventListener("click", mnoHandleCrewClick);
  mnoElement("[data-check-form]").addEventListener("submit", mnoHandleCheckSubmit);
  mnoElement("[data-checks]").addEventListener("change", mnoHandleCheckChange);
  mnoElement("[data-checks]").addEventListener("click", mnoHandleCheckClick);
  mnoElement("[data-share]").addEventListener("click", mnoHandleShare);
  mnoElement("[data-clear]").addEventListener("click", mnoHandleClear);
  mnoElement("[data-cancel-clear]").addEventListener("click", mnoHandleCancelClear);
  mnoElement("[data-conflict-new]").addEventListener("click", mnoHandleConflictNew);
  mnoElement("[data-conflict-keep]").addEventListener("click", mnoHandleConflictKeep);
}

function mnoHandleLoaded(savedValue) {
  var loading = mnoElement("[data-loading]");
  if (loading) loading.hidden = true;
  if (mnoInteractionRevision === mnoLoadStartedRevision) {
    if (savedValue === null || savedValue === undefined || savedValue === "") {
      mnoPlan = mnoFreshPlan();
    } else {
      try {
        var parsed = typeof savedValue === "string" ? JSON.parse(savedValue) : savedValue;
        mnoPlan = mnoValidatePlan(parsed) || mnoFreshPlan();
      } catch (error) { mnoPlan = mnoFreshPlan(); }
    }
  }
  mnoRenderPlan();
  mnoHandleIncoming();
}

function mnoHandleAppearance() {
  mnoBindEvents();
  var incoming = mnoReadIncoming();
  if (incoming && (!mnoIncoming || incoming.name !== mnoIncoming.name || incoming.link !== mnoIncoming.link)) {
    mnoIncoming = incoming;
    mnoIncomingHandled = false;
  }
  mnoRenderPlan();
  var loading = mnoElement("[data-loading]");
  if (loading) loading.hidden = false;
  mnoLoadStartedRevision = mnoInteractionRevision;
  try {
    MNO_WEB_STORE.getItem(MNO_STORAGE_KEY, mnoHandleLoaded);
  } catch (error) {
    mnoSetStorageUnavailable();
    mnoHandleLoaded(null);
  }
}

mnoPlan = mnoFreshPlan();
mnoHandleAppearance();
