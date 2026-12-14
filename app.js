const defaultInitialItems = [
  { "id": 1, "title": "پدرخوانده‌ها", "type": "movie", "status": "plan", "year": "1972", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 2, "title": "۱۲ مرد خشمگین", "type": "movie", "status": "completed", "year": "1957", "rating": 10, "poster": "https://m.media-amazon.com/images/M/MV5BMWU4N2FjNzYtNTVjNC00NzQ0LTg0MjAtYTJlMjFhNGUxZDFmXkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 3, "title": "حس ششم", "type": "movie", "status": "completed", "year": "1999", "rating": 8, "poster": "https://m.media-amazon.com/images/M/MV5BMWM4NTFhYjctNzUyNi00NGMwLTk3NTYtMDIyNTZkNzhmYjlhXkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 4, "title": "اینسپشن", "type": "movie", "status": "plan", "year": "2010", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 5, "title": "فایت کلاب", "type": "movie", "status": "downloaded", "year": "1999", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmY0YjY1OLA3NGU3XkEyXkFqcGdeQXVyNjYwMTk2NzY@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 6, "title": "اینتراستلار", "type": "movie", "status": "plan", "year": "2014", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 7, "title": "رستگاری در شاوشنگ", "type": "movie", "status": "downloaded", "year": "1994", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViY2Y3MzIxMjYwXkEyXkFqcGdeQXVyAWkzMTM4NzM@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 8, "title": "حرام‌زاده‌های لعنتی", "type": "movie", "status": "plan", "year": "2009", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BOTJiNDEzOWYtMTVjOC00ZjlmLWE0NGMtZmE1OWVmZDQ2OWJhXkEyXkFqcGdeQXVyNTIzOTk5ODM@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 9, "title": "پارازیت", "type": "movie", "status": "plan", "year": "2019", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5WZjgyMjAxNDYtZDFjOC00MjNhLWE4MTYtNGYzMjE0NmNmZDBiXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 10, "title": "دیپارتد", "type": "movie", "status": "completed", "year": "2006", "rating": 9, "poster": "https://m.media-amazon.com/images/M/MV5BMTI5MTY2MTk1MV5BMl5BanBnXkFtZTYwODAxNzQ3._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 11, "title": "گرین مایل", "type": "movie", "status": "plan", "year": "1999", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BMTUxMzQyNjA5MF5BMl5BanBnXkFtZTYwOTU2NTY3._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 12, "title": "سون", "type": "movie", "status": "plan", "year": "1995", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMi00OTk4LTg3NWUtNmVhMTAzNTNjYjcyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 13, "title": "شاتر ایلند", "type": "movie", "status": "plan", "year": "2010", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BYzhiNDkyNzktNTZmYS00ZTBkLThmMDAtYzA3OTMwYmQxZWZhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 14, "title": "گنگ‌های نیویورک", "type": "movie", "status": "completed", "year": "2002", "rating": 8, "poster": "https://m.media-amazon.com/images/M/MV5BNDlhNmY5MjYtYzZlOC00MjZkLWI0ZWItNDQzZjFlY2M1N2VhXkEyXkFqcGdeQXVyNDk3NzU2MTQ@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [], "currentSeason": 1 },
  { "id": 15, "title": "دکستر", "type": "series", "status": "plan", "year": "2006", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BMTgzMjgzMDA5Nl5BMl5BanBnXkFtZTcwMTc0MjgwOA@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":12, "watchedEpisodes":0},{"season":2, "totalEpisodes":12, "watchedEpisodes":0},{"season":3, "totalEpisodes":12, "watchedEpisodes":0},{"season":4, "totalEpisodes":12, "watchedEpisodes":0},{"season":5, "totalEpisodes":12, "watchedEpisodes":0},{"season":6, "totalEpisodes":12, "watchedEpisodes":0},{"season":7, "totalEpisodes":12, "watchedEpisodes":0},{"season":8, "totalEpisodes":12, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 16, "title": "دارک", "type": "series", "status": "plan", "year": "2017", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BOTk2NzUyOTctZDdlMS00MDdlLTgzNWEtY2M5NmFlYWY3ODIyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":10, "watchedEpisodes":0},{"season":2, "totalEpisodes":8, "watchedEpisodes":0},{"season":3, "totalEpisodes":8, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 17, "title": "تد لاسو", "type": "series", "status": "plan", "year": "2020", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BMDVjODczOWUtYmY5OC00N2NmLWJjZWMtODc2ZjU2YTQyNTVlXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":10, "watchedEpisodes":0},{"season":2, "totalEpisodes":12, "watchedEpisodes":0},{"season":3, "totalEpisodes":12, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 18, "title": "بریکینگ بد", "type": "series", "status": "plan", "year": "2008", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjEtNmZmYy00ZjFlLWEwMjktYWFiZjBhYmYxZjQ2XkEyXkFqcGdeQXVyMDc3NDMxMw@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":7, "watchedEpisodes":0},{"season":2, "totalEpisodes":13, "watchedEpisodes":0},{"season":3, "totalEpisodes":13, "watchedEpisodes":0},{"season":4, "totalEpisodes":13, "watchedEpisodes":0},{"season":5, "totalEpisodes":16, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 19, "title": "بازی تاج و تخت (گات)", "type": "series", "status": "plan", "year": "2011", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BYTRiNDQwYzAtMzVlZS00NTI5LWJjYjUtNTkwNTUzMWMzZTllXkEyXkFqcGdeQXVyNDIzMzcwNjc@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":10, "watchedEpisodes":0},{"season":2, "totalEpisodes":10, "watchedEpisodes":0},{"season":3, "totalEpisodes":10, "watchedEpisodes":0},{"season":4, "totalEpisodes":10, "watchedEpisodes":0},{"season":5, "totalEpisodes":10, "watchedEpisodes":0},{"season":6, "totalEpisodes":10, "watchedEpisodes":0},{"season":7, "totalEpisodes":7, "watchedEpisodes":0},{"season":8, "totalEpisodes":6, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 20, "title": "خانه اژدهایان", "type": "series", "status": "plan", "year": "2022", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BZWNhYmJmOTAtOWYwOS00NDFlLWJiM2UtYWE4ZWQ2MGY4NWJmXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":10, "watchedEpisodes":0},{"season":2, "totalEpisodes":8, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 21, "title": "چرنوبیل", "type": "series", "status": "plan", "year": "2019", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BMGY5OGNhNTktNWJhMi00NjkwLWIyMzEtNTBhYjFmYjhlZjIxXkEyXkFqcGdeQXVyNjg2NjQwMDQ@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":5, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 22, "title": "بهتره با ساول تماس بگیری", "type": "series", "status": "downloaded", "year": "2015", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BZDA4YmE0OTYtMjRmNS00MjVjLTliZjAtZGRkYmFmNDBlZDAwXkEyXkFqcGdeQXVyMTM1MTE1NDMx._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":10, "watchedEpisodes":0},{"season":2, "totalEpisodes":10, "watchedEpisodes":0},{"season":3, "totalEpisodes":10, "watchedEpisodes":0},{"season":4, "totalEpisodes":10, "watchedEpisodes":0},{"season":5, "totalEpisodes":10, "watchedEpisodes":0},{"season":6, "totalEpisodes":13, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 23, "title": "وایکینگز", "type": "series", "status": "plan", "year": "2013", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BODk4ZjU0NDUtYjdlOS00OTljLTgwZTUtYjkyZjk1NzExZGIzXkEyXkFqcGdeQXVyMDEyMDc2NjY@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":9, "watchedEpisodes":0},{"season":2, "totalEpisodes":10, "watchedEpisodes":0},{"season":3, "totalEpisodes":10, "watchedEpisodes":0},{"season":4, "totalEpisodes":20, "watchedEpisodes":0},{"season":5, "totalEpisodes":20, "watchedEpisodes":0},{"season":6, "totalEpisodes":20, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 24, "title": "سوپرانو", "type": "series", "status": "plan", "year": "1999", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BZGJjYzhjYTYtMDBjYy00OWFiLTllZjAtYmU0NjY0ZDZmYzdlXkEyXkFqcGdeQXVyNDg4MjkzNDk@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":13, "watchedEpisodes":0},{"season":2, "totalEpisodes":13, "watchedEpisodes":0},{"season":3, "totalEpisodes":13, "watchedEpisodes":0},{"season":4, "totalEpisodes":13, "watchedEpisodes":0},{"season":5, "totalEpisodes":13, "watchedEpisodes":0},{"season":6, "totalEpisodes":21, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 25, "title": "سوپرنچرال", "type": "series", "status": "plan", "year": "2005", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BNzRmZWNmOTAtY2UyNC00ZjY2LThmYjUtN2U1ZGJhY2QwOWU2XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":22, "watchedEpisodes":0},{"season":2, "totalEpisodes":22, "watchedEpisodes":0},{"season":3, "totalEpisodes":16, "watchedEpisodes":0},{"season":4, "totalEpisodes":22, "watchedEpisodes":0},{"season":5, "totalEpisodes":22, "watchedEpisodes":0},{"season":6, "totalEpisodes":22, "watchedEpisodes":0},{"season":7, "totalEpisodes":23, "watchedEpisodes":0},{"season":8, "totalEpisodes":23, "watchedEpisodes":0},{"season":9, "totalEpisodes":23, "watchedEpisodes":0},{"season":10, "totalEpisodes":23, "watchedEpisodes":0},{"season":11, "totalEpisodes":23, "watchedEpisodes":0},{"season":12, "totalEpisodes":23, "watchedEpisodes":0},{"season":13, "totalEpisodes":23, "watchedEpisodes":0},{"season":14, "totalEpisodes":20, "watchedEpisodes":0},{"season":15, "totalEpisodes":20, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 26, "title": "پیکی بلایندرز", "type": "series", "status": "plan", "year": "2013", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BZjYzZDg4MjctYmY0Yy00ZjkyLTgzODktMmY0YjY0ZDI4YzBjXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":6, "watchedEpisodes":0},{"season":2, "totalEpisodes":6, "watchedEpisodes":0},{"season":3, "totalEpisodes":6, "watchedEpisodes":0},{"season":4, "totalEpisodes":6, "watchedEpisodes":0},{"season":5, "totalEpisodes":6, "watchedEpisodes":0},{"season":6, "totalEpisodes":6, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 27, "title": "فرار از زندان", "type": "series", "status": "plan", "year": "2005", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BMTg3NTkwNzAxOF5BMl5BanBnXkFtZTcwMjM1NjI5MQ@@._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":22, "watchedEpisodes":0},{"season":2, "totalEpisodes":22, "watchedEpisodes":0},{"season":3, "totalEpisodes":13, "watchedEpisodes":0},{"season":4, "totalEpisodes":22, "watchedEpisodes":0},{"season":5, "totalEpisodes":9, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 28, "title": "یلواستون", "type": "series", "status": "plan", "year": "2018", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BODdlNjQyOTAtODc3Mi00ODBjLWFkYjAtZTM3ZDEyNTA3MDVkXkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":9, "watchedEpisodes":0},{"season":2, "totalEpisodes":10, "watchedEpisodes":0},{"season":3, "totalEpisodes":10, "watchedEpisodes":0},{"season":4, "totalEpisodes":10, "watchedEpisodes":0},{"season":5, "totalEpisodes":14, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 29, "title": "پسران (د بویز)", "type": "series", "status": "downloaded", "year": "2019", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BOTEyNDJhMDAtY2U5Yy00OTNmLTgyYjEtYThkMmFhNjMwNDRhXkEyXkFqcGdeQXVyMTEyMjM2NDc2._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":8, "watchedEpisodes":0},{"season":2, "totalEpisodes":8, "watchedEpisodes":0},{"season":3, "totalEpisodes":8, "watchedEpisodes":0},{"season":4, "totalEpisodes":8, "watchedEpisodes":0}], "currentSeason": 1 },
  { "id": 30, "title": "واکینگ دد: شهر مرده", "type": "series", "status": "watching", "year": "2023", "rating": 0, "poster": "https://m.media-amazon.com/images/M/MV5BYmJhOGEwZDMtNDM1Yy00MmNmLThjODgtYmQ2YmY1ZDg0ZjljXkEyXkFqcGdeQXVyMTM1MTE1NDMx._V1_FMjpg_UX1000_.jpg", "pinned": false, "seasons": [{"season":1, "totalEpisodes":6, "watchedEpisodes":6},{"season":2, "totalEpisodes":8, "watchedEpisodes":6}], "currentSeason": 2 }
];

let items = defaultInitialItems.map(item => ({...item, seasons: Array.isArray(item.seasons) ? item.seasons.map(s => ({...s})) : []}));
let currentTheme = ['navy','yellow','blue','green','purple','crimson','light'].includes(localStorage.getItem('my_media_theme')) ? localStorage.getItem('my_media_theme') : 'navy';
document.documentElement.setAttribute('data-theme', currentTheme);
document.getElementById('themeSelector').value = currentTheme;

let uploadedPosterBase64 = '';
let editPosterBase64 = '';
let currentPage = 1;
const itemsPerPage = 6;
let activeTabStatus = 'all';
let activeTypeFilter = 'all';
let filteredItems = [];

function changeTheme(themeName) {
    currentTheme = themeName;
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('my_media_theme', themeName);
}

// ---------- ذخیره‌سازی در IndexedDB ----------
const MEDIA_DB_NAME = 'media_archive_db';
const MEDIA_STORE_NAME = 'archive';
let mediaDbPromise = null;

function openMediaDB() {
    if (!mediaDbPromise) {
        mediaDbPromise = new Promise((resolve, reject) => {
            const request = indexedDB.open(MEDIA_DB_NAME, 1);
            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
                    db.createObjectStore(MEDIA_STORE_NAME);
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
    return mediaDbPromise;
}

// نرمال‌سازی یک آیتم: مطمئن شو watched <= total است
function sanitizeItem(item) {
    if (!item || typeof item !== 'object') return null;
    const clean = { ...item };
    clean.id = Number.isFinite(Number(item.id)) ? Number(item.id) : Date.now();
    clean.title = String(item.title || 'بدون عنوان');
    clean.type = item.type === 'series' ? 'series' : 'movie';
    clean.status = ['plan','downloaded','watching','completed'].includes(item.status) ? item.status : 'plan';
    clean.rating = Math.min(10, Math.max(0, Number(item.rating) || 0));
    clean.poster = String(item.poster || '');
    clean.pinned = Boolean(item.pinned);
    clean.year = item.year ? String(item.year) : '';
    clean.currentSeason = Math.max(1, parseInt(item.currentSeason, 10) || 1);
    clean.seasons = Array.isArray(item.seasons) ? item.seasons.map((s, i) => {
        const total = Math.max(0, Number(s?.totalEpisodes) || 0);
        const watched = Math.min(total, Math.max(0, Number(s?.watchedEpisodes) || 0));
        return { season: Number(s?.season) || i + 1, totalEpisodes: total, watchedEpisodes: watched };
    }) : [];
    // اگر currentSeason از تعداد فصل‌ها بیشتر بود، اصلاح کن
    if (clean.seasons.length > 0 && clean.currentSeason > clean.seasons.length) {
        clean.currentSeason = clean.seasons.length;
    }
    return clean;
}

async function saveToStorage() {
    try {
        const db = await openMediaDB();
        await new Promise((resolve, reject) => {
            const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
            tx.objectStore(MEDIA_STORE_NAME).put(items, 'items');
            tx.oncomplete = resolve;
            tx.onerror = () => reject(tx.error);
            tx.onabort = () => reject(tx.error);
        });
    } catch (err) {
        console.error('ذخیره‌سازی IndexedDB ناموفق بود:', err);
        try {
            localStorage.setItem('my_media_items_v19', JSON.stringify(items));
        } catch (fallbackError) {
            console.error('ذخیره‌سازی جایگزین نیز ناموفق بود:', fallbackError);
            alert('ذخیره‌سازی انجام نشد؛ فضای مرورگر ممکن است پر باشد. از خروجی JSON پشتیبان بگیر.');
        }
    }
    // به‌روزرسانی آمار فقط یک بار پس از ذخیره
    updateStatsAndCounts();
}

async function loadSavedItems() {
    try {
        const db = await openMediaDB();
        const saved = await new Promise((resolve, reject) => {
            const tx = db.transaction(MEDIA_STORE_NAME, 'readonly');
            const request = tx.objectStore(MEDIA_STORE_NAME).get('items');
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
        if (Array.isArray(saved) && saved.length > 0) {
            items = saved.map(sanitizeItem).filter(Boolean);
        } else {
            // مهاجرت اطلاعات قدیمی از localStorage، در صورت وجود
            const legacy = localStorage.getItem('my_media_items_v19');
            if (legacy) {
                try {
                    const parsed = JSON.parse(legacy);
                    if (Array.isArray(parsed)) items = parsed.map(sanitizeItem).filter(Boolean);
                } catch (e) { console.warn('localStorage خراب است:', e); }
            }
            await saveToStorage();
        }
        updateStatsAndCounts();
    } catch (err) {
        console.error('بازیابی IndexedDB ناموفق بود:', err);
        try {
            const fallback = localStorage.getItem('my_media_items_v19');
            if (fallback) {
                const parsed = JSON.parse(fallback);
                if (Array.isArray(parsed)) items = parsed.map(sanitizeItem).filter(Boolean);
            }
        } catch (fallbackError) {
            console.error('بازیابی جایگزین ناموفق بود:', fallbackError);
            alert('خواندن آرشیو ممکن نشد. اگر فایل پشتیبان JSON داری، آن را بازیابی کن.');
        }
        updateStatsAndCounts();
    }
}

function updateStatsAndCounts() {
    const archive = Array.isArray(items) ? items : [];
    const counts = { all: archive.length, plan: 0, downloaded: 0, watching: 0, completed: 0 };
    let moviesCompleted = 0;
    let totalEps = 0;

    archive.forEach(item => {
        if (!item || typeof item !== 'object') return;
        const status = String(item.status || '').trim().toLowerCase();
        if (Object.prototype.hasOwnProperty.call(counts, status) && status !== 'all') {
            counts[status] += 1;
        }
        if (item.type === 'movie' && status === 'completed') {
            moviesCompleted += 1;
        }
        if (item.type === 'series' && Array.isArray(item.seasons)) {
            item.seasons.forEach(season => {
                totalEps += Number(season?.watchedEpisodes) || 0;
            });
        }
    });

    const setText = (id, value) => {
        const element = document.getElementById(id);
        if (element) element.textContent = String(value);
    };

    setText('statTotal', archive.length);
    setText('statMoviesCompleted', moviesCompleted);
    setText('statEpisodes', totalEps);

    const totalMinutes = (moviesCompleted * 120) + (totalEps * 45);
    const totalHours = Math.round(totalMinutes / 60);
    const watchTime = totalHours > 24
        ? `${(totalHours / 24).toFixed(1)} روز`
        : `${totalHours} ساعت`;
    setText('statWatchTime', watchTime);

    setText('countAll', counts.all);
    setText('countPlan', counts.plan);
    setText('countDownloaded', counts.downloaded);
    setText('countWatching', counts.watching);
    setText('countCompleted', counts.completed);

    return counts;
}

function resetAllData() {
    if (confirm('آیا مطمئن هستید که می‌خواهید همه اطلاعات را پاک کنید؟')) {
        items = [];
        saveToStorage();
        filterAndRender();
        alert('آرشیو پاک شد.');
    }
}

function shareMediaList() {
    let text = "🍿 لیست آرشیو فیلم و سریال من:\n\n";
    items.forEach((item, index) => {
        let statusText = { 'plan': 'می‌خواهم ببینم', 'downloaded': 'دانلود شده', 'watching': 'در حال تماشا', 'completed': 'دیده شده' }[item.status];
        text += `${index + 1}. ${item.title} (${item.type === 'movie' ? 'فیلم' : 'سریال'}) - [${statusText}]\n`;
    });

    navigator.clipboard.writeText(text).then(() => alert('لیست کپی شد!')).catch(() => alert('خطا در کپی.'));
}

function openRandomPickerModal() {
    new bootstrap.Modal(document.getElementById('randomPickerModal')).show();
}

function pickRandomMedia() {
    const typeFilter = document.getElementById('pickerType').value;
    const statusFilter = document.getElementById('pickerStatus').value;

    let pool = items.filter(item => {
        let matchType = (typeFilter === 'all') || (item.type === typeFilter);
        let matchStatus = true;
        if (statusFilter === 'uncompleted') matchStatus = (item.status !== 'completed');
        else if (statusFilter !== 'all') matchStatus = (item.status === statusFilter);
        return matchType && matchStatus;
    });

    const container = document.getElementById('randomPickerContent');
    if (pool.length === 0) {
        container.innerHTML = `<p class="text-sub my-3">هیچ موردی با این فیلترها یافت نشد!</p>`;
        return;
    }

    let selected = pool[Math.floor(Math.random() * pool.length)];
    container.innerHTML = `
        <img src="${safeImageUrl(selected.poster)}" class="img-fluid rounded mb-2" style="max-height: 200px;" onerror="this.onerror=null;this.src='https://placehold.co/300x450/0d1b2a/d6b56d?text=Poster+Unavailable'">
        <h6 class="fw-bold text-white mb-1">${escapeHTML(selected.title)}</h6>
        <small class="text-main-color fw-bold">${selected.type === 'movie' ? 'فیلم سینمایی' : 'سریال'}</small>
    `;
}

function openCinemaMode(id) {
    const item = items.find(i => i.id === id);
    if (!item) return;

    document.getElementById('cinemaPoster').src = safeImageUrl(item.poster);
    document.getElementById('cinemaTitle').innerText = item.title;
    document.getElementById('cinemaDetails').innerText = `${item.type === 'movie' ? 'فیلم سینمایی' : 'سریال'} | سال ${item.year || 'نامشخص'}${item.tmdbRating ? ' | امتیاز TMDB: ' + Number(item.tmdbRating).toFixed(1) : ''}${item.overview ? ' | ' + item.overview : ''}`;
    
    document.getElementById('cinemaOverlay').classList.add('active');
}

function closeCinemaMode() {
    document.getElementById('cinemaOverlay').classList.remove('active');
}

function setTabFilter(status, btnEl) {
    activeTabStatus = status;
    document.querySelectorAll('.status-tab-btn').forEach(btn => btn.classList.remove('active'));
    if(btnEl) btnEl.classList.add('active');
    currentPage = 1;
    filterAndRender();
}

function setTypeFilter(type, btnEl) {
    activeTypeFilter = type;
    document.querySelectorAll('.type-filter-btn').forEach(btn => btn.classList.remove('active'));
    if(btnEl) btnEl.classList.add('active');
    currentPage = 1;
    filterAndRender();
}

function togglePin(id) {
    const item = items.find(i => i.id === id);
    if (item) {
        item.pinned = !item.pinned;
        saveToStorage();
        filterAndRender();
    }
}

function markAsWatchedQuick(id) {
    const item = items.find(i => i.id === id);
    if (item) {
        item.status = 'completed';
        saveToStorage();
        filterAndRender();
        triggerCongrats('تکمیل تماشا', `شما تماشای <strong class="text-main-color">${escapeHTML(item.title)}</strong> را به پایان رساندید!`);
    }
}

// ---------- امتیاز IMDb از OMDb ----------
function getOmdbKey() { return localStorage.getItem('omdb_api_key') || sessionStorage.getItem('omdb_api_key') || ''; }
function saveOmdbKey() {
    const key = document.getElementById('omdbKey')?.value.trim();
    if (!key) { alert('ابتدا کلید OMDb را وارد کن.'); return; }
    const permanent = document.getElementById('omdbRemember')?.checked;
    if (permanent) {
        localStorage.setItem('omdb_api_key', key);
        sessionStorage.removeItem('omdb_api_key');
    } else {
        sessionStorage.setItem('omdb_api_key', key);
        localStorage.removeItem('omdb_api_key');
    }
    document.getElementById('omdbKey').value = '';
    const status = document.getElementById('imdbStatus');
    if (status) status.textContent = permanent ? 'کلید OMDb به‌طور دائمی ذخیره شد.' : 'کلید OMDb برای این نشست ذخیره شد.';
}
function clearOmdbKey() {
    sessionStorage.removeItem('omdb_api_key');
    localStorage.removeItem('omdb_api_key');
    const field = document.getElementById('omdbKey'); if (field) field.value = '';
    const status = document.getElementById('imdbStatus'); if (status) status.textContent = 'کلید OMDb پاک شد.';
}
function waitMs(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function normalizeMediaTitle(value) {
    return String(value || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9آ-ی]+/g,' ').trim().replace(/\s+/g,' ');
}
async function omdbRequest(params) {
    const key = getOmdbKey();
    if (!key) throw new Error('برای دریافت امتیاز IMDb، ابتدا کلید رایگان OMDb را در «تنظیمات اتصال» وارد کن.');
    const url = new URL('https://www.omdbapi.com/');
    url.search = new URLSearchParams({...params, apikey:key}).toString();
    let response;
    try {
        response = await fetch(url.toString());
    } catch (networkErr) {
        throw new Error('اتصال به اینترنت برقرار نیست یا سرویس OMDb در دسترس نیست.');
    }
    if (!response.ok) throw new Error('ارتباط با سرویس امتیاز IMDb ناموفق بود (کد ' + response.status + ').');
    const data = await response.json();
    if (data.Response === 'False') return null;
    return data;
}
async function resolveImdbId(item) {
    if (item.imdbID) return item.imdbID;
    if (getTMDBToken()) {
        try {
            const mediaType = item.type === 'series' ? 'tv' : 'movie';
            let tmdbId = item.tmdbId;
            if (!tmdbId) {
                const candidatesForSearch = [...new Set([item.originalTitle, item.title].filter(Boolean))];
                for (const candidate of candidatesForSearch) {
                    const yearParam = item.year ? (mediaType === 'tv' ? '&first_air_date_year=' : '&year=') + encodeURIComponent(item.year) : '';
                    const results = await tmdbRequest('/search/' + mediaType + '?query=' + encodeURIComponent(candidate) + yearParam + '&language=fa-IR&page=1');
                    const rows = results.results || [];
                    const wanted = normalizeMediaTitle(candidate);
                    const match = rows.filter(row => {
                        const names = [row.title,row.name,row.original_title,row.original_name].filter(Boolean).map(normalizeMediaTitle);
                        const date = row.release_date || row.first_air_date || '';
                        const yearOk = !item.year || !date || date.slice(0,4) === String(item.year);
                        return yearOk && names.some(name => name === wanted);
                    }).sort((a,b) => Number(b.vote_count||0)-Number(a.vote_count||0))[0];
                    if (match) { tmdbId = match.id; break; }
                }
            }
            if (tmdbId) {
                const ids = await tmdbRequest('/' + mediaType + '/' + tmdbId + '/external_ids');
                if (ids && ids.imdb_id) { item.tmdbId = Number(tmdbId); return ids.imdb_id; }
            }
        } catch (e) { /* fall back to exact OMDb title matching */ }
    }
    const candidates = [...new Set([item.originalTitle, item.title].filter(Boolean))];
    for (const title of candidates) {
        const params = {t:title, type:item.type === 'series' ? 'series' : 'movie'};
        if (item.year && /^\d{4}$/.test(String(item.year))) params.y = String(item.year);
        const found = await omdbRequest(params);
        if (!found || !found.imdbID) continue;
        const wanted = normalizeMediaTitle(title);
        const returned = normalizeMediaTitle(found.Title);
        const yearMatch = !item.year || !found.Year || String(found.Year).slice(0,4) === String(item.year);
        if ((wanted === returned || wanted.includes(returned) || returned.includes(wanted)) && yearMatch) return found.imdbID;
    }
    return null;
}
async function refreshImdbRatings() {
    const key = getOmdbKey();
    if (!key) {
        document.getElementById('tmdbSettings')?.classList.add('show');
        document.getElementById('omdbKey')?.focus();
        alert('برای دریافت امتیازهای اصلی IMDb، ابتدا کلید رایگان OMDb را در تنظیمات اتصال وارد کن.');
        return;
    }
    const status = document.getElementById('imdbStatus');
    const targets = items.filter(x => x && x.title);
    let updated = 0, missing = 0, failed = 0;
    const button = document.querySelector('.hero-actions button[onclick="refreshImdbRatings()"]');
    if (button) { button.disabled = true; button.innerHTML = '<i class="fa-solid fa-spinner fa-spin me-1"></i>در حال دریافت'; }
    try {
        for (let i=0;i<targets.length;i++) {
            const item = targets[i];
            if (status) status.textContent = `در حال بررسی IMDb: ${i+1} از ${targets.length} — ${item.title}`;
            try {
                const imdbId = await resolveImdbId(item);
                if (!imdbId) { item.imdbRating = null; item.imdbID = null; missing++; continue; }
                const data = await omdbRequest({i:imdbId});
                if (data && data.imdbID && data.imdbRating && data.imdbRating !== 'N/A' && /^\d+(?:\.\d+)?$/.test(data.imdbRating)) {
                    item.imdbID = data.imdbID;
                    item.imdbRating = Number(data.imdbRating).toFixed(1);
                    item.imdbVotes = data.imdbVotes || '';
                    item.imdbTitle = data.Title || '';
                    item.imdbLastUpdated = new Date().toISOString();
                    updated++;
                } else { item.imdbRating = null; item.imdbID = imdbId; missing++; }
            } catch (e) { failed++; console.warn('خطا در دریافت امتیاز:', item.title, e); }
            await waitMs(280);
        }
        await saveToStorage();
        filterAndRender();
        if (status) status.textContent = `پایان به‌روزرسانی: ${updated} امتیاز دریافت شد، ${missing} اثر تطبیق نداشت، ${failed} خطا.`;
    } catch (error) {
        if (status) status.textContent = error.message || 'دریافت امتیازها با خطا روبه‌رو شد.';
    } finally {
        if (button) { button.disabled = false; button.innerHTML = '<i class="fa-brands fa-imdb me-1"></i>به‌روزرسانی IMDb'; }
    }
}

// ---------- امنیت، ذخیره‌سازی و اتصال TMDB ----------
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    })[ch]);
}
function safeImageUrl(value) {
    const raw = String(value || '');
    if (/^https:\/\/|^http:\/\/|^data:image\/(png|jpeg|jpg|webp);base64,/i.test(raw)) return escapeHTML(raw);
    return 'https://placehold.co/300x450/0d1b2a/d6b56d?text=No+Poster';
}
function getTMDBToken() {
    return localStorage.getItem('tmdb_read_token') || sessionStorage.getItem('tmdb_read_token') || '';
}
function saveTMDBToken() {
    const token = document.getElementById('tmdbToken').value.trim();
    if (!token) { alert('ابتدا توکن را وارد کن.'); return; }
    const permanent = document.getElementById('tmdbRemember')?.checked;
    if (permanent) {
        localStorage.setItem('tmdb_read_token', token);
        sessionStorage.removeItem('tmdb_read_token');
    } else {
        sessionStorage.setItem('tmdb_read_token', token);
        localStorage.removeItem('tmdb_read_token');
    }
    document.getElementById('tmdbToken').value = '';
    document.getElementById('tmdbStatus').textContent = permanent ? 'توکن به‌طور دائمی ذخیره شد.' : 'توکن برای این نشست ذخیره شد.';
}
function clearTMDBToken() {
    sessionStorage.removeItem('tmdb_read_token');
    localStorage.removeItem('tmdb_read_token');
    document.getElementById('tmdbToken').value = '';
    document.getElementById('tmdbStatus').textContent = 'توکن اتصال پاک شد.';
}
async function tmdbRequest(path) {
    const token = getTMDBToken();
    if (!token) throw new Error('برای استفاده از جستجوی آنلاین، از بخش «تنظیمات اتصال» توکن TMDB را وارد کن.');
    let response;
    try {
        response = await fetch('https://api.themoviedb.org/3' + path, {
            headers: { Authorization: 'Bearer ' + token, accept: 'application/json' }
        });
    } catch (networkErr) {
        throw new Error('اتصال به اینترنت برقرار نیست یا سرویس TMDB در دسترس نیست.');
    }
    if (response.status === 401) throw new Error('توکن معتبر نیست. توکن API Read Access را دوباره بررسی کن.');
    if (response.status === 429) throw new Error('درخواست‌ها زیاد شده‌اند؛ کمی بعد دوباره امتحان کن.');
    if (!response.ok) throw new Error('ارتباط با TMDB ناموفق بود (' + response.status + ').');
    return response.json();
}
function tmdbPoster(path, size='w500') {
    return path ? 'https://image.tmdb.org/t/p/' + size + path : '';
}
function formatTMDBYear(date) {
    return date && date.length >= 4 ? date.slice(0,4) : '';
}
async function searchTMDB(event) {
    event.preventDefault();
    const query = document.getElementById('tmdbQuery').value.trim();
    const type = document.getElementById('tmdbSearchType').value;
    const status = document.getElementById('tmdbStatus');
    const resultsBox = document.getElementById('tmdbResults');
    const button = document.getElementById('tmdbSearchBtn');
    if (!query) return;
    button.disabled = true;
    resultsBox.classList.remove('d-none');
    document.getElementById('tmdbShowResultsBtn').classList.add('d-none');
    status.textContent = 'در حال جستجو در پایگاه داده TMDB...';
    resultsBox.innerHTML = '';
    try {
        const endpoint = type === 'multi' ? '/search/multi' : '/search/' + type;
        const data = await tmdbRequest(endpoint + '?query=' + encodeURIComponent(query) + '&language=fa-IR&include_adult=false&page=1');
        const results = (data.results || []).filter(x => x.media_type !== 'person' && (x.media_type || type) !== 'person').slice(0,12);
        if (!results.length) {
            status.textContent = 'نتیجه‌ای پیدا نشد. نام انگلیسی اثر را هم امتحان کن.';
            return;
        }
        status.textContent = results.length + ' نتیجه پیدا شد؛ برای افزودن، روی دکمه هر اثر بزن.';
        resultsBox.innerHTML = results.map((item, index) => {
            const mediaType = item.media_type || type;
            const title = item.title || item.name || item.original_title || item.original_name || 'بدون عنوان';
            const date = item.release_date || item.first_air_date || '';
            const poster = tmdbPoster(item.poster_path);
            return `<div class="col-6 col-md-4 col-xl-3">
                <article class="tmdb-result">
                    <img src="${safeImageUrl(poster)}" alt="پوستر ${escapeHTML(title)}" loading="lazy" onerror="this.src='https://placehold.co/300x450/0d1b2a/d6b56d?text=No+Poster'">
                    <div class="tmdb-result-body">
                        <div class="tmdb-result-title">${escapeHTML(title)}</div>
                        <div class="text-sub small">${mediaType === 'movie' ? 'فیلم' : 'سریال'} · ${escapeHTML(formatTMDBYear(date) || 'سال نامشخص')} · ⭐ ${Number(item.vote_average || 0).toFixed(1)}</div>
                        <div class="tmdb-result-overview">${escapeHTML(item.overview || 'توضیحی ثبت نشده است.')}</div>
                        <button class="btn btn-custom btn-sm mt-auto" type="button" onclick="addTMDBItem(${Number(item.id)}, '${mediaType}', ${index})"><i class="fa-solid fa-plus me-1"></i> افزودن به آرشیو</button>
                    </div>
                </article>
            </div>`;
        }).join('');
        window.tmdbCurrentResults = results;
    } catch (error) {
        status.textContent = error.message || 'خطایی در جستجو رخ داد.';
    } finally {
        button.disabled = false;
    }
}
function toggleTMDBResults(show) {
    const resultsBox = document.getElementById('tmdbResults');
    const showButton = document.getElementById('tmdbShowResultsBtn');
    if (show) {
        resultsBox.classList.remove('d-none');
        showButton.classList.add('d-none');
    } else {
        resultsBox.classList.add('d-none');
        showButton.classList.toggle('d-none', !((window.tmdbCurrentResults || []).length));
    }
}

async function addTMDBItem(tmdbId, mediaType, resultIndex) {
    const result = (window.tmdbCurrentResults || [])[resultIndex];
    if (!result) return;
    if (items.some(x => Number(x.tmdbId) === Number(tmdbId) && x.type === (mediaType === 'tv' ? 'series' : 'movie'))) {
        alert('این اثر قبلاً در آرشیوت ثبت شده است.');
        toggleTMDBResults(false);
        return;
    }
    const statusBox = document.getElementById('tmdbStatus');
    statusBox.textContent = 'در حال دریافت مشخصات کامل اثر...';
    try {
        const details = await tmdbRequest('/' + mediaType + '/' + tmdbId + '?language=fa-IR');
        const isSeries = mediaType === 'tv';
        const title = details.title || details.name || result.title || result.name || 'بدون عنوان';
        const seasons = isSeries ? (details.seasons || [])
            .filter(s => Number(s.season_number) > 0)
            .map(s => ({season:Number(s.season_number), totalEpisodes:Number(s.episode_count)||0, watchedEpisodes:0})) : [];
        const item = {
            id: Date.now() + Math.floor(Math.random()*1000),
            tmdbId: Number(tmdbId), title, originalTitle: details.original_title || details.original_name || '',
            type: isSeries ? 'series' : 'movie', status: 'plan',
            year: formatTMDBYear(details.release_date || details.first_air_date),
            rating: 0, tmdbRating: Number(details.vote_average)||0,
            poster: tmdbPoster(details.poster_path) || tmdbPoster(result.poster_path),
            backdrop: tmdbPoster(details.backdrop_path, 'w1280'),
            overview: details.overview || '', genres: (details.genres || []).map(g=>g.name),
            runtime: Number(details.runtime)||0,
            pinned:false, seasons, currentSeason:1
        };
        items.unshift(item);
        await saveToStorage();
        currentPage = 1;
        filterAndRender();
        statusBox.textContent = '«' + title + '» با موفقیت به آرشیو اضافه شد.';
        toggleTMDBResults(false);
    } catch (error) {
        statusBox.textContent = error.message || 'دریافت اطلاعات کامل اثر ناموفق بود.';
    }
}

async function restorePostersFromTMDB() {
    const token = getTMDBToken();
    if (!token) {
        alert('برای بازیابی پوسترها ابتدا توکن TMDB را در تنظیمات اتصال وارد کن.');
        document.getElementById('tmdbSettings')?.classList.add('show');
        document.getElementById('tmdbToken')?.focus();
        return;
    }
    const candidates = items.slice();
    if (!candidates.length) { alert('آرشیو خالی است.'); return; }
    if (!confirm(`پوسترهای ${candidates.length} اثر از TMDB دریافت و جایگزین شوند؟ پوسترهای دستی نیز جایگزین خواهند شد.`)) return;
    let restored = 0;
    const status = document.getElementById('tmdbStatus');
    for (let i = 0; i < candidates.length; i++) {
        const item = candidates[i];
        try {
            status.textContent = `بازیابی پوسترها: ${i + 1} از ${candidates.length} — ${item.title}`;
            const kind = item.type === 'series' ? 'tv' : 'movie';
            const data = await tmdbRequest(`/search/${kind}?query=${encodeURIComponent(item.title)}&include_adult=false&page=1`);
            const list = data.results || [];
            const year = String(item.year || '');
            const best = list.find(r => year && String(r.release_date || r.first_air_date || '').startsWith(year) && r.poster_path) || list.find(r => r.poster_path);
            if (best && best.poster_path) {
                item.poster = tmdbPoster(best.poster_path);
                item.tmdbId = item.tmdbId || best.id;
                restored++;
            }
        } catch (error) { console.warn('پوستر بازیابی نشد:', item.title, error); }
        await new Promise(resolve => setTimeout(resolve, 250));
    }
    await saveToStorage();
    filterAndRender();
    status.textContent = `بازیابی پوسترها تمام شد؛ ${restored} پوستر به‌روزرسانی شد.`;
    alert(`${restored} پوستر با موفقیت بازیابی شد.`);
}

function toggleTypeFields() {
    const type = document.getElementById('typeSelect').value;
    const seriesSec = document.getElementById('seriesSection');
    if (type === 'series') {
        seriesSec.classList.remove('d-none');
        generateSeasonInputs();
    } else {
        seriesSec.classList.add('d-none');
    }
}

function generateSeasonInputs() {
    const count = parseInt(document.getElementById('seasonCountInput').value) || 1;
    const container = document.getElementById('seasonDetailsContainer');
    container.innerHTML = '';
    for (let i = 1; i <= count; i++) {
        container.innerHTML += `
            <div class="input-group input-group-sm mb-1">
                <span class="input-group-text bg-dark text-sub border-secondary py-0">فصل ${i}</span>
                <input type="number" class="form-control season-ep-input" data-season="${i}" min="1" value="10" placeholder="قسمت‌ها">
            </div>
        `;
    }
}

function generateEditSeasonInputs(existingSeasons = []) {
    const count = parseInt(document.getElementById('editSeasonCountInput').value) || 1;
    const container = document.getElementById('editSeasonDetailsContainer');
    container.innerHTML = '';
    for (let i = 1; i <= count; i++) {
        let existingS = existingSeasons.find(s => s.season === i);
        let defaultEps = existingS ? existingS.totalEpisodes : 10;
        container.innerHTML += `
            <div class="input-group input-group-sm mb-1">
                <span class="input-group-text bg-dark text-sub border-secondary py-0">فصل ${i}</span>
                <input type="number" class="form-control edit-season-ep-input" data-season="${i}" min="1" value="${defaultEps}" placeholder="قسمت‌ها">
            </div>
        `;
    }
}

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(evt) {
            uploadedPosterBase64 = evt.target.result;
            const preview = document.getElementById('posterUploadPreview');
            if (preview) { preview.src = uploadedPosterBase64; preview.style.display = 'block'; }
        };
        reader.readAsDataURL(file);
    }
}

function handleEditFileUpload(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(evt) { editPosterBase64 = evt.target.result; };
        reader.readAsDataURL(file);
    }
}

function saveItem(e) {
    e.preventDefault();
    const title = document.getElementById('titleInput').value.trim();
    const type = document.getElementById('typeSelect').value;
    const status = document.getElementById('statusSelect').value;
    const year = document.getElementById('yearInput').value;
    let poster = uploadedPosterBase64 || 'https://via.placeholder.com/300x450/0d0d0d/ffffff?text=No+Cover';

    let seasonsData = [];
    if (type === 'series') {
        document.querySelectorAll('.season-ep-input').forEach(input => {
            seasonsData.push({
                season: parseInt(input.getAttribute('data-season')),
                totalEpisodes: parseInt(input.value) || 1,
                watchedEpisodes: 0
            });
        });
    }

    items.unshift({
        id: Date.now(), title, type, status, year, rating: 0, poster,
        pinned: false, seasons: seasonsData, currentSeason: 1
    });

    saveToStorage();
    currentPage = 1;
    filterAndRender();
    document.getElementById('mediaForm').reset();
    uploadedPosterBase64 = '';
    const posterPreview = document.getElementById('posterUploadPreview');
    if (posterPreview) { posterPreview.removeAttribute('src'); posterPreview.style.display = 'none'; }
    toggleTypeFields();
}

function changeStatus(id, newStatus) {
    const item = items.find(i => i.id === id);
    if (item) {
        item.status = newStatus;
        if (newStatus === 'completed' && item.type === 'series' && item.seasons) {
            item.seasons.forEach(s => s.watchedEpisodes = s.totalEpisodes);
        }
        saveToStorage();
        filterAndRender();
    }
}

function setRating(id, ratingValue) {
    const item = items.find(i => i.id === id);
    if (item) {
        item.rating = item.rating === ratingValue ? 0 : ratingValue;
        saveToStorage();
        renderItems();
    }
}

function openEditModal(id) {
    const item = items.find(i => i.id === id);
    if (!item) return;

    document.getElementById('editId').value = item.id;
    document.getElementById('editTitle').value = item.title;
    document.getElementById('editYear').value = item.year || '';
    document.getElementById('editRating').value = item.rating || 0;
    editPosterBase64 = '';
    document.getElementById('editPosterFile').value = '';

    const editSeriesSec = document.getElementById('editSeriesSection');
    if (item.type === 'series') {
        editSeriesSec.classList.remove('d-none');
        document.getElementById('editSeasonCountInput').value = item.seasons ? item.seasons.length : 1;
        generateEditSeasonInputs(item.seasons || []);
    } else {
        editSeriesSec.classList.add('d-none');
    }

    new bootstrap.Modal(document.getElementById('editModal')).show();
}

function saveEdit() {
    const id = parseInt(document.getElementById('editId').value);
    const item = items.find(i => i.id === id);
    if (item) {
        item.title = document.getElementById('editTitle').value.trim();
        item.year = document.getElementById('editYear').value.trim();
        item.rating = parseFloat(document.getElementById('editRating').value) || 0;
        
        if (item.type === 'series') {
            let newSeasons = [];
            document.querySelectorAll('.edit-season-ep-input').forEach((input, index) => {
                let seasonNum = index + 1;
                let newTotal = parseInt(input.value) || 1;
                let existing = (item.seasons || []).find(s => s.season === seasonNum);
                let watched = existing ? Math.min(existing.watchedEpisodes, newTotal) : 0;
                newSeasons.push({ season: seasonNum, totalEpisodes: newTotal, watchedEpisodes: watched });
            });
            item.seasons = newSeasons;
            if (item.currentSeason > newSeasons.length) item.currentSeason = Math.max(1, newSeasons.length);
        }

        if (editPosterBase64) item.poster = editPosterBase64;

        saveToStorage();
        filterAndRender();
        bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
    }
}

function updateEpisode(id, delta) {
    const item = items.find(i => i.id === id);
    if (!item || item.type !== 'series' || !Array.isArray(item.seasons)) return;

    const sIndex = (item.currentSeason || 1) - 1;
    if (!item.seasons[sIndex]) return;

    let currentS = item.seasons[sIndex];
    let newWatched = currentS.watchedEpisodes + delta;

    if (newWatched >= 0 && newWatched <= currentS.totalEpisodes) {
        currentS.watchedEpisodes = newWatched;
        let totalEps = 0, watchedEps = 0;
        item.seasons.forEach(s => { totalEps += s.totalEpisodes; watchedEps += s.watchedEpisodes; });

        if (watchedEps === totalEps && totalEps > 0 && delta > 0) {
            item.status = 'completed';
            triggerCongrats('تمام سریال', `شما تمام قسمت‌های سریال <strong class="text-main-color">${escapeHTML(item.title)}</strong> را به پایان رساندید!`);
        } else if (newWatched === currentS.totalEpisodes && delta > 0) {
            triggerCongrats(`فصل ${currentS.season}`, `شما فصل ${currentS.season} سریال <strong class="text-main-color">${escapeHTML(item.title)}</strong> را کامل کردید!`);
            if (sIndex + 1 < item.seasons.length) item.currentSeason++;
        }

        saveToStorage();
        renderItems();
    }
}

function setWatchedEpisode(id, value) {
    const item = items.find(i => i.id === id);
    if (!item || item.type !== 'series' || !Array.isArray(item.seasons)) return;
    const season = item.seasons.find(s => Number(s.season) === Number(item.currentSeason || 1));
    if (!season) return;
    const next = Math.max(0, Math.min(Number(season.totalEpisodes) || 0, parseInt(value, 10) || 0));
    season.watchedEpisodes = next;
    const total = item.seasons.reduce((sum, s) => sum + (Number(s.totalEpisodes) || 0), 0);
    const watched = item.seasons.reduce((sum, s) => sum + (Number(s.watchedEpisodes) || 0), 0);
    if (total > 0 && watched >= total) {
        item.status = 'completed';
    } else if (watched > 0) {
        item.status = 'watching';
    }
    saveToStorage();
    renderItems();
}

function triggerCongrats(titleHeader, bodyHTML) {
    document.getElementById('congratsModalTitle').innerText = `تبریک! (${titleHeader}) 🎉`;
    document.getElementById('congratsModalBody').innerHTML = bodyHTML;
    document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    
    new bootstrap.Modal(document.getElementById('congratsModal')).show();
    if (typeof confetti === 'function') confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
}

function changeCurrentSeason(id, seasonNum) {
    const item = items.find(i => i.id === id);
    if (item) {
        const maxSeason = item.seasons?.length || 1;
        item.currentSeason = Math.min(maxSeason, Math.max(1, parseInt(seasonNum) || 1));
        saveToStorage();
        renderItems();
    }
}

function deleteItem(id) {
    if (confirm('آیا از حذف این مورد مطمئن هستید؟')) {
        items = items.filter(i => i.id !== id);
        saveToStorage();
        filterAndRender();
    }
}

function exportData() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(items, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `media_backup.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

function importData(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async function(evt) {
        try {
            const imported = JSON.parse(evt.target.result);
            if (!Array.isArray(imported)) throw new Error('ساختار فایل باید آرایه JSON باشد.');
            if (!imported.every(item => item && typeof item === 'object' && typeof item.title === 'string')) {
                throw new Error('ساختار یکی از موارد آرشیو معتبر نیست.');
            }
            items = imported.map((item, index) => sanitizeItem({
                ...item,
                id: Number.isFinite(Number(item.id)) ? Number(item.id) : Date.now() + index,
            })).filter(Boolean);
            await saveToStorage();
            filterAndRender();
            alert('آرشیو با موفقیت بازیابی شد.');
        } catch(err) {
            console.error('خطا در وارد کردن فایل:', err);
            alert('وارد کردن فایل ناموفق بود: ' + (err.message || 'خطای ناشناخته'));
        } finally {
            e.target.value = '';
        }
    };
    reader.onerror = () => alert('مرورگر نتوانست فایل را بخواند.');
    reader.readAsText(file);
}

function filterAndRender() {
    updateStatsAndCounts();
    const search = document.getElementById('filterSearch').value.trim().toLocaleLowerCase('fa');
    const sortBy = document.getElementById('sortBy').value;

    filteredItems = items.filter(item => {
        const matchesSearch = String(item.title || '').toLocaleLowerCase('fa').includes(search);
        const matchesStatus = activeTabStatus === 'all' || item.status === activeTabStatus;
        const matchesType = activeTypeFilter === 'all' || item.type === activeTypeFilter;
        return matchesSearch && matchesStatus && matchesType;
    });

    filteredItems.sort((a, b) => {
        if (a.pinned !== b.pinned) return b.pinned ? 1 : -1;
        if (sortBy === 'newest') return b.id - a.id;
        if (sortBy === 'oldest') return a.id - b.id;
        if (sortBy === 'highest') return (b.rating || 0) - (a.rating || 0);
        if (sortBy === 'lowest') return (a.rating || 0) - (b.rating || 0);
        return 0;
    });

    renderItems();
}

function renderItems() {
    updateStatsAndCounts();
    const grid = document.getElementById('cardsGrid');
    grid.innerHTML = '';

    if (filteredItems.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center py-5"><div class="fs-1 mb-2">🍿</div><h6 class="fw-bold text-white mb-1">چیزی پیدا نشد!</h6></div>`;
        document.getElementById('paginationNav').classList.add('d-none');
        return;
    }

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    if (currentPage > totalPages) currentPage = totalPages || 1;

    const pageItems = filteredItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    pageItems.forEach((item, idx) => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-sm-6';
        col.style.setProperty('--card-index', String(idx));

        let seriesControlHTML = '';
        if (item.type === 'series' && item.seasons && item.seasons.length > 0) {
            const curSIndex = Math.min((item.currentSeason || 1) - 1, item.seasons.length - 1);
            const curSeason = item.seasons[curSIndex] || item.seasons[0];
            let totalEps = 0, watchedEps = 0;
            item.seasons.forEach(s => { totalEps += s.totalEpisodes; watchedEps += s.watchedEpisodes; });
            const totalPercent = totalEps > 0 ? Math.min(100, Math.round((watchedEps / totalEps) * 100)) : 0;
            const seasonPercent = curSeason.totalEpisodes > 0
                ? Math.min(100, Math.round((curSeason.watchedEpisodes / curSeason.totalEpisodes) * 100))
                : 0;

            let seasonOptions = item.seasons.map(s => `<option value="${s.season}" ${s.season === item.currentSeason ? 'selected' : ''}>فصل ${s.season}</option>`).join('');

            seriesControlHTML = `
                <div class="p-2 rounded" style="background: rgba(0,0,0,0.3); border: 1px solid var(--border-color);">
                    <div class="d-flex justify-content-between align-items-center mb-1.5">
                        <select class="form-select form-select-sm w-auto py-0 px-2 fs-7 fw-bold" onchange="changeCurrentSeason(${item.id}, this.value)">${seasonOptions}</select>
                        <div class="btn-group btn-group-sm align-items-center">
                            <button class="btn btn-outline-light py-0 px-2 fw-bold" onclick="updateEpisode(${item.id}, -1)" title="یک قسمت عقب">−</button>
                            <input class="form-control form-control-sm series-current-episode py-0 px-1" type="number" min="0" max="${curSeason.totalEpisodes}" value="${curSeason.watchedEpisodes}" aria-label="قسمت فعلی" onchange="setWatchedEpisode(${item.id}, this.value)">
                            <span class="small text-sub px-1">/ ${curSeason.totalEpisodes}</span>
                            <button class="btn btn-outline-light py-0 px-2 fw-bold" onclick="updateEpisode(${item.id}, 1)" title="یک قسمت جلو">+</button>
                        </div>
                    </div>
                    <div class="d-flex justify-content-between series-progress-label"><span>پیشرفت فصل ${curSeason.season}</span><strong>${seasonPercent}%</strong></div>
                    <div class="progress mb-2"><div class="progress-bar" style="width: ${seasonPercent}%"></div></div>
                    <div class="d-flex justify-content-between series-progress-label"><span>پیشرفت کل سریال</span><strong>${totalPercent}%</strong></div>
                    <div class="progress"><div class="progress-bar" style="width:${totalPercent}%"></div></div>
                </div>
            `;
        }

        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            let fullVal = i * 2, halfVal = fullVal - 1;
            let icon = '<i class="fa-regular fa-star"></i>';
            if ((item.rating || 0) >= fullVal) icon = '<i class="fa-solid fa-star"></i>';
            else if ((item.rating || 0) >= halfVal) icon = '<i class="fa-solid fa-star-half-stroke"></i>';
            starsHTML += `<div class="star-box" onclick="handleStarClick(event, ${item.id}, ${i})">${icon}</div>`;
        }

        const imdbDisplay = item.imdbRating && item.imdbRating !== 'N/A' ? escapeHTML(item.imdbRating) : '—';
        const imdbTitle = item.imdbRating && item.imdbRating !== 'N/A'
            ? 'امتیاز ثبت‌شده در IMDb'
            : 'امتیاز IMDb هنوز دریافت نشده؛ از تنظیمات اتصال کلید OMDb را وارد کن.';
        const imdbHref = item.imdbID
            ? `href="https://www.imdb.com/title/${escapeHTML(item.imdbID)}/" target="_blank" rel="noopener"`
            : 'href="javascript:void(0)"';

        col.innerHTML = `
            <div class="glass-card movie-card ${item.pinned ? 'pinned' : ''}">
                <button class="pin-btn ${item.pinned ? 'active' : ''}" onclick="togglePin(${item.id})" title="سنجاق"><i class="fa-solid fa-thumbtack"></i></button>
                <div class="poster-container">
                    <img loading="lazy" src="${safeImageUrl(item.poster)}" class="poster-img" onerror="this.onerror=null;this.src='https://placehold.co/300x450/0d1b2a/d6b56d?text=Poster+Unavailable'">
                    <span class="type-badge">${item.type === 'movie' ? 'سینمایی' : 'سریال'}</span>
                    <a class="imdb-score ${item.imdbRating && item.imdbRating !== 'N/A' ? 'has-rating' : 'no-rating'}" ${imdbHref} title="${imdbTitle}" onclick="event.stopPropagation()">
                        <i class="fa-brands fa-imdb"></i><strong>${imdbDisplay}</strong>
                    </a>
                </div>
                <div class="card-content">
                    <div>
                        <h6 class="movie-title">${escapeHTML(item.title)}</h6>
                        <span class="text-sub small fw-bold">${item.year || 'نامشخص'}</span>
                    </div>

                    <div class="d-flex gap-2">
                        <select class="form-select form-select-sm status-select-card status-${item.status}" onchange="changeStatus(${item.id}, this.value)">
                            <option value="plan" ${item.status === 'plan' ? 'selected' : ''}>می‌خواهم ببینم</option>
                            <option value="downloaded" ${item.status === 'downloaded' ? 'selected' : ''}>دانلود شده</option>
                            <option value="watching" ${item.status === 'watching' ? 'selected' : ''}>در حال تماشا</option>
                            <option value="completed" ${item.status === 'completed' ? 'selected' : ''}>دیده شده</option>
                        </select>
                        ${item.type === 'movie' && item.status !== 'completed' ? `<button class="btn-watched-quick" onclick="markAsWatchedQuick(${item.id})" title="دیده شد"><i class="fa-solid fa-check"></i></button>` : ''}
                    </div>

                    <div class="d-flex align-items-center justify-content-between p-1.5 rounded" style="background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.05);">
                        <span class="text-sub small fw-bold" style="font-size: 0.75rem;">امتیاز:</span>
                        <div class="d-flex align-items-center gap-1">
                            <div class="star-rating-container">${starsHTML}</div>
                            <small class="text-main-color fw-bold" style="font-size: 0.8rem;">(${item.rating || 0})</small>
                        </div>
                    </div>

                    ${seriesControlHTML}

                    <div class="pt-2 d-flex justify-content-between align-items-center border-top border-secondary border-opacity-25 mt-auto">
                        <button class="btn btn-sm btn-outline-light rounded-pill py-1 px-2 fs-7 fw-bold" onclick="openCinemaMode(${item.id})" title="حالت سینمایی"><i class="fa-solid fa-expand me-1"></i>سینمایی</button>
                        <div>
                            <button class="btn btn-sm btn-outline-light rounded-circle p-1 px-2 fs-7 me-1" onclick="openEditModal(${item.id})" title="ویرایش"><i class="fa-solid fa-pen"></i></button>
                            <button class="btn btn-sm btn-outline-danger rounded-circle p-1 px-2 fs-7" onclick="deleteItem(${item.id})" title="حذف"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(col);
    });

    renderPagination(totalPages);
}

function handleStarClick(event, id, starIndex) {
    const rect = event.currentTarget.getBoundingClientRect();
    setRating(id, (event.clientX - rect.left < rect.width / 2) ? (starIndex * 2 - 1) : (starIndex * 2));
}

function renderPagination(totalPages) {
    const nav = document.getElementById('paginationNav');
    const ul = document.getElementById('pagination');
    ul.innerHTML = '';
    if (totalPages <= 1) { nav.classList.add('d-none'); return; }
    nav.classList.remove('d-none');
    for (let i = 1; i <= totalPages; i++) {
        const li = document.createElement('li');
        li.className = `page-item ${i === currentPage ? 'active' : ''}`;
        const a = document.createElement('a');
        a.className = 'page-link';
        a.href = '#';
        a.textContent = i;
        a.addEventListener('click', (e) => {
            e.preventDefault();
            currentPage = i;
            filterAndRender();
        });
        li.appendChild(a);
        ul.appendChild(li);
    }
}

// ---------- راه‌اندازی ----------
toggleTypeFields();
document.getElementById('tmdbSearchForm').addEventListener('submit', searchTMDB);
const tmdbTokenField = document.getElementById('tmdbToken');
if (tmdbTokenField) tmdbTokenField.value = '';

loadSavedItems().then(() => {
    updateStatsAndCounts();
    filterAndRender();
});
