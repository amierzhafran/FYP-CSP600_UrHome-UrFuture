/*
 * Floorly: one saved house per account.
 * Floorly keeps the house being drawn in localStorage ("floorly:project:v2"), which is
 * shared by everyone using this browser. This runs BEFORE Floorly starts: it puts the
 * previous user's house aside under their account and brings back the current user's
 * own house, or leaves an empty page for someone who has not drawn anything yet.
 */
(function () {
  "use strict";
  var KEY = "floorly:project:v2";
  var OWNER = "floorly:project-owner";
  function who() {
    try {
      var s = JSON.parse(localStorage.getItem("urh_session_v1") || "null");
      return s && s.role && s.id ? s.role + ":" + s.id : "guest";
    } catch (e) { return "guest"; }
  }
  try {
    var me = who();
    var owner = localStorage.getItem(OWNER);
    if (owner === null) { localStorage.setItem(OWNER, me); return; } // first visit after this update
    if (owner === me) return;                                         // same person: keep their house
    var current = localStorage.getItem(KEY);
    if (current !== null) localStorage.setItem(KEY + "@" + owner, current); // put the last user's house aside
    var mine = localStorage.getItem(KEY + "@" + me);
    if (mine !== null) { localStorage.setItem(KEY, mine); localStorage.removeItem(KEY + "@" + me); }
    else localStorage.removeItem(KEY);                                // new user: start with an empty page
    localStorage.setItem(OWNER, me);
  } catch (e) { /* storage blocked or full: Floorly works as before */ }
})();
