// launcher entry points

// ==== config / state ====
const APPS_URL = 'apps.json';

// ==== Load apps.json ====
async function loadApps() {
    const response = await fetch(APPS_URL);
    if (!response.ok) {
        throw new Error(`Could not load ${APPS_URL} (HTTP ${response.status}).`);
    }

    let data;
    try{
        data = await response.json();
    }catch (error){
        throw new Error(`Could not parse ${APPS_URL} (JSON error: ${error.message}).`);
    }

    const validApp = (app) => app && app.id && app.name && app.icon && app.url;
    const validRow = (row) => row && row.id && row.title && Array.isArray(row.apps) && row.apps.every(validApp);
    
    if (!Array.isArray(data?.rows) || !data.rows.every(validRow)) {
        throw new Error(`${APPS_URL} has a missing or incomplete row or app. Check it against apps.schema.json.`);
    }

    return data;
}

// ==== Render tiles ====
function createTile(app){
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'title';
    tile.setAttribute('role', 'gridcell');
    tile.dataset.id = app.id;

    const icon = document.createElement('img');
    icon.className = 'tile-icon';
    icon.src = app.icon;
    icon.alt = app.name;

    //keeps tiles a sane size until style.css takes over
    icon.width = 160;
    icon.height = 160;

    tile.appendChild(icon);
    return tile;
}

// ==== Focus management / backdrop ====
function setFocus(index){
    // TODO
}

// ==== Keyboard / spatial navigation ====
function initKeyboardNav() {
    // TODO
}

// ==== Gamepad API polling ====
function initGamepad() {
    // TODO
}

// ==== Launch a tile ====
function launchApp(app){
    // TODO
}

// ==== Init ====
async function init() {
    // TODO   
}

init();