/* PatrimonyGO · Mapa real (Fase 1)
   - Biblioteca: MapLibre GL (código aberto, cópia local em assets/vendor/maplibre)
   - Mapa de fundo: OpenFreeMap (dados OpenStreetMap), gratuito e sem chave
   - Se a biblioteca ou o mapa não carregarem (sem internet, navegador antigo), volta para o mapa ilustrativo.
   Para trocar o provedor (ex.: MapTiler), altere apenas MAPA_CONFIG.estilo. */
const MAPA_CONFIG = {
  estilo: 'https://tiles.openfreemap.org/styles/liberty',        // aba Mapa: ruas coloridas, parecido com Google Maps
  estiloRadar: 'https://tiles.openfreemap.org/styles/positron',  // fundo do radar: claro, para os pinos aparecerem bem
  // estilo: 'https://api.maptiler.com/maps/streets-v2/style.json?key=SUA_CHAVE',
  lib: 'assets/vendor/maplibre/maplibre-gl.js',
  css: 'assets/vendor/maplibre/maplibre-gl.css',
  tempoLimiteMs: 9000
};

const drawMapSVG = drawMap;          // mapa ilustrativo original (plano B)
let ML = { status: 'idle', map: null, markers: [], me: null, timer: null, cityShown: null };

function carregarLib(){
  if (window.maplibregl) return Promise.resolve();
  return new Promise((ok, erro) => {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = MAPA_CONFIG.css; document.head.appendChild(css);
    const s = document.createElement('script'); s.src = MAPA_CONFIG.lib; s.onload = ok; s.onerror = () => erro(new Error('lib'));
    document.head.appendChild(s);
  });
}

function usarIlustrativo(motivo){
  ML.status = 'fallback';
  const w = $('#mapReal'); if (w) w.style.display = 'none';
  $('#map').style.display = 'block';
  $('#mapNote').textContent = 'Mapa ilustrativo (não foi possível carregar o mapa real' + (motivo ? ': ' + motivo : '') + ').';
  drawMapSVG();
}

function prepararContainer(){
  if ($('#mapReal')) return;
  const wrap = $('#map').parentElement;
  const d = document.createElement('div');
  d.id = 'mapReal'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Mapa com os patrimônios');
  d.style.cssText = 'width:100%;height:440px';
  wrap.insertBefore(d, $('#map'));
  $('#map').style.display = 'none';
}

function iniciarMapa(){
  ML.status = 'loading';
  prepararContainer();
  carregarLib().then(() => {
    const cv = document.createElement('canvas');
    if (!(cv.getContext('webgl2') || cv.getContext('webgl'))) throw new Error('WebGL');
    const c = centroCidade();
    const map = new maplibregl.Map({
      container: 'mapReal', style: MAPA_CONFIG.estilo, center: c.center, zoom: c.zoom,
      attributionControl: { compact: true }, cooperativeGestures: false
    });
    ML.map = map;
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    map.addControl(new BotaoOndeEstou(), 'top-right');
    const limite = setTimeout(() => { if (ML.status !== 'ready') { map.remove(); ML.map = null; usarIlustrativo('tempo esgotado'); } }, MAPA_CONFIG.tempoLimiteMs);
    map.on('load', () => {
      clearTimeout(limite); ML.status = 'ready';
      map.addSource('rota', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addLayer({ id: 'rota', type: 'line', source: 'rota', layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#4a148c', 'line-width': 4, 'line-opacity': .75, 'line-dasharray': [1.5, 1.5] } });
      map.addSource('raio', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
      map.addLayer({ id: 'raio', type: 'fill', source: 'raio', paint: { 'fill-color': '#1e88e5', 'fill-opacity': .15 } });
      desenharMapa(true);
    });
    map.on('error', e => { if (ML.status === 'loading') { clearTimeout(limite); map.remove(); ML.map = null; usarIlustrativo('servidor de mapas'); } });
  }).catch(e => usarIlustrativo(e.message === 'WebGL' ? 'navegador sem suporte' : 'sem conexão'));
}

function centroCidade(){
  const b = BOX[city];
  return { center: [(b.lon0 + b.lon1) / 2, (b.lat0 + b.lat1) / 2], zoom: city === 'Belo Horizonte' ? 12.2 : 13 };
}

function circulo(lon, lat, m){
  const pts = [], R = 6371000, n = 48;
  for (let i = 0; i <= n; i++){
    const a = i / n * 2 * Math.PI, dx = m * Math.cos(a), dy = m * Math.sin(a);
    pts.push([lon + dx / (R * Math.cos(lat * Math.PI / 180)) * 180 / Math.PI, lat + dy / R * 180 / Math.PI]);
  }
  return { type: 'Feature', geometry: { type: 'Polygon', coordinates: [pts] } };
}

function pinoEl(p, num, apagado){
  const v = visited.has(p.id), tam = p.ok ? 30 : 18;
  const b = document.createElement('button');          // contêiner: a biblioteca usa o transform dele para posicionar
  b.type = 'button'; b.title = title(p.nome);
  b.style.cssText = `width:${tam}px;height:${tam + 6}px;padding:0;border:0;background:none;cursor:pointer;opacity:${apagado ? .35 : 1}`;
  const gota = document.createElement('span');          // a gota girada fica num elemento interno
  gota.style.cssText = `position:absolute;left:0;top:0;width:${tam}px;height:${tam}px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);
    background:${v ? '#fff' : (!p.ok ? '#bdbdbd' : '#d81b60')};border:3px solid ${p.ok ? '#d81b60' : '#fff'};box-shadow:0 2px 6px rgba(0,0,0,.35);box-sizing:border-box`;
  const t = document.createElement('span');
  t.style.cssText = `position:absolute;left:0;top:0;width:${tam}px;height:${tam}px;display:grid;place-items:center;font:800 12px Montserrat,system-ui;color:${v ? '#d81b60' : '#fff'}`;
  t.textContent = v ? '✓' : (num || (p.destaque ? '★' : ''));
  b.append(gota, t);
  b.addEventListener('click', ev => { ev.stopPropagation(); openSheet(p.id); });
  return b;
}

function desenharMapa(enquadrar){
  const map = ML.map; if (!map || ML.status !== 'ready') return;
  $('#mapChips').innerHTML = `<button class="chip ${mapRoute < 0 ? 'on' : ''}" onclick="mapRoute=-1;desenharMapa(true)">Todos</button>` +
    cityRoutes().map(({ r, i }) => `<button class="chip ${mapRoute === i ? 'on' : ''}" onclick="mapRoute=${i};desenharMapa(true)">${r.emoji} ${esc(r.nome)}</button>`).join('');
  ML.markers.forEach(m => m.remove()); ML.markers = [];
  const rota = mapRoute >= 0 ? R[mapRoute].items.filter(p => p.lat && p.lon) : [];
  const naRota = new Set(rota.map(p => p.id));
  const lista = P.filter(p => p.cidade === city && geoOK(p));
  lista.sort((a, b) => a.ok - b.ok).forEach(p => {
    const k = naRota.has(p.id) ? rota.findIndex(q => q.id === p.id) + 1 : 0;
    const m = new maplibregl.Marker({ element: pinoEl(p, k || '', mapRoute >= 0 && !naRota.has(p.id)), anchor: 'bottom' })
      .setLngLat([p.lon, p.lat]).addTo(map);
    m.getElement().setAttribute('aria-label', title(p.nome) + (p.ok ? (visited.has(p.id) ? ', descoberto' : '') : ', em breve'));
    ML.markers.push(m);
  });
  map.getSource('rota').setData({ type: 'FeatureCollection', features: rota.length > 1 ?
    [{ type: 'Feature', geometry: { type: 'LineString', coordinates: rota.map(p => [p.lon, p.lat]) } }] : [] });
  atualizarVoce();
  if (enquadrar || ML.cityShown !== city){
    ML.cityShown = city;
    const pts = (rota.length ? rota : lista.filter(p => p.ok)).map(p => [p.lon, p.lat]);
    if (pts.length){
      const b = pts.reduce((bb, c) => bb.extend(c), new maplibregl.LngLatBounds(pts[0], pts[0]));
      map.fitBounds(b, { padding: 50, maxZoom: 16, duration: enquadrar ? 600 : 0 });
    }
  }
  $('#mapNote').innerHTML = mapRoute >= 0
    ? 'A linha liga as paradas na ordem do roteiro. Toque num pino para abrir a ficha e usar “Como chegar”.'
    : 'Toque num pino para abrir a ficha. O círculo azul é o seu raio de check-in (50 m).';
}

function atualizarVoce(){
  const map = ML.map; if (!map || ML.status !== 'ready') return;
  const ok = me && me.lat;
  if (!ok){ if (ML.me){ ML.me.remove(); ML.me = null; } map.getSource('raio').setData({ type: 'FeatureCollection', features: [] }); return; }
  if (!ML.me){
    const e = document.createElement('div');
    e.setAttribute('aria-label', 'Você está aqui');
    e.style.cssText = 'width:18px;height:18px;border-radius:50%;background:#1e88e5;border:3px solid #fff;box-shadow:0 0 0 6px rgba(30,136,229,.25)';
    ML.me = new maplibregl.Marker({ element: e }).setLngLat([me.lon, me.lat]).addTo(map);
    ML.me.getElement().setAttribute('aria-label', 'Você está aqui');
  } else ML.me.setLngLat([me.lon, me.lat]);
  map.getSource('raio').setData({ type: 'FeatureCollection', features: [circulo(me.lon, me.lat, RADIUS)] });
}

/* Botão "📍 Onde estou": mostra você e a cidade no mesmo mapa (útil para ver a distância quando está longe) */
class BotaoOndeEstou {
  onAdd(map){
    this.c = document.createElement('div'); this.c.className = 'maplibregl-ctrl maplibregl-ctrl-group';
    this.c.innerHTML = '<button type="button" title="Onde estou" aria-label="Mostrar onde estou" style="font-size:16px">📍</button>';
    this.c.querySelector('button').onclick = ondeEstou; return this.c;
  }
  onRemove(){ this.c.remove(); }
}
function ondeEstou(){
  const map = ML.map; if (!map || !me || !me.lat) return;
  atualizarVoce();
  const c = centroCidade().center, km = dist(me, { lat: c[1], lon: c[0] }) / 1000;
  if (km < 3){ map.flyTo({ center: [me.lon, me.lat], zoom: 16 }); $('#mapNote').textContent = 'Você está aqui. O círculo azul é o seu raio de check-in (50 m).'; return; }
  const b = new maplibregl.LngLatBounds([me.lon, me.lat], [me.lon, me.lat]).extend(c);
  map.fitBounds(b, { padding: 60, duration: 900 });
  $('#mapNote').innerHTML = `Você está a <b>${Math.round(km).toLocaleString('pt-BR')} km</b> de ${esc(city)}. Toque num pino da cidade para usar “Como chegar”, ou use o modo demonstração no Explorar.`;
}

/* substitui o desenho do mapa */
drawMap = function(){
  if (ML.status === 'fallback') return drawMapSVG();
  if (ML.status === 'idle') return iniciarMapa();
  if (ML.status === 'ready'){
    if (ML.cityShown !== city){ const c = centroCidade(); ML.map.jumpTo(c); }
    setTimeout(() => ML.map && ML.map.resize(), 50);
    desenharMapa(ML.cityShown !== city);
  }
};

/* posição do visitante atualizada enquanto o mapa está aberto */
setInterval(() => { if (typeof cur !== 'undefined' && cur === 'mapa') atualizarVoce(); }, 1500);

/* "Como chegar": abre o app de mapas do celular (Google Maps, Apple Mapas ou Waze) */
function comoChegar(id){
  const p = P[id]; if (!p || !p.lat) return;
  const dest = p.lat + ',' + p.lon;
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent);
  const url = ios ? `https://maps.apple.com/?daddr=${dest}&dirflg=w` : `https://www.google.com/maps/dir/?api=1&destination=${dest}&travelmode=walking`;
  window.open(url, '_blank', 'noopener');
}

/* ---------- Radar do Explorar com ruas reais (Fase 1b) ----------
   O mapa fica ATRÁS do radar desenhado. Ele não recebe toques: quem manda é o radar.
   A escala do mapa acompanha a do radar (SC px por metro), então pinos e ruas batem.
   Se o mapa não carregar, o radar continua com o fundo desenhado de antes. */
let RM = { status: 'idle', map: null };
window.RADAR_MAPA = false;

function zoomDoRadar(lat){
  const svg = $('#radar'), w = (svg && svg.clientWidth) || 360;
  const pxPorMetro = SC * w / 360;                         // pixels de tela por metro
  return Math.log2(40075016.686 * Math.cos(lat * Math.PI / 180) * pxPorMetro / 512);
}

function iniciarRadarMapa(){
  RM.status = 'loading';
  const box = document.querySelector('.radar'); if (!box) return;
  const d = document.createElement('div');
  d.id = 'radarMapa'; d.setAttribute('aria-hidden', 'true');
  d.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none';
  box.insertBefore(d, box.firstChild);
  const svg = $('#radar'); svg.style.position = 'relative'; svg.style.zIndex = '1';
  carregarLib().then(() => {
    const cv = document.createElement('canvas');
    if (!(cv.getContext('webgl2') || cv.getContext('webgl'))) throw new Error('WebGL');
    const map = new maplibregl.Map({ container: 'radarMapa', style: MAPA_CONFIG.estiloRadar, center: [me.lon, me.lat],
      zoom: zoomDoRadar(me.lat), interactive: false, attributionControl: { compact: true } });
    RM.map = map;
    const limite = setTimeout(() => { if (RM.status !== 'ready'){ map.remove(); RM.map = null; RM.status = 'fallback'; d.remove(); } }, MAPA_CONFIG.tempoLimiteMs);
    map.on('load', () => { clearTimeout(limite); RM.status = 'ready'; window.RADAR_MAPA = true; tickOriginal(); });
    map.on('error', () => { if (RM.status === 'loading'){ clearTimeout(limite); map.remove(); RM.map = null; RM.status = 'fallback'; d.remove(); } });
  }).catch(() => { RM.status = 'fallback'; d.remove(); });
}

function sincronizarRadarMapa(){
  if (RM.status !== 'ready' || !RM.map || !me || !me.lat) return;
  RM.map.resize();
  RM.map.jumpTo({ center: [me.lon, me.lat], zoom: zoomDoRadar(me.lat) });
}

const tickOriginal = tick;
tick = function(){
  tickOriginal();
  if (cur !== 'explorar') return;
  if (RM.status === 'idle') iniciarRadarMapa();
  sincronizarRadarMapa();
};
