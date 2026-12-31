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

    tile.append(icon);
    // buttons also fire click on Enter and Space
    tile.addEventListener('click', () => launchApp(app));
    return tile;
}

function createRow(row){
    const section = document.createElement('section');
    section.className = 'row';
    section.dataset.id = row.id;

    const title = document.createElement('h2');
    title.className = 'row-title';
    title.textContent = row.title;

    // rendered even when empty, so the row keeps its place in the grid
    const tiles = document.createElement('div');
    tiles.className = 'row-tiles';
    tiles.setAttribute('role', 'row');
    tiles.setAttribute('aria-label', row.title);
    tiles.append(...row.apps.map(createTile));

    section.append(title, tiles);
    return section;
}

function renderGrid(apps){

    document.getElementById('grid').replaceChildren(...apps.rows.map(createRow));

}

function renderError(error){

    const message = document.createElement('p');
    message.className = 'load-error';
    message.setAttribute('role', 'alert');

    message.textContent = location.protocol === 'file:'
        ? 'Apps cannot load from a file. Serve the launcher folder from localhost and open that address.'
        : error.message;

    document.getElementById('grid').replaceChildren(message);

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
    // same tab: kiosk mode has no tab bar to switch back with
    window.location.assign(app.url);
}

// ==== Init ====
async function init() {
    try{
        renderGrid(await loadApps());
    } catch (error) {
        console.log(error);
        renderError(error);
    }
}

init();