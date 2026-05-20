import "./autokomponentti.js";

async function tryFetchJson(url) {
  try {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function init() {
  const el = document.querySelector("auto-elementti");
  if (!el) return;


  for (const url of [
    "http://localhost:3000/autovarasto",
    "http://localhost:3001/autovarasto",
  ]) {
    const serverData = await tryFetchJson(url);
    if (Array.isArray(serverData)) {
      el.data = serverData;
      return;
    }
  }

  // 2) fallback: paikallinen tiedosto (vaatii että sivu ajetaan http-serverillä)
  const localData = await tryFetchJson("./tietovarasto.json");
  if (Array.isArray(localData)) {
    el.data = localData;
  }
}

init();

