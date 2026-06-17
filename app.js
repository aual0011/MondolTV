// ===== FIFA World Cup 2026 Live TV — App Logic =====
// All match data from official FIFA website (Bangladesh Standard Time UTC+6)

// --- Stream Configuration ---
const CHANNELS = {
  main: {
    name: 'T Sports HD',
    // Base64 Obfuscated to deter view-source scraping
    url: 'aHR0cDovLzIwMy45OS4xNDUuMTI6ODA4MC9UU3BvcnRzLTEvaW5kZXgubTN1OA==',
    quality: 'HD',
    qualityClass: 'hd',
    icon: 'TS'
  },
  '4k': {
    name: 'World Cup 4K Ultra HD',
    // Base64 Obfuscated to deter view-source scraping
    url: 'aHR0cDovLzIwMy4xOC4xNTkuMTgwL0pvc2g0Sy9pbmRleC5tM3U4',
    quality: '4K UHD',
    qualityClass: 'uhd',
    icon: '4K'
  },
  demo: {
    name: 'Demo Test Stream',
    // Base64 Obfuscated to deter view-source scraping
    url: 'aHR0cHM6Ly90ZXN0LXN0cmVhbXMubXV4LmRldi94MzZ4aHp6L3gzNnhoenoubTN1OA==',
    quality: 'SD Test',
    qualityClass: 'hd',
    icon: 'DEMO'
  }
};

// --- Team Full Names Mapping ---
const TEAM_NAMES = {
  MEX: { name: 'Mexico', flag: '🇲🇽' },
  RSA: { name: 'South Africa', flag: '🇿🇦' },
  KOR: { name: 'Korea Republic', flag: '🇰🇷' },
  CZE: { name: 'Czechia', flag: '🇨🇿' },
  CAN: { name: 'Canada', flag: '🇨🇦' },
  BIH: { name: 'Bosnia & Herzegovina', flag: '🇧🇦' },
  USA: { name: 'USA', flag: '🇺🇸' },
  PAR: { name: 'Paraguay', flag: '🇵🇾' },
  QAT: { name: 'Qatar', flag: '🇶🇦' },
  SUI: { name: 'Switzerland', flag: '🇨🇭' },
  BRA: { name: 'Brazil', flag: '🇧🇷' },
  MAR: { name: 'Morocco', flag: '🇲🇦' },
  HAI: { name: 'Haiti', flag: '🇭🇹' },
  SCO: { name: 'Scotland', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
  AUS: { name: 'Australia', flag: '🇦🇺' },
  TUR: { name: 'Türkiye', flag: '🇹🇷' },
  GER: { name: 'Germany', flag: '🇩🇪' },
  CUW: { name: 'Curaçao', flag: '🇨🇼' },
  NED: { name: 'Netherlands', flag: '🇳🇱' },
  JPN: { name: 'Japan', flag: '🇯🇵' },
  CIV: { name: "Côte d'Ivoire", flag: '🇨🇮' },
  ECU: { name: 'Ecuador', flag: '🇪🇨' },
  SWE: { name: 'Sweden', flag: '🇸🇪' },
  TUN: { name: 'Tunisia', flag: '🇹🇳' },
  ESP: { name: 'Spain', flag: '🇪🇸' },
  CPV: { name: 'Cape Verde', flag: '🇨🇻' },
  BEL: { name: 'Belgium', flag: '🇧🇪' },
  EGY: { name: 'Egypt', flag: '🇪🇬' },
  KSA: { name: 'Saudi Arabia', flag: '🇸🇦' },
  URU: { name: 'Uruguay', flag: '🇺🇾' },
  IRN: { name: 'Iran', flag: '🇮🇷' },
  NZL: { name: 'New Zealand', flag: '🇳🇿' },
  FRA: { name: 'France', flag: '🇫🇷' },
  SEN: { name: 'Senegal', flag: '🇸🇳' },
  IRQ: { name: 'Iraq', flag: '🇮🇶' },
  NOR: { name: 'Norway', flag: '🇳🇴' },
  ARG: { name: 'Argentina', flag: '🇦🇷' },
  ALG: { name: 'Algeria', flag: '🇩🇿' },
  AUT: { name: 'Austria', flag: '🇦🇹' },
  JOR: { name: 'Jordan', flag: '🇯🇴' },
  POR: { name: 'Portugal', flag: '🇵🇹' },
  COD: { name: 'Congo DR', flag: '🇨🇩' },
  ENG: { name: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  CRO: { name: 'Croatia', flag: '🇭🇷' },
  GHA: { name: 'Ghana', flag: '🇬🇭' },
  PAN: { name: 'Panama', flag: '🇵🇦' },
  UZB: { name: 'Uzbekistan', flag: '🇺🇿' },
  COL: { name: 'Colombia', flag: '🇨🇴' }
};

// --- Bangladesh Broadcasters ---
const BD_BROADCASTERS = ['BTV NEWS', 'Toffee', 'T Sports', 'FIFA+'];

// --- Complete Match Data (104 matches, all times in BST/UTC+6) ---
// Data extracted from: fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/scores-fixtures?country=BD

// --- Predefined Correct Timezones for Completed Matches (BD Time / GMT+6) ---
const COMPLETED_KICKOFF_TIMES = {
  "MEX-RSA": "05:00", "KOR-CZE": "01:00", "CAN-BIH": "04:00", "USA-PAR": "02:00",
  "QAT-SUI": "22:00", "BRA-MAR": "01:00", "HAI-SCO": "04:00", "AUS-TUR": "05:00",
  "GER-CUW": "01:00", "NED-JPN": "04:00", "CIV-ECU": "05:00", "SWE-TUN": "22:00",
  "ESP-CPV": "01:00", "BEL-EGY": "04:00", "KSA-URU": "05:00", "IRN-NZL": "22:00",
  "FRA-SEN": "01:00", "IRQ-NOR": "04:00", "ARG-ALG": "07:00", "AUT-JOR": "10:00"
};

const MONTH_MAP = {
  January: '01', February: '02', March: '03', April: '04', May: '05', June: '06',
  July: '07', August: '08', September: '09', October: '10', November: '11', December: '12'
};

function parseDateToISO(dateText) {
  if (!dateText) return '';
  const parts = dateText.split(' ');
  if (parts.length < 4) return '';
  const day = parts[1].padStart(2, '0');
  const month = MONTH_MAP[parts[2]];
  const year = parts[3];
  return `${year}-${month}-${day}`;
}

let ALL_MATCHES = [];

async function fetchAndParseMatches() {
  const response = await fetch('/data.txt');
  const html = await response.text();
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  // Select all date headers and match cards in document order
  const elements = doc.querySelectorAll('[class*="matches-container_title__"], [class*="match-row_matchRowContainer__"]');
  
  let currentDateText = '';
  const matches = [];

  elements.forEach((el) => {
    // Check if it is a date header
    const isDateHeader = el.className.includes('matches-container_title__');
    
    if (isDateHeader) {
      currentDateText = el.textContent.trim();
    } else {
      // It is a match card
      const matchIndex = matches.length;
      const id = matchIndex + 1;

      // Extract Team Abbrs
      const abbrSpans = el.querySelectorAll('[class*="team-abbreviations_container__"] span');
      const team1 = abbrSpans[0] ? abbrSpans[0].textContent.trim() : '';
      const team2 = abbrSpans[1] ? abbrSpans[1].textContent.trim() : '';

      // Extract Team Names
      const nameSpans = el.querySelectorAll('.d-none.d-md-block');
      const names = [];
      nameSpans.forEach(span => {
        const txt = span.textContent.trim();
        if (txt !== '·' && txt !== '') {
          names.push(txt);
        }
      });
      const team1Name = names[0] || team1;
      const team2Name = names[1] || team2;

      // Extract Scores
      const scoreSpans = el.querySelectorAll('[class*="match-row_score__"]');
      const score1 = scoreSpans[0] ? parseInt(scoreSpans[0].textContent.trim(), 10) : null;
      const score2 = scoreSpans[1] ? parseInt(scoreSpans[1].textContent.trim(), 10) : null;

      // Extract Status & Time
      let status = 'Scheduled';
      let time = '';

      if (el.innerHTML.includes('match-row_fullTime__') || el.innerHTML.includes('>FT<')) {
        status = 'FT';
      } else if (el.innerHTML.includes('match-row_live__') || el.innerHTML.includes('>LIVE<') || el.innerHTML.includes('live-badge')) {
        status = 'Live';
      }

      // Check for completed times mapping or upcoming time
      const pairingKey = `${team1}-${team2}`;
      const revPairingKey = `${team2}-${team1}`;
      if (COMPLETED_KICKOFF_TIMES[pairingKey]) {
        time = COMPLETED_KICKOFF_TIMES[pairingKey];
      } else if (COMPLETED_KICKOFF_TIMES[revPairingKey]) {
        time = COMPLETED_KICKOFF_TIMES[revPairingKey];
      } else {
        const timeEl = el.querySelector('[class*="match-row_matchTime__"]');
        if (timeEl) {
          time = timeEl.textContent.trim();
        }
      }

      // Extract Stage & Group
      const bottomLabels = el.querySelectorAll('[class*="match-row_bottomLabel__"]');
      let stage = '';
      let group = null;
      if (bottomLabels.length > 0) {
        const label0 = bottomLabels[0].textContent.trim();
        const label1 = bottomLabels[1] ? bottomLabels[1].textContent.trim() : null;
        
        stage = label0;
        if (label1 && label1.startsWith('Group')) {
          group = label1;
        } else if (label0.startsWith('Group')) {
          group = label0;
          stage = 'First Stage';
        }
      }

      // Extract Stadium & City
      let stadium = '';
      let city = '';
      const scEl = el.querySelector('[class*="match-row_stadiumCityLabels__"]');
      if (scEl) {
        const spans = scEl.querySelectorAll('span');
        stadium = spans[0] ? spans[0].textContent.trim() : '';
        city = spans[1] ? spans[1].textContent.trim().replace(/^\(|\)$/g, '') : '';
      }

      // Extract Broadcaster IDs
      const imgs = el.querySelectorAll('img');
      const broadcasterIds = [];
      imgs.forEach(img => {
        const src = img.srcset || img.src;
        const m = src.match(/TvStationPhotos\/(\d+)\.png/);
        if (m) {
          const bid = m[1];
          if (!broadcasterIds.includes(bid)) {
            broadcasterIds.push(bid);
          }
        }
      });

      matches.push({
        id,
        dateText: currentDateText,
        date: parseDateToISO(currentDateText),
        time: time || '00:00',
        team1,
        team1Name,
        team2,
        team2Name,
        score1,
        score2,
        status,
        stage,
        group,
        stadium,
        city,
        broadcasterIds
      });
    }
  });

  ALL_MATCHES = matches;
  console.log("Parsed matches dynamically:", ALL_MATCHES.length);
}



// --- Broadcaster Info Mapping ---
const BROADCASTER_INFO = {
  '599': { name: 'T Sports', logo: 'https://extranets.fifa.com/TvStationPhotos/599.png' },
  '1017': { name: 'BTV National', logo: 'https://extranets.fifa.com/TvStationPhotos/1017.png' },
  '1018': { name: 'BTV News', logo: 'https://extranets.fifa.com/TvStationPhotos/1018.png' },
  '1025': { name: 'Somoy TV', logo: 'https://extranets.fifa.com/TvStationPhotos/1025.png' }
};

// --- DOM References ---
const video = document.getElementById('video-player');
const videoOverlay = document.getElementById('video-overlay');
const videoLoading = document.getElementById('video-loading');
const videoError = document.getElementById('video-error');
const videoErrorTitle = document.getElementById('video-error-title');
const videoErrorMessage = document.getElementById('video-error-message');
const playBtn = document.getElementById('play-btn');
const ctrlPlay = document.getElementById('ctrl-play');
const ctrlMute = document.getElementById('ctrl-mute');
const ctrlPip = document.getElementById('ctrl-pip');
const ctrlFullscreen = document.getElementById('ctrl-fullscreen');
const volumeSlider = document.getElementById('volume-slider');
const channelNameEl = document.getElementById('current-channel-name');
const qualityBadgeEl = document.getElementById('current-quality-badge');
const ctrlChannelLabel = document.getElementById('ctrl-channel-label');
const viewerCountEl = document.getElementById('viewer-count');
const clockDisplay = document.getElementById('clock-display');
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scroll-top');
const matchListContainer = document.getElementById('match-list-container');
const loader = document.getElementById('loader');

// --- State ---
let currentChannel = 'main';
let hls = null;
let isPlaying = false;
let isMuted = false;
let selectedDate = null; // null means 'today'
let retryCount = 0;
const MAX_RETRIES = 3;

// --- Search State & Handlers ---
let searchQuery = '';

function handleSearch(query) {
  searchQuery = query.trim().toLowerCase();
  const clearBtn = document.getElementById('clear-search-btn');
  if (clearBtn) {
    clearBtn.style.display = searchQuery ? 'flex' : 'none';
  }
  renderMatches();
}

function clearSearch() {
  searchQuery = '';
  const searchInput = document.getElementById('schedule-search');
  if (searchInput) {
    searchInput.value = '';
  }
  const clearBtn = document.getElementById('clear-search-btn');
  if (clearBtn) {
    clearBtn.style.display = 'none';
  }
  renderMatches();
}


// --- Initialize ---
document.addEventListener('DOMContentLoaded', async () => {
  startClock();
  simulateViewerCount();
  video.volume = 0.8;

  try {
    await fetchAndParseMatches();
    selectedDate = getTodayBST();
    renderDateNav();
    renderMatches();
    initHeroMascotInteraction();
  } catch (err) {
    console.error("Failed to load match data:", err);
  } finally {
    // Hide loader
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1000);
  }
});

// --- Time Helper (12-hour format with AM/PM) ---
function formatTime12h(timeStr) {
  if (!timeStr) return '';
  const parts = timeStr.split(':');
  if (parts.length < 2) return timeStr;
  let hour = parseInt(parts[0], 10);
  const min = parseInt(parts[1], 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12;
  hour = hour ? hour : 12;
  const minStr = min === 0 ? '' : `:${String(min).padStart(2, '0')}`;
  return `${hour}${minStr} ${ampm}`;
}

// --- Date Helpers (Bangladesh Standard Time = UTC+6) ---
function getTodayBST() {
  const now = new Date();
  const bst = new Date(now.getTime() + (6 * 60 + now.getTimezoneOffset()) * 60000);
  return formatDateKey(bst);
}

function formatDateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getDateOffset(dateStr, offset) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + offset);
  return formatDateKey(d);
}

function formatDateDisplay(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function getDateLabel(dateStr) {
  const today = getTodayBST();
  const yesterday = getDateOffset(today, -1);
  const tomorrow = getDateOffset(today, 1);
  if (dateStr === today) return 'Today';
  if (dateStr === yesterday) return 'Yesterday';
  if (dateStr === tomorrow) return 'Tomorrow';
  return null;
}

// --- Get Team Display ---
function getTeamDisplay(code) {
  if (TEAM_NAMES[code]) {
    return { name: TEAM_NAMES[code].name, flag: TEAM_NAMES[code].flag };
  }
  // Knockout stage placeholders
  return { name: code, flag: '🏳️' };
}

// --- Date Navigation ---
function renderDateNav() {
  const nav = document.getElementById('date-nav');
  if (!nav) return;

  const today = getTodayBST();
  const yesterday = getDateOffset(today, -1);
  const tomorrow = getDateOffset(today, 1);

  // Get all unique dates that have matches
  const matchDates = [...new Set(ALL_MATCHES.map(m => m.date))].sort();

  nav.innerHTML = `
    <div class="date-nav-scroll">
      <button class="date-btn ${selectedDate === yesterday ? 'active' : ''}" onclick="navigateDate('${yesterday}')">
        <span class="date-btn-label">Yesterday</span>
        <span class="date-btn-date">${formatShortDate(yesterday)}</span>
      </button>
      <button class="date-btn ${selectedDate === today ? 'active' : ''}" onclick="navigateDate('${today}')">
        <span class="date-btn-label">Today</span>
        <span class="date-btn-date">${formatShortDate(today)}</span>
      </button>
      <button class="date-btn ${selectedDate === tomorrow ? 'active' : ''}" onclick="navigateDate('${tomorrow}')">
        <span class="date-btn-label">Tomorrow</span>
        <span class="date-btn-date">${formatShortDate(tomorrow)}</span>
      </button>
      <div class="date-picker-wrapper">
        <input type="date" id="date-picker" class="date-picker-input" 
               value="${selectedDate}" 
               min="${matchDates[0]}" 
               max="${matchDates[matchDates.length - 1]}"
               onchange="navigateDate(this.value)">
        <button class="date-btn date-btn-calendar" onclick="document.getElementById('date-picker').showPicker()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <span class="date-btn-label">Pick Date</span>
        </button>
      </div>
    </div>
  `;
}

function formatShortDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

function navigateDate(dateStr) {
  selectedDate = dateStr;
  
  // Clear search on date navigation
  searchQuery = '';
  const searchInput = document.getElementById('schedule-search');
  if (searchInput) searchInput.value = '';
  const clearBtn = document.getElementById('clear-search-btn');
  if (clearBtn) clearBtn.style.display = 'none';

  renderDateNav();
  renderMatches();
}

// --- Render Matches ---
function renderMatches() {
  const container = matchListContainer;
  if (!container) return;

  let filteredMatches = [];
  const dateNavEl = document.getElementById('date-nav');

  if (searchQuery) {
    // Search across all matches
    filteredMatches = ALL_MATCHES.filter(m => {
      const t1 = getTeamDisplay(m.team1);
      const t2 = getTeamDisplay(m.team2);
      return (
        m.team1.toLowerCase().includes(searchQuery) ||
        m.team2.toLowerCase().includes(searchQuery) ||
        t1.name.toLowerCase().includes(searchQuery) ||
        t2.name.toLowerCase().includes(searchQuery) ||
        (m.stadium && m.stadium.toLowerCase().includes(searchQuery)) ||
        (m.city && m.city.toLowerCase().includes(searchQuery)) ||
        (m.group && m.group.toLowerCase().includes(searchQuery)) ||
        (m.stage && m.stage.toLowerCase().includes(searchQuery))
      );
    });

    if (dateNavEl) {
      dateNavEl.style.opacity = '0.5';
      dateNavEl.style.pointerEvents = 'none';
    }
  } else {
    // Show selected date matches
    filteredMatches = ALL_MATCHES.filter(m => m.date === selectedDate);
    if (dateNavEl) {
      dateNavEl.style.opacity = '1';
      dateNavEl.style.pointerEvents = 'auto';
    }
  }

  const dateDisplay = formatDateDisplay(selectedDate);
  const dateLabel = getDateLabel(selectedDate);

  if (filteredMatches.length === 0) {
    if (searchQuery) {
      container.innerHTML = `
        <div class="no-matches">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <h3>No matches match your search</h3>
          <p>Try searching for a different team, stadium, city or group.</p>
          <button class="btn-go-today" onclick="clearSearch()">Clear Search</button>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="no-matches">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" width="48" height="48">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M8 15s1.5 2 4 2 4-2 4-2"></path>
            <line x1="9" y1="9" x2="9.01" y2="9"></line>
            <line x1="15" y1="9" x2="15.01" y2="9"></line>
          </svg>
          <h3>No matches scheduled on this date</h3>
          <p>${dateDisplay}</p>
          <button class="btn-go-today" onclick="navigateDate('${getTodayBST()}')">Go to Today</button>
        </div>
      `;
    }
    return;
  }

  // Generate HTML
  let html = '';

  if (searchQuery) {
    html += `
      <div class="match-day-header">
        <h3 class="match-day-title">Search Results for <span class="match-day-label">"${searchQuery}"</span></h3>
        <span class="match-day-count">${filteredMatches.length} match${filteredMatches.length > 1 ? 'es' : ''} found</span>
      </div>
    `;
  } else {
    html += `
      <div class="match-day-header">
        <h3 class="match-day-title">${dateLabel ? `<span class="match-day-label">${dateLabel}</span> · ` : ''}${dateDisplay}</h3>
        <span class="match-day-count">${filteredMatches.length} match${filteredMatches.length > 1 ? 'es' : ''}</span>
      </div>
    `;
  }

  // Group matches
  if (searchQuery) {
    const groupedByDate = {};
    filteredMatches.forEach(m => {
      if (!groupedByDate[m.dateText]) groupedByDate[m.dateText] = [];
      groupedByDate[m.dateText].push(m);
    });

    for (const [dateText, dayMatches] of Object.entries(groupedByDate)) {
      html += `<div class="match-group-header">${dateText}</div>`;
      dayMatches.forEach(match => {
        html += renderSingleMatchCard(match);
      });
    }
  } else {
    const groupedByStage = {};
    filteredMatches.forEach(match => {
      const key = match.group || match.stage;
      if (!groupedByStage[key]) groupedByStage[key] = [];
      groupedByStage[key].push(match);
    });

    for (const [stage, stageMatches] of Object.entries(groupedByStage)) {
      html += `<div class="match-group-header">${stage} · ${stageMatches[0].stage}</div>`;
      stageMatches.forEach(match => {
        html += renderSingleMatchCard(match);
      });
    }
  }

  container.innerHTML = html;
}

function renderSingleMatchCard(match) {
  const t1 = getTeamDisplay(match.team1);
  const t2 = getTeamDisplay(match.team2);
  const isCompleted = match.status === 'FT';
  const isLive = match.status === 'Live';

  // Broadcaster logos
  let broadcastersHtml = '';
  if (match.broadcasterIds && match.broadcasterIds.length > 0) {
    match.broadcasterIds.forEach(id => {
      const info = BROADCASTER_INFO[id];
      if (info) {
        broadcastersHtml += `
          <img class="match-card-broadcaster-logo" 
               src="${info.logo}" 
               alt="${info.name}" 
               title="Watch live on ${info.name}">
        `;
      }
    });
  }

  // Flag images/emojis
  const t1FlagHtml = (match.team1 && !match.team1.startsWith('W') && !match.team1.startsWith('RU') && !match.team1.match(/^\d/))
    ? `<img class="flag-img" src="https://api.fifa.com/api/v3/picture/flags-sq-1/${match.team1}" alt="${t1.name}">`
    : `<span style="font-size: 1.5rem; line-height: 1;">🏳️</span>`;

  const t2FlagHtml = (match.team2 && !match.team2.startsWith('W') && !match.team2.startsWith('RU') && !match.team2.match(/^\d/))
    ? `<img class="flag-img" src="https://api.fifa.com/api/v3/picture/flags-sq-1/${match.team2}" alt="${t2.name}">`
    : `<span style="font-size: 1.5rem; line-height: 1;">🏳️</span>`;

  const statusClass = isCompleted ? 'finished' : isLive ? 'live' : 'scheduled';
  const statusLabel = isCompleted ? 'FINISHED' : isLive ? 'LIVE' : 'UPCOMING';

  let centerHtml = '';
  if (isCompleted) {
    centerHtml = `
      <div class="match-card-scores">
        <span class="match-card-score ${match.score1 > match.score2 ? 'winner' : 'loser'}">${match.score1}</span>
        <span class="match-card-score-divider">-</span>
        <span class="match-card-score ${match.score2 > match.score1 ? 'winner' : 'loser'}">${match.score2}</span>
      </div>
    `;
  } else if (isLive) {
    centerHtml = `
      <div class="match-card-scores" style="color: var(--color-live);">
        <span class="match-card-score">${match.score1 ?? 0}</span>
        <span class="match-card-score-divider">-</span>
        <span class="match-card-score">${match.score2 ?? 0}</span>
      </div>
    `;
  } else {
    centerHtml = `
      <div class="match-card-vs">VS</div>
    `;
  }

  return `
    <div class="premium-match-card ${isCompleted ? 'completed' : ''} ${isLive ? 'live-match' : ''}">
      <!-- Top Header -->
      <div class="match-card-header">
        <div class="match-card-badges">
          ${match.group ? `<span class="match-group-badge">${match.group}</span>` : `<span class="match-group-badge">${match.stage}</span>`}
          <span class="match-status-badge ${statusClass}">${statusLabel}</span>
        </div>
        <div class="match-card-time">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <span>${formatTime12h(match.time)}</span>
          <span class="tz-label">GMT+6</span>
        </div>
      </div>

      <!-- Teams Row -->
      <div class="match-card-teams">
        <div class="match-card-team team-left">
          <span class="team-name-text">${t1.name}</span>
          <span class="team-abbr-text">${match.team1}</span>
          ${t1FlagHtml}
        </div>

        <div class="match-card-center">
          ${centerHtml}
        </div>

        <div class="match-card-team team-right">
          ${t2FlagHtml}
          <span class="team-name-text">${t2.name}</span>
          <span class="team-abbr-text">${match.team2}</span>
        </div>
      </div>

      <!-- Footer (Venue & Broadcasters) -->
      <div class="match-card-footer">
        <div class="match-card-venue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <span class="match-card-venue-text">${match.stadium || 'TBD Stadium'}, ${match.city || 'TBD City'}</span>
        </div>
        ${broadcastersHtml ? `
          <div class="match-card-broadcasters">
            ${broadcastersHtml}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}



// --- HLS Player ---
function initPlayer(channelKey) {
  const channel = CHANNELS[channelKey];
  if (!channel) return;

  // Hide error overlay if shown
  if (videoError) videoError.classList.remove('active');
  retryCount = 0;

  // Decode the Base64 URL at runtime
  const rawUrl = atob(channel.url);
  let streamUrl = rawUrl;

  // Resolve Mixed Content issue: If served via HTTPS, proxy insecure HTTP streams
  const isHttps = location.protocol === 'https:';
  const isLocalStatic = location.hostname === 'localhost' || location.hostname === '127.0.0.1';

  if (isHttps && rawUrl.startsWith('http://')) {
    const base64Url = btoa(rawUrl);
    streamUrl = `/api/proxy?url=${base64Url}`;
  }

  if (hls) {
    hls.destroy();
    hls = null;
  }

  videoLoading.classList.add('active');

  if (Hls.isSupported()) {
    hls = new Hls({
      enableWorker: true,
      lowLatencyMode: true,
      backBufferLength: 90,
      maxBufferLength: 30,
      maxMaxBufferLength: 600,
      startFragPrefetch: true
    });

    hls.loadSource(streamUrl);
    hls.attachMedia(video);

    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      videoLoading.classList.remove('active');
      retryCount = 0;
      video.play().then(() => {
        isPlaying = true;
        updatePlayButton();
        videoOverlay.classList.add('hidden');
      }).catch((err) => {
        console.warn("Autoplay blocked or playback error:", err);
        videoLoading.classList.remove('active');
        videoOverlay.classList.remove('hidden');
      });
    });

    hls.on(Hls.Events.ERROR, (event, data) => {
      console.warn("HLS Error:", data);
      if (data.fatal) {
        switch (data.type) {
          case Hls.ErrorTypes.NETWORK_ERROR:
            if (retryCount < MAX_RETRIES) {
              retryCount++;
              console.log(`Network error encountered. Retrying (${retryCount}/${MAX_RETRIES})...`);
              hls.startLoad();
            } else {
              console.error("Max retries reached. Stream is offline or blocked.");
              hls.destroy();
              hls = null;
              
              let errorMsg = "The live stream could not be reached. The stream server may be offline, or your ISP/network may be blocking connection to this IP.";
              if (isHttps && rawUrl.startsWith('http://')) {
                errorMsg = "Mixed Content Blocked: You are browsing via HTTPS, but the stream is HTTP. ";
                if (!isLocalStatic) {
                  errorMsg += "The serverless proxy (/api/proxy) is not responding or returns a 404 (common if hosted on static hosts like GitHub Pages instead of Vercel). Try running on Vercel or locally over HTTP.";
                } else {
                  errorMsg += "A static file server cannot run the serverless proxy. Run the serverless function locally or browse via HTTP.";
                }
              }
              showError("Stream Connection Failed", errorMsg);
            }
            break;
          case Hls.ErrorTypes.MEDIA_ERROR:
            console.log("Media error encountered. Trying to recover...");
            hls.recoverMediaError();
            break;
          default:
            console.error("Fatal player error:", data.details);
            hls.destroy();
            hls = null;
            showError("Playback Error", `A fatal player error occurred: ${data.details}. Please try retrying or switch to a different channel.`);
            break;
        }
      }
    });
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    // Native HLS support (Safari/iOS)
    video.src = streamUrl;
    
    const onLoadedMetadata = () => {
      videoLoading.classList.remove('active');
      video.play().then(() => {
        isPlaying = true;
        updatePlayButton();
        videoOverlay.classList.add('hidden');
      }).catch((err) => {
        console.warn("Native playback error:", err);
        videoOverlay.classList.remove('hidden');
      });
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
    };

    const onNativeError = () => {
      let errorMsg = "Failed to load the stream. Native player error occurred. The stream might be offline or blocked by your network.";
      if (isHttps && rawUrl.startsWith('http://')) {
        errorMsg = "Mixed Content Error: Browsing via HTTPS, but the stream is HTTP. The browser blocked loading the unsecure stream natively.";
      }
      showError("Connection Failed", errorMsg);
      video.removeEventListener('error', onNativeError);
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('error', onNativeError);
  } else {
    videoLoading.classList.remove('active');
    showError("Player Not Supported", "Your browser does not support HLS playback (Hls.js or native HLS is required). Please try using Chrome, Edge, or Safari.");
  }
}

function showError(title, message) {
  if (videoErrorTitle) videoErrorTitle.textContent = title;
  if (videoErrorMessage) videoErrorMessage.textContent = message;
  if (videoLoading) videoLoading.classList.remove('active');
  if (videoOverlay) videoOverlay.classList.add('hidden');
  if (videoError) videoError.classList.add('active');
}

function retryStream() {
  initPlayer(currentChannel);
}

// --- Channel Switching ---
function switchChannel(channelKey) {
  if (channelKey === currentChannel && isPlaying) return;

  currentChannel = channelKey;
  const channel = CHANNELS[channelKey];

  channelNameEl.textContent = channel.name;
  ctrlChannelLabel.textContent = channel.name;
  qualityBadgeEl.textContent = channel.quality;
  qualityBadgeEl.className = `player-quality-badge ${channel.qualityClass}`;

  document.querySelectorAll('.channel-card').forEach(card => {
    card.classList.remove('active');
  });
  document.getElementById(`channel-${channelKey}`).classList.add('active');

  initPlayer(channelKey);
  document.getElementById('player-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// --- Play Button (Overlay) ---
playBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  initPlayer(currentChannel);
});

// --- Video Wrapper Click ---
document.getElementById('video-wrapper').addEventListener('click', () => {
  if (!isPlaying && !hls) return;
  togglePlay();
});

// --- Controls ---
ctrlPlay.addEventListener('click', () => {
  if (!hls && !video.src) {
    initPlayer(currentChannel);
    return;
  }
  togglePlay();
});

function togglePlay() {
  if (video.paused) {
    video.play();
    isPlaying = true;
    videoOverlay.classList.add('hidden');
  } else {
    video.pause();
    isPlaying = false;
    videoOverlay.classList.remove('hidden');
  }
  updatePlayButton();
}

function updatePlayButton() {
  const icon = isPlaying
    ? `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3" fill="currentColor"></polygon></svg>`;
  ctrlPlay.innerHTML = icon;
}

// Mute
ctrlMute.addEventListener('click', () => {
  isMuted = !isMuted;
  video.muted = isMuted;
  volumeSlider.value = isMuted ? 0 : video.volume * 100;
  updateMuteButton();
});

function updateMuteButton() {
  const icon = isMuted
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
  ctrlMute.innerHTML = icon;
}

volumeSlider.addEventListener('input', (e) => {
  const vol = e.target.value / 100;
  video.volume = vol;
  isMuted = vol === 0;
  video.muted = isMuted;
  updateMuteButton();
});

// PiP
ctrlPip.addEventListener('click', async () => {
  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
    } else {
      await video.requestPictureInPicture();
    }
  } catch (err) {
    console.warn('PiP not supported:', err);
  }
});

// Fullscreen
ctrlFullscreen.addEventListener('click', () => {
  const container = document.querySelector('.player-container');
  if (!container) return;

  const isFullscreen = 
    document.fullscreenElement || 
    document.webkitFullscreenElement || 
    document.mozFullScreenElement || 
    document.msFullscreenElement;

  if (!isFullscreen) {
    // Enter Fullscreen
    if (container.requestFullscreen) {
      container.requestFullscreen();
    } else if (container.webkitRequestFullscreen) {
      container.webkitRequestFullscreen();
    } else if (container.mozRequestFullScreen) {
      container.mozRequestFullScreen();
    } else if (container.msRequestFullscreen) {
      container.msRequestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      // Fallback for iOS (iPhone) which doesn't support requestFullscreen on standard divs
      video.webkitEnterFullscreen();
    } else if (video.requestFullscreen) {
      video.requestFullscreen();
    }
  } else {
    // Exit Fullscreen
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  }
});

document.getElementById('video-wrapper').addEventListener('dblclick', (e) => {
  e.preventDefault();
  ctrlFullscreen.click();
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT') return;
  switch (e.key.toLowerCase()) {
    case ' ':
    case 'k':
      e.preventDefault();
      if (hls || video.src) togglePlay();
      break;
    case 'f':
      e.preventDefault();
      ctrlFullscreen.click();
      break;
    case 'm':
      e.preventDefault();
      ctrlMute.click();
      break;
    case 'arrowup':
      e.preventDefault();
      video.volume = Math.min(1, video.volume + 0.1);
      volumeSlider.value = video.volume * 100;
      break;
    case 'arrowdown':
      e.preventDefault();
      video.volume = Math.max(0, video.volume - 0.1);
      volumeSlider.value = video.volume * 100;
      break;
    case '1':
      switchChannel('main');
      break;
    case '2':
      switchChannel('4k');
      break;
    case '3':
      switchChannel('demo');
      break;
    case 'arrowleft':
      e.preventDefault();
      navigateDate(getDateOffset(selectedDate, -1));
      break;
    case 'arrowright':
      e.preventDefault();
      navigateDate(getDateOffset(selectedDate, 1));
      break;
  }
});

// --- Clock ---
function startClock() {
  function update() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    clockDisplay.textContent = `${h}:${m}:${s} GMT+6`;
  }
  update();
  setInterval(update, 1000);
}

// --- Simulate Viewer Count ---
function simulateViewerCount() {
  function update() {
    const base = 12000 + Math.floor(Math.random() * 5000);
    viewerCountEl.textContent = base.toLocaleString();
  }
  update();
  setInterval(update, 8000);
}

// --- Scroll Events ---
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// --- Hero Mascot Interaction ---
function initHeroMascotInteraction() {
  const mascot = document.getElementById('hero-dev-mascot');
  const bubble = document.getElementById('mascot-bubble');
  if (!mascot || !bubble) return;

  const MASCOT_QUOTES = [
    "Code goes BRRRR! 🚀",
    "Trust me, I'm a developer! 😎",
    "Powered by GMT+6 and caffeine! ☕",
    "Zero bugs, only unexpected features! 🐛",
    "Watch every match in HD/4K! ⚽📺",
    "I built this website! 🇧🇩💻",
    "Click me to make me dizzy! 🌀",
    "Flags for all 48 teams mapped! 🇦🇷🇺🇸🇯🇵",
    "Mapped schedules live from FIFA! 🕷️",
    "Who is winning the World Cup? 🏆"
  ];

  let quoteIndex = 0;
  let activeTimeout = null;

  function nextQuote() {
    quoteIndex = (quoteIndex + 1) % MASCOT_QUOTES.length;
    
    // Add text bubble transition
    bubble.style.opacity = '0';
    bubble.style.transform = 'translateX(30%) scale(0.9)';
    
    setTimeout(() => {
      bubble.textContent = MASCOT_QUOTES[quoteIndex];
      bubble.style.opacity = '1';
      bubble.style.transform = 'translateX(30%) scale(1) translateY(-5px)';
    }, 150);

    // Keep bubble visible on click/tap (especially for mobile)
    mascot.classList.add('active');
    if (activeTimeout) clearTimeout(activeTimeout);
    activeTimeout = setTimeout(() => {
      mascot.classList.remove('active');
    }, 4000);
  }

  // Handle click to cycle quotes and animate
  mascot.addEventListener('click', (e) => {
    e.stopPropagation();
    nextQuote();
    
    // Hide click hint once clicked
    const hint = mascot.querySelector('.mascot-hint');
    if (hint) {
      hint.style.transition = 'opacity 0.5s ease';
      hint.style.opacity = '0';
      setTimeout(() => hint.style.display = 'none', 500);
    }
  });
}
