const RESORTS = [
  // PNW - Washington
  { name: 'Snoqualmie', region: 'pnw', lat: 47.4204, lon: -121.4131, elev: 1067, ikon: true },
  { name: 'Crystal Mountain', region: 'pnw', lat: 46.9282, lon: -121.5045, elev: 2134, ikon: true },
  { name: 'Mt. Baker', region: 'pnw', lat: 48.8566, lon: -121.6656, elev: 1524, ikon: false },
  { name: 'Stevens Pass', region: 'pnw', lat: 47.7448, lon: -121.0890, elev: 1238, ikon: false },
  { name: 'Schweitzer', region: 'pnw', lat: 48.3677, lon: -116.6230, elev: 1920, ikon: true },
  // PNW - Oregon
  { name: 'Mt. Bachelor', region: 'pnw', lat: 43.9792, lon: -121.6886, elev: 2763, ikon: false },
  { name: 'Mt. Hood Meadows', region: 'pnw', lat: 45.3307, lon: -121.6615, elev: 2225, ikon: false },
  // California
  { name: 'Mammoth Mountain', region: 'california', lat: 37.6308, lon: -119.0326, elev: 3369, ikon: true },
  { name: 'Palisades Tahoe', region: 'california', lat: 39.1968, lon: -120.2354, elev: 2743, ikon: true },
  { name: 'Big Bear', region: 'california', lat: 34.2276, lon: -116.8604, elev: 2590, ikon: true },
  { name: 'June Mountain', region: 'california', lat: 37.7675, lon: -119.0894, elev: 3095, ikon: true },
  // Colorado
  { name: 'Steamboat Springs', region: 'colorado', lat: 40.4572, lon: -106.8045, elev: 3221, ikon: true },
  { name: 'Winter Park', region: 'colorado', lat: 39.8868, lon: -105.7625, elev: 3676, ikon: true },
  { name: 'Copper Mountain', region: 'colorado', lat: 39.4817, lon: -106.1497, elev: 3753, ikon: true },
  { name: 'Eldora', region: 'colorado', lat: 39.9372, lon: -105.5828, elev: 3292, ikon: true },
  { name: 'Aspen Snowmass', region: 'colorado', lat: 39.2084, lon: -106.9490, elev: 3813, ikon: true },
  { name: 'Arapahoe Basin', region: 'colorado', lat: 39.6426, lon: -105.8718, elev: 3977, ikon: true },
  // Rockies - Other
  { name: 'Jackson Hole', region: 'rockies', lat: 43.5877, lon: -110.8279, elev: 3185, ikon: true },
  { name: 'Big Sky', region: 'rockies', lat: 45.2833, lon: -111.4014, elev: 3403, ikon: true },
  { name: 'Snowbird', region: 'rockies', lat: 40.5830, lon: -111.6508, elev: 3353, ikon: true },
  { name: 'Alta', region: 'rockies', lat: 40.5884, lon: -111.6386, elev: 3216, ikon: true },
  { name: 'Taos', region: 'rockies', lat: 36.5964, lon: -105.4505, elev: 3804, ikon: false },
  { name: 'Sun Valley', region: 'rockies', lat: 43.6961, lon: -114.3513, elev: 2789, ikon: false },
  // East Coast
  { name: 'Stratton', region: 'east', lat: 43.1134, lon: -72.9079, elev: 1186, ikon: true },
  { name: 'Sugarbush', region: 'east', lat: 44.1358, lon: -72.8957, elev: 1244, ikon: true },
  { name: 'Snowshoe', region: 'east', lat: 38.4098, lon: -79.9962, elev: 1482, ikon: true },
  { name: 'Killington', region: 'east', lat: 43.6045, lon: -72.8201, elev: 1293, ikon: false },
  // Canada
  { name: 'Revelstoke', region: 'canada', lat: 51.0577, lon: -118.1641, elev: 2225, ikon: true },
  { name: 'Lake Louise', region: 'canada', lat: 51.4254, lon: -116.1773, elev: 2637, ikon: true },
  { name: 'Sunshine Village', region: 'canada', lat: 51.0782, lon: -115.7766, elev: 2730, ikon: true },
  { name: 'Sun Peaks', region: 'canada', lat: 50.8826, lon: -119.8843, elev: 2080, ikon: true },
  { name: 'Red Mountain', region: 'canada', lat: 49.1043, lon: -117.8465, elev: 2075, ikon: true },
  { name: 'Tremblant', region: 'canada', lat: 46.2092, lon: -74.5855, elev: 875, ikon: true },
  { name: 'Whistler', region: 'canada', lat: 50.1163, lon: -122.9574, elev: 2284, ikon: false },
  // Japan
  { name: 'Niseko', region: 'japan', lat: 42.8628, lon: 140.6989, elev: 1200, ikon: true },
  { name: 'Lotte Arai', region: 'japan', lat: 36.9333, lon: 138.2167, elev: 1280, ikon: true },
  { name: 'Hakuba', region: 'japan', lat: 36.6983, lon: 137.8322, elev: 1831, ikon: false },
  { name: 'Myoko Kogen', region: 'japan', lat: 36.8667, lon: 138.8500, elev: 1500, ikon: false },
  { name: 'Furano', region: 'japan', lat: 43.3403, lon: 142.3839, elev: 1074, ikon: false },
  // Alps
  { name: 'Chamonix', region: 'alps', lat: 45.9237, lon: 6.8694, elev: 3842, ikon: true },
  { name: 'Zermatt', region: 'alps', lat: 46.0207, lon: 7.7491, elev: 3883, ikon: true },
  { name: 'Kitzbühel', region: 'alps', lat: 47.4492, lon: 12.3912, elev: 2000, ikon: true },
  { name: 'Ischgl', region: 'alps', lat: 47.0139, lon: 10.2942, elev: 2872, ikon: true },
  { name: 'Dolomiti Superski', region: 'alps', lat: 46.5369, lon: 11.8478, elev: 2550, ikon: true },
  { name: 'St. Anton', region: 'alps', lat: 47.1273, lon: 10.2683, elev: 2811, ikon: false },
  { name: 'Verbier', region: 'alps', lat: 46.0968, lon: 7.2284, elev: 3330, ikon: false },
  // Southern Hemisphere
  { name: 'Thredbo', region: 'southern', lat: -36.5047, lon: 148.3077, elev: 2037, ikon: true },
  { name: 'Mt. Buller', region: 'southern', lat: -37.1457, lon: 146.4394, elev: 1805, ikon: true },
  { name: 'Coronet Peak', region: 'southern', lat: -45.0847, lon: 168.7282, elev: 1649, ikon: true },
  { name: 'The Remarkables', region: 'southern', lat: -45.0500, lon: 168.8167, elev: 1943, ikon: true },
  { name: 'Valle Nevado', region: 'southern', lat: -33.3578, lon: -70.2564, elev: 3670, ikon: true },
];

let activeRegion = 'all';
let resortData = {};

function filterRegion(region, btn) {
  activeRegion = region;
  document.querySelectorAll('.region-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderResorts();
}

const WEATHER_ICONS = { 0:'☀️',1:'🌤️',2:'⛅',3:'☁️',45:'🌫️',48:'🌫️',51:'🌦️',53:'🌦️',55:'🌧️',56:'🌨️',57:'🌨️',61:'🌧️',63:'🌧️',65:'🌧️',66:'🌨️',67:'🌨️',71:'🌨️',73:'🌨️',75:'❄️',77:'🌨️',80:'🌦️',81:'🌧️',82:'⛈️',85:'🌨️',86:'❄️',95:'⛈️',96:'⛈️',99:'⛈️' };

async function fetchResort(resort) {
  // Fetch from multiple models in parallel
  const baseParams = `latitude=${resort.lat}&longitude=${resort.lon}&elevation=${resort.elev}&daily=snowfall_sum,temperature_2m_max,temperature_2m_min,weather_code,precipitation_sum&timezone=auto&forecast_days=10`;
  const models = [
    { name: 'Best Match', url: `https://api.open-meteo.com/v1/forecast?${baseParams}&current=temperature_2m,snowfall,weather_code,wind_speed_10m&hourly=snow_depth` },
    { name: 'ECMWF', url: `https://api.open-meteo.com/v1/ecmwf?${baseParams}` },
    { name: 'GFS', url: `https://api.open-meteo.com/v1/gfs?${baseParams}` },
  ];
  
  try {
    const responses = await Promise.all(models.map(m => fetch(m.url).then(r => r.json()).catch(() => null)));
    const data = responses[0]; // Best Match as primary
    if (!data || !data.daily) return;
    
    const daily = data.daily;
    const hourly = data.hourly || {};
    const current = data.current || {};
    
    // Current snow depth
    const snowDepths = (hourly.snow_depth || []).filter(v => v !== null);
    const currentDepth = snowDepths.length > 0 ? snowDepths[snowDepths.length - 1] : 0;
    const baseDepthIn = Math.round(currentDepth / 2.54);
    
    // Primary model totals
    const new24h = Math.round((daily.snowfall_sum[0] || 0) / 2.54 * 10) / 10;
    const new48h = Math.round(((daily.snowfall_sum[0] || 0) + (daily.snowfall_sum[1] || 0)) / 2.54 * 10) / 10;
    const snow72h = Math.round(((daily.snowfall_sum[0]||0) + (daily.snowfall_sum[1]||0) + (daily.snowfall_sum[2]||0)) / 2.54 * 10) / 10;
    const snow10d = Math.round(daily.snowfall_sum.reduce((a,b) => a + (b||0), 0) / 2.54 * 10) / 10;
    
    const tempF = current.temperature_2m ? Math.round(current.temperature_2m * 9/5 + 32) : '--';
    const windMph = current.wind_speed_10m ? Math.round(current.wind_speed_10m * 0.621) : '--';
    const isPowder = new24h >= 6;
    
    // Model comparison for 72h and 10d snowfall
    const modelComparison = [];
    models.forEach((m, i) => {
      const d = responses[i];
      if (!d || !d.daily || !d.daily.snowfall_sum) return;
      const s72 = Math.round(((d.daily.snowfall_sum[0]||0) + (d.daily.snowfall_sum[1]||0) + (d.daily.snowfall_sum[2]||0)) / 2.54 * 10) / 10;
      const s10 = Math.round(d.daily.snowfall_sum.reduce((a,b) => a + (b||0), 0) / 2.54 * 10) / 10;
      modelComparison.push({ name: m.name, snow72h: s72, snow10d: s10 });
    });
    
    // Forecast days (from primary model)
    const forecast = [];
    const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    for (let i = 0; i < Math.min(10, daily.time.length); i++) {
      const d = new Date(daily.time[i]);
      const snowIn = Math.round((daily.snowfall_sum[i]||0) / 2.54 * 10) / 10;
      forecast.push({
        name: i === 0 ? 'Today' : i === 1 ? 'Tmrw' : dayNames[d.getDay()],
        icon: WEATHER_ICONS[daily.weather_code[i]] || '🌤️',
        snow: snowIn,
        high: Math.round(daily.temperature_2m_max[i] * 9/5 + 32),
        low: Math.round(daily.temperature_2m_min[i] * 9/5 + 32),
        isPowder: snowIn >= 6
      });
    }
    
    const month = new Date().getMonth();
    const isOpen = (month >= 10 || month <= 3) || resort.elev > 2500;
    
    resortData[resort.name] = {
      ...resort,
      baseDepth: baseDepthIn,
      new24h, new48h, snow72h, snow10d,
      tempF, windMph,
      isPowder, isOpen,
      forecast, modelComparison,
      weatherCode: current.weather_code,
      icon: WEATHER_ICONS[current.weather_code] || '🌤️'
    };
  } catch(e) {
    console.error('Error fetching', resort.name, e);
  }
}

function renderResorts() {
  const grid = document.getElementById('resortGrid');
  const filtered = Object.values(resortData).filter(r => activeRegion === 'all' || r.region === activeRegion || (activeRegion === 'ikon' && r.ikon));
  
  if (filtered.length === 0) {
    grid.innerHTML = '<div class="loading">No data yet...</div>';
    return;
  }
  
  // Sort: powder days first, then by 24h snowfall
  filtered.sort((a,b) => (b.isPowder - a.isPowder) || (b.new24h - a.new24h));
  
  grid.innerHTML = filtered.map(r => `
    <div class="resort-card ${r.isPowder ? 'powder' : ''}">
      <div class="resort-header">
        <div>
          <div class="resort-name">${r.isPowder ? '🤩 ' : ''}${r.name}</div>
          <div class="resort-region">${r.region.toUpperCase()} ${r.ikon ? '• Ikon Pass ✅' : ''} • ${Math.round(r.elev * 3.281)}ft</div>
        </div>
        <span class="resort-status ${r.isOpen ? 'open' : 'closed'}">${r.isOpen ? '● Open' : '● Closed'}</span>
      </div>
      <div class="resort-snow">
        <div class="snow-stat">
          <div class="snow-stat-value ${r.new24h >= 6 ? 'powder-num' : ''}">${r.new24h}"</div>
          <div class="snow-stat-label">24h Snow</div>
        </div>
        <div class="snow-stat">
          <div class="snow-stat-value">${r.new48h}"</div>
          <div class="snow-stat-label">48h Snow</div>
        </div>
        <div class="snow-stat">
          <div class="snow-stat-value">${r.baseDepth}"</div>
          <div class="snow-stat-label">Base Depth</div>
        </div>
      </div>
      <div class="resort-details">
        <div class="resort-detail"><span class="resort-detail-label">Temp</span><span class="resort-detail-value">${r.tempF}°F ${r.icon}</span></div>
        <div class="resort-detail"><span class="resort-detail-label">Wind</span><span class="resort-detail-value">${r.windMph} mph</span></div>
        <div class="resort-detail"><span class="resort-detail-label">72h Snow</span><span class="resort-detail-value">${r.snow72h}"</span></div>
        <div class="resort-detail"><span class="resort-detail-label">10-Day Total</span><span class="resort-detail-value">${r.snow10d}"</span></div>
      </div>
      <div class="resort-forecast">
        <div class="forecast-title">10-Day Forecast</div>
        <div class="forecast-days">
          ${r.forecast.map(d => `
            <div class="forecast-day ${d.isPowder ? 'powder-day' : ''}">
              <div class="forecast-day-name">${d.name}</div>
              <div class="forecast-day-icon">${d.icon}</div>
              <div class="forecast-day-snow">${d.snow > 0 ? d.snow + '"' : '-'}</div>
              <div class="forecast-day-temp">${d.high}°/${d.low}°</div>
            </div>
          `).join('')}
        </div>
      </div>
      ${r.modelComparison && r.modelComparison.length > 1 ? `
      <div class="resort-models">
        <div class="forecast-title">Model Comparison</div>
        <div class="model-grid">
          <div class="model-header"><span></span><span>72h</span><span>10-Day</span></div>
          ${r.modelComparison.map(m => `
            <div class="model-row">
              <span class="model-name">${m.name}</span>
              <span class="model-val ${m.snow72h >= 6 ? 'hot' : ''}">${m.snow72h}"</span>
              <span class="model-val ${m.snow10d >= 12 ? 'hot' : ''}">${m.snow10d}"</span>
            </div>
          `).join('')}
          <div class="model-row model-spread">
            <span class="model-name">Spread</span>
            <span class="model-val">±${(Math.max(...r.modelComparison.map(m=>m.snow72h)) - Math.min(...r.modelComparison.map(m=>m.snow72h))).toFixed(1)}"</span>
            <span class="model-val">±${(Math.max(...r.modelComparison.map(m=>m.snow10d)) - Math.min(...r.modelComparison.map(m=>m.snow10d))).toFixed(1)}"</span>
          </div>
        </div>
      </div>` : ''}
    </div>
  `).join('');
  
  // Powder alert
  const powderResorts = filtered.filter(r => r.isPowder);
  const alert = document.getElementById('powderAlert');
  if (powderResorts.length > 0) {
    alert.classList.add('show');
    document.getElementById('alertTitle').textContent = '🚨 POWDER ALERT!';
    document.getElementById('alertText').textContent = powderResorts.map(r => r.name + ': ' + r.new24h + '"').join(' • ');
  }
  
  // Powder chaser
  const bigStorms = Object.values(resortData).filter(r => r.snow10d >= 12).sort((a,b) => b.snow10d - a.snow10d);
  const chaser = document.getElementById('powderChaser');
  if (bigStorms.length > 0) {
    chaser.innerHTML = bigStorms.map(r => `
      <div class="resort-card powder">
        <div class="resort-header">
          <div>
            <div class="resort-name">🏔️ ${r.name}</div>
            <div class="resort-region">${r.region.toUpperCase()} • ${Math.round(r.elev * 3.281)}ft</div>
          </div>
          <span class="resort-status open">${r.snow10d}" in 10 days</span>
        </div>
        <div class="resort-snow">
          <div class="snow-stat"><div class="snow-stat-value powder-num">${r.new24h}"</div><div class="snow-stat-label">24h</div></div>
          <div class="snow-stat"><div class="snow-stat-value powder-num">${r.snow72h}"</div><div class="snow-stat-label">72h</div></div>
          <div class="snow-stat"><div class="snow-stat-value powder-num">${r.snow10d}"</div><div class="snow-stat-label">10-Day</div></div>
        </div>
        <div class="resort-forecast">
          <div class="forecast-title">Storm Timeline</div>
          <div class="forecast-days">
            ${r.forecast.map(d => `
              <div class="forecast-day ${d.isPowder ? 'powder-day' : ''}">
                <div class="forecast-day-name">${d.name}</div>
                <div class="forecast-day-icon">${d.icon}</div>
                <div class="forecast-day-snow">${d.snow > 0 ? d.snow + '"' : '-'}</div>
                <div class="forecast-day-temp">${d.high}°/${d.low}°</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');
  } else {
    chaser.innerHTML = '<div class="loading">No 12"+ storms in the next 10 days — check back soon ❄️</div>';
  }
}

// Load all resorts
async function loadAll() {
  await Promise.all(RESORTS.map(r => fetchResort(r)));
  renderResorts();
}

loadAll();
// Refresh every 30 min
setInterval(loadAll, 30 * 60 * 1000);

// AI Powder Analyst
async function getSpotifyToken() {
  // Reuse the server-side token fetching for GitHub AI
  try {
    const res = await fetch('/api/spotify/token');
    return res.ok;
  } catch(e) { return false; }
}

function buildSnowContext() {
  var lines = [];
  Object.values(resortData).forEach(function(r) {
    lines.push(r.name + ' (' + r.region.toUpperCase() + ', ' + Math.round(r.elev * 3.281) + 'ft):');
    lines.push('  Current: ' + r.tempF + '°F, wind ' + r.windMph + 'mph, ' + r.icon);
    lines.push('  Snow: 24h=' + r.new24h + '", 48h=' + r.new48h + '", 72h=' + r.snow72h + '", 10d=' + r.snow10d + '", base=' + r.baseDepth + '"');
    lines.push('  Forecast: ' + r.forecast.map(function(d){ return d.name + ':' + d.snow + '"/' + d.high + '°/' + d.icon; }).join(' | '));
    if (r.ikon) lines.push('  Ikon Pass ✅');
  });
  return lines.join('\n');
}

async function askPowder(question) {
  if (!question || !question.trim()) return;
  var el = document.getElementById('aiAnalysis');
  el.innerHTML = '<div class="loading">🧠 Analyzing conditions...</div>';
  
  var ghToken = localStorage.getItem('gh_token');
  if (!ghToken) {
    // Try to get from server
    try {
      var res = await fetch('/api/spotify/token');
      var data = await res.json();
      // We need a GitHub token, not Spotify - check localStorage
    } catch(e) {}
  }
  
  if (!ghToken) {
    ghToken = prompt('Enter your GitHub token (with models scope) for AI analysis:');
    if (ghToken) localStorage.setItem('gh_token', ghToken);
    else { el.innerHTML = '<div class="loading">Need a GitHub token for AI analysis</div>'; return; }
  }
  
  var snowData = buildSnowContext();
  var sysPrompt = 'You are an expert ski forecaster and powder chaser analyst for Casa Cameron. You have deep knowledge of PNW skiing, backcountry conditions, snow science, and worldwide powder destinations. Cameron rides with an Ikon Pass and is based in the PNW.\n\nYou have access to LIVE weather data from multiple resorts AND a live NOAA GOES-West satellite image showing current cloud cover, storm systems, and atmospheric patterns over the Pacific Northwest and Western US.\n\nAnalyze BOTH the satellite imagery AND the numerical data together. Identify storm systems in the image, estimate their speed and direction, and correlate with the forecast data to give precise timing predictions.\n\nUse specific numbers, dates, times, and comparisons. Format with markdown headers, bullet points, and bold for key insights.\n\nLIVE RESORT DATA:\n' + snowData;

  // Build message with satellite image + text
  var satUrl = document.getElementById('satImage') ? document.getElementById('satImage').src.split('?')[0] : 'https://cdn.star.nesdis.noaa.gov/GOES18/ABI/SECTOR/pnw/GEOCOLOR/1200x1200.jpg';
  // Also get water vapor for storm tracking
  var wvUrl = 'https://cdn.star.nesdis.noaa.gov/GOES18/ABI/SECTOR/wus/09/1200x1200.jpg';
  
  var userContent = [
    { type: 'text', text: question + '\n\nAnalyze these live satellite images alongside the weather data. The first is GeoColor (visible/IR), the second is Water Vapor (shows moisture plumes and atmospheric rivers). Identify storm speed, direction, and precise timing for each resort.' },
    { type: 'image_url', image_url: { url: satUrl } },
    { type: 'image_url', image_url: { url: wvUrl } }
  ];

  try {
    var response = await fetch('https://models.inference.ai.azure.com/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + ghToken },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: sysPrompt },
          { role: 'user', content: userContent }
        ],
        max_tokens: 1500
      })
    });
    var result = await response.json();
    if (result.error) {
      el.innerHTML = '<div class="loading">⚠️ ' + (result.error.message || 'API error') + '</div>';
      return;
    }
    var reply = result.choices[0].message.content;
    // Convert markdown to HTML
    reply = reply.replace(/### (.+)/g, '<h3>$1</h3>');
    reply = reply.replace(/## (.+)/g, '<h3>$1</h3>');
    reply = reply.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    reply = reply.replace(/`(.+?)`/g, '<code>$1</code>');
    reply = reply.replace(/^- (.+)/gm, '<li>$1</li>');
    reply = reply.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');
    reply = reply.replace(/\n\n/g, '<br><br>');
    reply = reply.replace(/\n/g, '<br>');
    el.innerHTML = reply;
  } catch(e) {
    el.innerHTML = '<div class="loading">⚠️ ' + e.message + '</div>';
  }
}

// Auto-run analysis after data loads
async function autoAnalysis() {
  if (Object.keys(resortData).length === 0) return;
  askPowder('Give me a quick overview: What storms are hitting this week? Rank the top 3 resorts to ride this week. Any powder alerts? Keep it punchy and actionable.');
}
// Run after initial load completes
setTimeout(autoAnalysis, 8000);

// Satellite viewer
var satSector = 'pnw';
var satBand = 'GEOCOLOR';

function switchSat(sector, btn) {
  satSector = sector;
  btn.parentElement.querySelectorAll('.region-tab').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  refreshSat();
}

function switchBand(band, btn) {
  satBand = band;
  btn.parentElement.querySelectorAll('.sat-band').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  refreshSat();
}

function refreshSat() {
  var sectorNames = { pnw: 'Pacific NW', psw: 'Pacific SW', nr: 'N. Rockies', sr: 'S. Rockies', wus: 'West US', conus: 'Full US' };
  var bandNames = { GEOCOLOR: 'GeoColor', '09': 'Water Vapor', '13': 'Infrared', '02': 'Visible' };
  var img = document.getElementById('satImage');
  img.src = 'https://cdn.star.nesdis.noaa.gov/GOES18/ABI/SECTOR/' + satSector + '/' + satBand + '/1200x1200.jpg?' + Date.now();
  document.getElementById('satLabel').textContent = (sectorNames[satSector] || satSector) + ' • ' + (bandNames[satBand] || satBand);
}

// Auto-refresh satellite every 5 min
setInterval(refreshSat, 5 * 60 * 1000);
