const peaks = [
  ['Говерла', 2061, 'Європа'], ['Еверест', 8849, 'Азія'], ['Кіліманджаро', 5895, 'Африка'],
  ['К2', 8611, 'Азія'], ['Монблан', 4806, 'Європа'], ['Канченджанга', 8586, 'Азія'],
  ['Лхоцзе', 8516, 'Азія'], ['Аконкагуа', 6961, 'Південна Америка'], ['Макалу', 8485, 'Азія'],
  ['Чо-Ойю', 8188, 'Азія'], ['Ельбрус', 5642, 'Європа'], ['Дхаулагірі', 8167, 'Азія'],
  ['Манаслу', 8163, 'Азія'], ['Деналі', 6190, 'Північна Америка'], ['Нанга-Парбат', 8126, 'Азія'],
  ['Аннапурна', 8091, 'Азія'], ['Гашербрум I', 8080, 'Азія'], ['Броуд-пік', 8051, 'Азія'],
  ['Гашербрум II', 8035, 'Азія'], ['Шишабангма', 8027, 'Азія']
];

const PER_PAGE = 6;

let currentPage = Number(localStorage.getItem('peaksPage')) || 1;
let currentRegion = 'all';
let currentSort = 'none';

const regionEl = document.getElementById('region');
const sortEl = document.getElementById('sort');
const infoEl = document.getElementById('info');
const cardsEl = document.getElementById('cards');
const paginationEl = document.getElementById('pagination');

const chart = new Chart(document.getElementById('chart'), {
  type: 'bar',
  data: {
    labels: [],
    datasets: [{
      label: 'Висота, м',
      data: [],
      backgroundColor: '#4f7a3a'
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true }
    }
  }
});

function fillRegions() {
  const regions = [...new Set(peaks.map(p => p[2]))];
  regionEl.innerHTML = '<option value="all">Усі</option>';
  regions.forEach(r => {
    regionEl.innerHTML += `<option value="${r}">${r}</option>`;
  });
}
function getList() {
  let list = peaks.filter(p => currentRegion === 'all' || p[2] === currentRegion);

  if (currentSort === 'asc') {
    list.sort((a, b) => a[1] - b[1]);
  } else if (currentSort === 'desc') {
    list.sort((a, b) => b[1] - a[1]);
  }

  return list;
}

function renderCards(items) {
  cardsEl.innerHTML = items.map(p => `
    <div class="card">
      <h2>${p[0]}</h2>
      <p class="height">${p[1]} м</p>
      <p class="region">${p[2]}</p>
    </div>
  `).join('');
}

function renderPagination(totalPages) {
  let html = `<button data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>Назад</button>`;

  for (let i = 1; i <= totalPages; i++) {
    const active = i === currentPage ? 'active' : '';
    html += `<button class="${active}" data-page="${i}">${i}</button>`;
  }

  html += `<button data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Вперед</button>`;
  paginationEl.innerHTML = html;
}

function updateChart(items) {
  chart.data.labels = items.map(p => p[0]);
  chart.data.datasets[0].data = items.map(p => p[1]);
  chart.update();
}
function render() {
  const list = getList();
  const totalPages = Math.max(1, Math.ceil(list.length / PER_PAGE));

  if (currentPage > totalPages) {
    currentPage = totalPages;
  }

  const start = (currentPage - 1) * PER_PAGE;
  const pageItems = list.slice(start, start + PER_PAGE);

  infoEl.textContent = `Показано ${start + 1}–${start + pageItems.length} з ${list.length} вершин`;
  renderCards(pageItems);
  renderPagination(totalPages);
  updateChart(pageItems);

  localStorage.setItem('peaksPage', currentPage);
}

paginationEl.addEventListener('click', (e) => {
  const page = e.target.dataset.page;
  if (page && !e.target.disabled) {
    currentPage = Number(page);
    render();
  }
});

regionEl.addEventListener('change', () => {
  currentRegion = regionEl.value;
  currentPage = 1;
  render();
});

sortEl.addEventListener('change', () => {
  currentSort = sortEl.value;
  currentPage = 1;
  render();
});


fillRegions();
render();