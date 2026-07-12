// ---------- THEME (DARK/LIGHT) ----------
const themeToggle = document.getElementById("themeToggle");
const savedTheme = "light";
document.documentElement.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
});

// ---------- TAB ALMASHTIRISH ----------
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    tabContents.forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.getAttribute("data-tab");
    document.getElementById(target).classList.add("active");
  });
});

// ---------- TIL TIZIMI (20 til) ----------
const translations = {
  en: { tab_weather: "Weather", tab_currency: "Currency", tab_calculator: "Calculator", weather_placeholder: "Enter city name", search_btn: "Search", amount_placeholder: "Amount", convert_btn: "Convert", history_title: "History", clear_history: "Clear" },
  uz: { tab_weather: "Ob-havo", tab_currency: "Valyuta", tab_calculator: "Kalkulyator", weather_placeholder: "Shahar nomini kiriting", search_btn: "Qidirish", amount_placeholder: "Miqdor", convert_btn: "Aylantirish", history_title: "Tarix", clear_history: "Tozalash" },
  ru: { tab_weather: "Погода", tab_currency: "Валюта", tab_calculator: "Калькулятор", weather_placeholder: "Введите город", search_btn: "Поиск", amount_placeholder: "Сумма", convert_btn: "Конвертировать", history_title: "История", clear_history: "Очистить" },
  zh: { tab_weather: "天气", tab_currency: "货币", tab_calculator: "计算器", weather_placeholder: "输入城市名称", search_btn: "搜索", amount_placeholder: "金额", convert_btn: "转换", history_title: "历史", clear_history: "清除" },
  es: { tab_weather: "Clima", tab_currency: "Moneda", tab_calculator: "Calculadora", weather_placeholder: "Ingrese la ciudad", search_btn: "Buscar", amount_placeholder: "Cantidad", convert_btn: "Convertir", history_title: "Historial", clear_history: "Borrar" },
  ar: { tab_weather: "الطقس", tab_currency: "العملة", tab_calculator: "الآلة الحاسبة", weather_placeholder: "أدخل اسم المدينة", search_btn: "بحث", amount_placeholder: "المبلغ", convert_btn: "تحويل", history_title: "السجل", clear_history: "مسح" },
  fr: { tab_weather: "Météo", tab_currency: "Devise", tab_calculator: "Calculatrice", weather_placeholder: "Entrez la ville", search_btn: "Rechercher", amount_placeholder: "Montant", convert_btn: "Convertir", history_title: "Historique", clear_history: "Effacer" },
  de: { tab_weather: "Wetter", tab_currency: "Währung", tab_calculator: "Rechner", weather_placeholder: "Stadt eingeben", search_btn: "Suchen", amount_placeholder: "Betrag", convert_btn: "Umrechnen", history_title: "Verlauf", clear_history: "Löschen" },
  hi: { tab_weather: "मौसम", tab_currency: "मुद्रा", tab_calculator: "कैलकुलेटर", weather_placeholder: "शहर का नाम डालें", search_btn: "खोजें", amount_placeholder: "राशि", convert_btn: "बदलें", history_title: "इतिहास", clear_history: "साफ़ करें" },
  ja: { tab_weather: "天気", tab_currency: "通貨", tab_calculator: "電卓", weather_placeholder: "都市名を入力", search_btn: "検索", amount_placeholder: "金額", convert_btn: "変換", history_title: "履歴", clear_history: "クリア" },
  ko: { tab_weather: "날씨", tab_currency: "환율", tab_calculator: "계산기", weather_placeholder: "도시 이름 입력", search_btn: "검색", amount_placeholder: "금액", convert_btn: "변환", history_title: "기록", clear_history: "지우기" },
  pt: { tab_weather: "Clima", tab_currency: "Moeda", tab_calculator: "Calculadora", weather_placeholder: "Digite a cidade", search_btn: "Pesquisar", amount_placeholder: "Valor", convert_btn: "Converter", history_title: "Histórico", clear_history: "Limpar" },
  it: { tab_weather: "Meteo", tab_currency: "Valuta", tab_calculator: "Calcolatrice", weather_placeholder: "Inserisci città", search_btn: "Cerca", amount_placeholder: "Importo", convert_btn: "Converti", history_title: "Cronologia", clear_history: "Cancella" },
  tr: { tab_weather: "Hava Durumu", tab_currency: "Döviz", tab_calculator: "Hesap Makinesi", weather_placeholder: "Şehir girin", search_btn: "Ara", amount_placeholder: "Miktar", convert_btn: "Dönüştür", history_title: "Geçmiş", clear_history: "Temizle" },
  id: { tab_weather: "Cuaca", tab_currency: "Mata Uang", tab_calculator: "Kalkulator", weather_placeholder: "Masukkan kota", search_btn: "Cari", amount_placeholder: "Jumlah", convert_btn: "Konversi", history_title: "Riwayat", clear_history: "Hapus" },
  vi: { tab_weather: "Thời tiết", tab_currency: "Tiền tệ", tab_calculator: "Máy tính", weather_placeholder: "Nhập tên thành phố", search_btn: "Tìm kiếm", amount_placeholder: "Số tiền", convert_btn: "Chuyển đổi", history_title: "Lịch sử", clear_history: "Xóa" },
  th: { tab_weather: "สภาพอากาศ", tab_currency: "สกุลเงิน", tab_calculator: "เครื่องคิดเลข", weather_placeholder: "ป้อนชื่อเมือง", search_btn: "ค้นหา", amount_placeholder: "จำนวน", convert_btn: "แปลง", history_title: "ประวัติ", clear_history: "ล้าง" },
  fa: { tab_weather: "آب و هوا", tab_currency: "ارز", tab_calculator: "ماشین حساب", weather_placeholder: "نام شهر را وارد کنید", search_btn: "جستجو", amount_placeholder: "مقدار", convert_btn: "تبدیل", history_title: "تاریخچه", clear_history: "پاک کردن" },
  pl: { tab_weather: "Pogoda", tab_currency: "Waluta", tab_calculator: "Kalkulator", weather_placeholder: "Wpisz miasto", search_btn: "Szukaj", amount_placeholder: "Kwota", convert_btn: "Przelicz", history_title: "Historia", clear_history: "Wyczyść" },
  nl: { tab_weather: "Weer", tab_currency: "Valuta", tab_calculator: "Rekenmachine", weather_placeholder: "Voer stad in", search_btn: "Zoeken", amount_placeholder: "Bedrag", convert_btn: "Omrekenen", history_title: "Geschiedenis", clear_history: "Wissen" }
};

const languageSelect = document.getElementById("languageSelect");

function applyLanguage(lang) {
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.getAttribute("data-i18n-ph");
    if (dict[key]) el.placeholder = dict[key];
  });
}

languageSelect.addEventListener("change", (e) => applyLanguage(e.target.value));
applyLanguage("en");

// ---------- OB-HAVO ----------
const weatherCodes = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Fog", 51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain",
  71: "Light snow", 73: "Snow", 75: "Heavy snow",
  80: "Rain showers", 81: "Rain showers", 82: "Violent rain showers",
  95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Thunderstorm with hail"
};

const weatherIcons = {
  0: "☀️", 1: "🌤️", 2: "⛅", 3: "☁️",
  45: "🌫️", 48: "🌫️", 51: "🌦️", 53: "🌦️", 55: "🌧️",
  61: "🌧️", 63: "🌧️", 65: "🌧️",
  71: "🌨️", 73: "🌨️", 75: "❄️",
  80: "🌦️", 81: "🌦️", 82: "⛈️",
  95: "⛈️", 96: "⛈️", 99: "⛈️"
};

const dayNames = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

async function getWeather(city) {
  const resultBox = document.getElementById("weatherResult");
  const forecastRow = document.getElementById("forecastRow");
  resultBox.innerHTML = '<div class="spinner"></div>';
  forecastRow.innerHTML = "";

  try {
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geoRes.json();
    if (!geoData.results || geoData.results.length === 0) {
      resultBox.innerHTML = "City not found.";
      return;
    }
    const { latitude, longitude, name, country } = geoData.results[0];
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`);
    const weatherData = await weatherRes.json();

    const temp = weatherData.current.temperature_2m;
    const code = weatherData.current.weather_code;
    const wind = weatherData.current.wind_speed_10m;
    const description = weatherCodes[code] || "Unknown";

    resultBox.innerHTML = `
      <div class="weather-desc">${name}, ${country}</div>
      <div class="weather-temp">${weatherIcons[code] || "🌡️"} ${temp}°C</div>
      <div class="weather-desc">${description}</div>
      <div class="weather-desc">Wind: ${wind} km/h</div>
    `;

    const daily = weatherData.daily;
    let forecastHTML = "";
    for (let i = 0; i < 5; i++) {
      const date = new Date(daily.time[i]);
      const dayName = dayNames[date.getDay()];
      const dCode = daily.weather_code[i];
      const max = Math.round(daily.temperature_2m_max[i]);
      const min = Math.round(daily.temperature_2m_min[i]);
      forecastHTML += `
        <div class="forecast-day">
          <div class="day-name">${dayName}</div>
          <div>${weatherIcons[dCode] || "🌡️"}</div>
          <div class="day-temp">${max}°/${min}°</div>
        </div>
      `;
    }
    forecastRow.innerHTML = forecastHTML;
  } catch (error) {
    resultBox.innerHTML = "Error fetching weather data.";
  }
}

document.getElementById("weatherBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city) getWeather(city);
});

document.getElementById("cityInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") document.getElementById("weatherBtn").click();
});

// ---------- VALYUTA ----------
const currencies = ["USD", "EUR", "GBP", "RUB", "UZS", "JPY", "CNY", "AED", "TRY", "KRW", "INR", "CAD", "AUD", "CHF", "KZT"];

function fillCurrencySelects() {
  const from = document.getElementById("fromCurrency");
  const to = document.getElementById("toCurrency");
  currencies.forEach(cur => {
    from.innerHTML += `<option value="${cur}">${cur}</option>`;
    to.innerHTML += `<option value="${cur}">${cur}</option>`;
  });
  from.value = "USD";
  to.value = "UZS";
}
fillCurrencySelects();

document.getElementById("swapBtn").addEventListener("click", () => {
  const from = document.getElementById("fromCurrency");
  const to = document.getElementById("toCurrency");
  const temp = from.value;
  from.value = to.value;
  to.value = temp;
});

async function convertCurrency() {
  const amount = parseFloat(document.getElementById("amountInput").value) || 0;
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const resultBox = document.getElementById("currencyResult");
  resultBox.innerHTML = '<div class="spinner"></div>';

  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();

    if (!data.rates || !data.rates[to]) {
      resultBox.innerHTML = "Currency not found.";
      return;
    }

    const rate = data.rates[to];
    const converted = amount * rate;
    resultBox.innerHTML = `<div class="currency-result">${amount} ${from} = ${converted.toFixed(2)} ${to}</div>`;
  } catch (error) {
    resultBox.innerHTML = "Error fetching currency data.";
  }
}

document.getElementById("convertBtn").addEventListener("click", convertCurrency);

// ---------- KALKULYATOR ----------
let currentInput = "0";
let expression = "";
let resetNext = false;
let pendingValue = null;
let pendingOperator = null;
let calcHistory = [];

const calcExpression = document.getElementById("calcExpression");
const calcResult = document.getElementById("calcResult");
const historyList = document.getElementById("historyList");

function updateCalcDisplay() {
  calcExpression.textContent = expression;
  calcResult.textContent = currentInput;
}

function addToHistory(entry) {
  calcHistory.unshift(entry);
  if (calcHistory.length > 10) calcHistory.pop();
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = calcHistory.map(item => `<div class="history-item">${item}</div>`).join("");
}

document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  calcHistory = [];
  renderHistory();
});

document.querySelectorAll(".calc-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const action = btn.getAttribute("data-action");
    const value = btn.getAttribute("data-value");

    if (value !== null && !action) {
      if (resetNext) { currentInput = "0"; resetNext = false; }
      if (value === "." && currentInput.includes(".")) return;
      currentInput = currentInput === "0" && value !== "." ? value : currentInput + value;
    } else if (action === "operator") {
      expression = currentInput + " " + btn.textContent + " ";
      resetNext = true;
      pendingValue = currentInput;
      pendingOperator = value;
    } else if (action === "clear") {
      currentInput = "0";
      expression = "";
      pendingValue = null;
      pendingOperator = null;
    } else if (action === "backspace") {
      currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
    } else if (action === "percent") {
      currentInput = (parseFloat(currentInput) / 100).toString();
    } else if (action === "sqrt") {
      const full = `√(${currentInput}) =`;
      currentInput = Math.sqrt(parseFloat(currentInput)).toString();
      addToHistory(`${full} ${currentInput}`);
    } else if (action === "equals") {
      if (pendingOperator && pendingValue !== null) {
        const a = parseFloat(pendingValue);
        const b = parseFloat(currentInput);
        let result;
        switch (pendingOperator) {
          case "+": result = a + b; break;
          case "-": result = a - b; break;
          case "*": result = a * b; break;
          case "/": result = b !== 0 ? a / b : "Error"; break;
        }
        const fullExpr = expression + currentInput + " =";
        expression = fullExpr;
        currentInput = result.toString();
        addToHistory(`${fullExpr} ${currentInput}`);
        pendingOperator = null;
        pendingValue = null;
        resetNext = true;
      }
    }

    updateCalcDisplay();
  });
});

updateCalcDisplay();