# 🏔️ Powder Agent

A ski/snowboarding weather dashboard that tracks real-time snow conditions across 60+ resorts worldwide. Features live NOAA satellite imagery, multi-model weather forecasts, and AI-powered powder chasing analysis.

## Features

- **Live Snow Reports**: Real-time snowfall data from Open-Meteo API covering North America, Europe, Japan, and beyond
- **Multi-Model Forecasts**: Aggregates Best Match, ECMWF, and GFS models for 72h and 10-day snowfall predictions
- **Powder Alerts**: Automatic notifications when 6"+ of snow is falling within 24 hours
- **Powder Chaser**: Identifies resorts with 12"+ snowfall potential in the next 10 days
- **AI Analyst**: GPT-4o-powered analysis of satellite imagery + weather data for precise storm timing
- **NOAA Satellite Viewer**: Live GOES-18 satellite feeds (GeoColor, Water Vapor, Infrared, Visible bands)
- **Regional Filtering**: Quick access to PNW, California, Colorado, East Coast, Japan, Alps, and more
- **Ikon Pass Integration**: Highlights resorts included in Ikon Pass

## Tech Stack

- **Frontend**: Vanilla HTML/CSS/JavaScript (no frameworks)
- **Data**: Open-Meteo API (free weather forecasts), NOAA GOES-18 satellite
- **AI**: GitHub Models API (GPT-4o for analysis)
- **Hosting**: Static site compatible with any web server

## Resorts Covered

**60+ resorts** including:
- **PNW**: Snoqualmie, Crystal Mountain, Mt. Baker, Stevens Pass, Mt. Bachelor
- **California**: Mammoth Mountain, Palisades Tahoe, Big Bear, June Mountain
- **Colorado**: Steamboat, Winter Park, Copper Mountain, Aspen Snowmass
- **Rockies**: Jackson Hole, Big Sky, Snowbird, Alta, Sun Valley
- **East Coast**: Stratton, Sugarbush, Snowshoe, Killington
- **Canada**: Revelstoke, Lake Louise, Whistler, Sun Peaks
- **Japan**: Niseko, Hakuba, Myoko, Furano
- **Alps**: Chamonix, Zermatt, St. Anton, Verbier
- **Southern Hemisphere**: Thredbo, Coronet Peak, The Remarkables

## Usage

### Standalone (No Backend Required)

1. Open `src/index.html` in a web browser
2. View live snow conditions across all regions
3. Click region tabs to filter by geography or Ikon Pass availability
4. For AI analysis, enter your GitHub token (with Models scope) when prompted

### Integrated into Casa Cameron WebUI

Place the `src/` files in your web server directory and link from your main dashboard:

```html
<a href="/powder/">🏔️ Powder Report</a>
```

## API Keys

### GitHub Models API (Optional - for AI Analysis)

To enable AI-powered powder analysis:

1. Get a GitHub token with "github_models" scope at https://github.com/settings/tokens
2. Token is stored locally in browser localStorage (not sent to server)
3. Used for GPT-4o analysis of satellite imagery + weather data

The app works fine without this — all resort data and satellite imagery load without authentication.

## Configuration

Edit `src/app.js` to customize:

- **RESORTS array**: Add/remove resorts and regions
- **Refresh interval**: Default is 30 minutes (`setInterval(loadAll, 30 * 60 * 1000)`)
- **Powder threshold**: Default is 6" in 24 hours (`isPowder = new24h >= 6`)
- **Big storm threshold**: Default is 12" in 10 days (`r.snow10d >= 12`)

## Performance

- **Concurrent API calls**: 60 resorts × 3 weather models = 180 parallel requests
- **Open-Meteo free tier**: Supports up to 10,000 API calls/day
- **Typical load time**: 5-8 seconds for all resort data
- **Satellite refresh**: Every 5 minutes automatically

## License

Part of Casa Cameron smart home system.

## Data Sources

- **Weather**: [Open-Meteo API](https://open-meteo.com) (free, no API key required)
- **Satellites**: [NOAA GOES-18](https://www.ncei.noaa.gov/products/geostationary-operational-environmental-satellites)
- **AI**: GitHub Models API (GPT-4o via Azure)
