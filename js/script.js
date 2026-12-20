'use strict';

const $ = (id) => document.getElementById(id);
const authPanel = $('authPanel');
const plannerPanel = $('plannerPanel');
const resultPanel = $('resultPanel');
let authMode = 'login';

function showPanel(panel) {
  [authPanel, plannerPanel, resultPanel].forEach((item) => item.classList.add('hidden'));
  panel.classList.remove('hidden');
}

function getUsers() {
  try { return JSON.parse(localStorage.getItem('shirdiPlannerUsers') || '{}'); }
  catch { return {}; }
}

function setAuthMode(mode) {
  authMode = mode;
  $('loginTab').classList.toggle('active', mode === 'login');
  $('signupTab').classList.toggle('active', mode === 'signup');
  $('authSubmit').textContent = mode === 'login' ? 'Login' : 'Create account';
  $('password').autocomplete = mode === 'login' ? 'current-password' : 'new-password';
  $('authMessage').textContent = mode === 'login'
    ? 'Demo account details are stored only in this browser on this device.'
    : 'Create a demo account for this browser. This is not secure production authentication.';
}

$('loginTab').addEventListener('click', () => setAuthMode('login'));
$('signupTab').addEventListener('click', () => setAuthMode('signup'));
$('authForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const username = $('username').value.trim();
  const password = $('password').value;
  if (username.length < 3 || password.length < 4) return;
  const users = getUsers();
  if (authMode === 'signup') {
    if (users[username]) { $('authMessage').textContent = 'That username already exists. Please log in.'; return; }
    users[username] = password;
    localStorage.setItem('shirdiPlannerUsers', JSON.stringify(users));
    $('authMessage').textContent = 'Account created. You can now log in.';
    setAuthMode('login');
    $('password').value = '';
    return;
  }
  if (users[username] !== password) { $('authMessage').textContent = 'Incorrect username or password. Create an account if this is your first visit.'; return; }
  sessionStorage.setItem('shirdiPlannerUser', username);
  showPanel(plannerPanel);
});

$('logoutButton').addEventListener('click', () => {
  sessionStorage.removeItem('shirdiPlannerUser');
  $('authForm').reset(); setAuthMode('login'); showPanel(authPanel);
});

$('plannerForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const origin = $('origin').value.trim();
  const budget = Number($('budget').value);
  const days = Number($('days').value);
  if (!origin || !Number.isFinite(budget) || budget <= 0 || !Number.isInteger(days) || days < 1 || days > 14) return;
  const daily = Math.floor(budget / days);
  $('summary').textContent = `Starting from ${origin} · Total budget ₹${budget.toLocaleString('en-IN')} · ${days} day(s) · Approx. ₹${daily.toLocaleString('en-IN')} per day.`;
  const suggestions = [
    ['Arrival and darshan', 'Travel from your starting city to Shirdi. Check the official Shri Saibaba Sansthan website for current darshan arrangements and timings.'],
    ['Local visit', 'Visit Shri Sai Baba Samadhi Mandir and nearby temple परिसर. Keep time for queues and follow the temple rules.'],
    ['Nearby places and return', 'Depending on your available time, consider Dwarkamai, Chavadi and local attractions. Confirm transport and opening details before leaving.']
  ];
  $('itinerary').replaceChildren();
  for (let day = 1; day <= days; day++) {
    const item = document.createElement('article'); item.className = 'day';
    const heading = document.createElement('h3'); heading.textContent = `Day ${day}: ${suggestions[Math.min(day - 1, 2)][0]}`;
    const detail = document.createElement('p'); detail.textContent = suggestions[Math.min(day - 1, 2)][1];
    item.append(heading, detail); $('itinerary').append(item);
  }
  showPanel(resultPanel);
  loadWeather();
});

async function loadWeather() {
  $('weather').textContent = 'Loading current weather…';
  try {
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=19.7669&longitude=74.4774&current=temperature_2m,relative_humidity_2m,weather_code&timezone=Asia%2FKolkata');
    if (!response.ok) throw new Error('Weather service unavailable');
    const data = await response.json();
    const current = data.current;
    if (!current || typeof current.temperature_2m !== 'number') throw new Error('Weather data unavailable');
    $('weather').textContent = `${current.temperature_2m}°C · Relative humidity ${current.relative_humidity_2m}% (live data; internet required).`;
  } catch {
    $('weather').textContent = 'Weather could not be loaded. Check your internet connection or use a weather service before travelling.';
  }
}

$('editButton').addEventListener('click', () => showPanel(plannerPanel));
$('newPlanButton').addEventListener('click', () => { $('plannerForm').reset(); showPanel(plannerPanel); });
$('themeButton').addEventListener('click', () => document.body.classList.toggle('dark'));

if (sessionStorage.getItem('shirdiPlannerUser')) showPanel(plannerPanel);
else showPanel(authPanel);
