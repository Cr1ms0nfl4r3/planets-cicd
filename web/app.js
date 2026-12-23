const get = id => document.getElementById(id);
const form = get('form');
const key = 'planets-table-v1';
let planets = JSON.parse(localStorage.getItem(key)) || DATA.planets;
let editing = null;

document.title = get('title').textContent = DATA.title;
for (const type of DATA.types) {
  get('filter').add(new Option(type.name, type.id));
  get('type').add(new Option(type.name, type.id));
}

function render() {
  const query = get('query').value.trim().toLowerCase();
  const type = Number(get('filter').value);
  const rows = get('rows');
  rows.replaceChildren();

  for (const p of planets) {
    if (type && p.type_id !== type) continue;
    if (!(p.name + ' ' + p.moons).toLowerCase().includes(query)) continue;

    const row = rows.insertRow();
    row.insertCell().textContent = p.name;
    row.insertCell().textContent = DATA.types.find(t => t.id === p.type_id).name;
    row.insertCell().textContent = p.diameter.toLocaleString('ru-RU');
    row.insertCell().textContent = p.moons || '—';
    const actions = row.insertCell();
    const edit = document.createElement('button');
    edit.textContent = 'Изменить';
    edit.onclick = () => openForm(p);
    const remove = document.createElement('button');
    remove.textContent = 'Удалить';
    remove.onclick = () => {
      if (confirm('Удалить планету «' + p.name + '»?')) {
        planets = planets.filter(item => item.id !== p.id);
        save();
      }
    };
    actions.append(edit, remove);
  }
  get('count').textContent = rows.rows.length ? 'Показано записей — ' + rows.rows.length : 'Ничего не найдено';
}

function save() {
  localStorage.setItem(key, JSON.stringify(planets));
  render();
}

function openForm(p) {
  editing = p;
  get('caption').textContent = p ? 'Изменение планеты' : 'Добавление планеты';
  form.elements.planet.value = p ? p.name : '';
  get('type').value = p ? p.type_id : (get('filter').value || 1);
  form.elements.diameter.value = p ? p.diameter : '';
  form.elements.moons.value = p ? p.moons : '';
  get('editor').showModal();
}

form.onsubmit = event => {
  event.preventDefault();
  const name = form.elements.planet.value.trim();
  if (!name) return alert('Введите название');
  if (planets.some(p => p !== editing && p.name.toLowerCase() === name.toLowerCase())) {
    return alert('Такая планета уже есть');
  }
  const record = {
    id: editing ? editing.id : Date.now(),
    name: name,
    type_id: Number(get('type').value),
    diameter: Number(form.elements.diameter.value),
    moons: form.elements.moons.value.trim()
  };
  if (editing) planets[planets.indexOf(editing)] = record;
  else planets.push(record);
  get('editor').close();
  get('query').value = get('filter').value = '';
  save();
};

get('add').onclick = () => openForm(null);
get('cancel').onclick = () => get('editor').close();
get('query').oninput = render;
get('filter').onchange = render;
render();
