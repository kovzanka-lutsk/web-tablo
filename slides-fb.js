// Слайди з Firebase: стежимо за списком і завантажуємо картинки у вигляді blob-посилань.
// tv: "tv1" або "tv2". Структура: slideMeta/<tv> = { order:[id…], items:{id:{ts,th}} }.
function watchSlides(tv) {
  const st = { urls: {}, order: null, active: false, sec: 0, secGraph: 0, secs: {}, graphOn: undefined };
  if (!(window.firebase && firebase.apps && firebase.apps.length)) return st;
  st.active = true;
  const db = firebase.database(), loaded = {};
  db.ref("slideMeta/" + tv).on("value", snap => {
    const m = snap.val() || {};
    const items = m.items || {};
    st.order = m.order || [];
    st.sec = Number(m.sec) || 0;                               // час на слайд (сек), задається в адмінці
    st.secGraph = Number(m.secGraph) || 0;
    st.graphOn = m.graphOn;                                    // false — графік вимкнено (лише ТВ 1)
    st.secs = {};                                              // свій час для кожного слайда (сек)
    Object.keys(items).forEach(id => { const v = Number(items[id] && items[id].sec) || 0; if (v > 0) st.secs[id] = v; });                     // час показу графіка (сек), лише для ТВ 1
    Object.keys(st.urls).forEach(id => {                       // видалені в адмінці
      if (!items[id]) { try { URL.revokeObjectURL(st.urls[id]); } catch (e) {} delete st.urls[id]; delete loaded[id]; }
    });
    Object.keys(items).forEach(async id => {                   // нові або змінені
      const ts = items[id] && items[id].ts;
      if (loaded[id] === ts) return;
      loaded[id] = ts;
      try {
        const d = (await db.ref("slideData/" + tv + "/" + id).once("value")).val();
        if (!d) { delete loaded[id]; return; }
        let u = d;
        try { u = URL.createObjectURL(await (await fetch(d)).blob()); } catch (e) {}
        const old = st.urls[id]; st.urls[id] = u;
        if (old && old !== d) { try { URL.revokeObjectURL(old); } catch (e) {} }
      } catch (e) { delete loaded[id]; console.error(e); }
    });
  });
  return st;
}
