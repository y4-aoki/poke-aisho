const TYPES = [
  { id: 'normal', name: 'ノーマル', icon: '◯', color: '#9e9e8f', text: '#fff' },
  { id: 'fire', name: 'ほのお', icon: '🔥', color: '#ef5350', text: '#fff' },
  { id: 'water', name: 'みず', icon: '💧', color: '#42a5f5', text: '#fff' },
  { id: 'electric', name: 'でんき', icon: '⚡', color: '#fbc02d', text: '#263238' },
  { id: 'grass', name: 'くさ', icon: '🌿', color: '#66bb6a', text: '#fff' },
  { id: 'ice', name: 'こおり', icon: '❄️', color: '#80deea', text: '#263238' },
  { id: 'fighting', name: 'かくとう', icon: '✊', color: '#c62828', text: '#fff' },
  { id: 'poison', name: 'どく', icon: '☠️', color: '#ab47bc', text: '#fff' },
  { id: 'ground', name: 'じめん', icon: '⛰️', color: '#d4a94f', text: '#263238' },
  { id: 'flying', name: 'ひこう', icon: '🪽', color: '#90a4e8', text: '#263238' },
  { id: 'psychic', name: 'エスパー', icon: '🔮', color: '#ec407a', text: '#fff' },
  { id: 'bug', name: 'むし', icon: '🐛', color: '#9eaa28', text: '#263238' },
  { id: 'rock', name: 'いわ', icon: '🪨', color: '#a68b45', text: '#fff' },
  { id: 'ghost', name: 'ゴースト', icon: '👻', color: '#66558c', text: '#fff' },
  { id: 'dragon', name: 'ドラゴン', icon: '🐲', color: '#5c4ec7', text: '#fff' },
  { id: 'dark', name: 'あく', icon: '🌙', color: '#5d514c', text: '#fff' },
  { id: 'steel', name: 'はがね', icon: '⚙️', color: '#78909c', text: '#fff' },
  { id: 'fairy', name: 'フェアリー', icon: '✨', color: '#f48fb1', text: '#263238' },
];

const MATCHUPS = {
  normal:   { strong: [], weak: ['rock', 'steel'], none: ['ghost'] },
  fire:     { strong: ['grass', 'ice', 'bug', 'steel'], weak: ['fire', 'water', 'rock', 'dragon'], none: [] },
  water:    { strong: ['fire', 'ground', 'rock'], weak: ['water', 'grass', 'dragon'], none: [] },
  electric: { strong: ['water', 'flying'], weak: ['electric', 'grass', 'dragon'], none: ['ground'] },
  grass:    { strong: ['water', 'ground', 'rock'], weak: ['fire', 'grass', 'poison', 'flying', 'bug', 'dragon', 'steel'], none: [] },
  ice:      { strong: ['grass', 'ground', 'flying', 'dragon'], weak: ['fire', 'water', 'ice', 'steel'], none: [] },
  fighting: { strong: ['normal', 'ice', 'rock', 'dark', 'steel'], weak: ['poison', 'flying', 'psychic', 'bug', 'fairy'], none: ['ghost'] },
  poison:   { strong: ['grass', 'fairy'], weak: ['poison', 'ground', 'rock', 'ghost'], none: ['steel'] },
  ground:   { strong: ['fire', 'electric', 'poison', 'rock', 'steel'], weak: ['grass', 'bug'], none: ['flying'] },
  flying:   { strong: ['grass', 'fighting', 'bug'], weak: ['electric', 'rock', 'steel'], none: [] },
  psychic:  { strong: ['fighting', 'poison'], weak: ['psychic', 'steel'], none: ['dark'] },
  bug:      { strong: ['grass', 'psychic', 'dark'], weak: ['fire', 'fighting', 'poison', 'flying', 'ghost', 'steel', 'fairy'], none: [] },
  rock:     { strong: ['fire', 'ice', 'flying', 'bug'], weak: ['fighting', 'ground', 'steel'], none: [] },
  ghost:    { strong: ['psychic', 'ghost'], weak: ['dark'], none: ['normal'] },
  dragon:   { strong: ['dragon'], weak: ['steel'], none: ['fairy'] },
  dark:     { strong: ['psychic', 'ghost'], weak: ['fighting', 'dark', 'fairy'], none: [] },
  steel:    { strong: ['ice', 'rock', 'fairy'], weak: ['fire', 'water', 'electric', 'steel'], none: [] },
  fairy:    { strong: ['fighting', 'dragon', 'dark'], weak: ['fire', 'poison', 'steel'], none: [] },
};

const typeById = Object.fromEntries(TYPES.map(type => [type.id, type]));
let attackType = null;
let defendType = null;

const attackTypes = document.querySelector('#attackTypes');
const defendTypes = document.querySelector('#defendTypes');
const result = document.querySelector('#result');
const resultFace = document.querySelector('#resultFace');
const resultTitle = document.querySelector('#resultTitle');
const resultText = document.querySelector('#resultText');
const resetButton = document.querySelector('#resetButton');
const learnList = document.querySelector('#learnList');

function typeButton(type, side) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'type-button';
  button.dataset.type = type.id;
  button.dataset.side = side;
  button.style.setProperty('--type-color', type.color);
  button.style.setProperty('--text-color', type.text);
  button.setAttribute('aria-pressed', 'false');
  button.innerHTML = `<span class="type-icon" aria-hidden="true">${type.icon}</span><span class="type-name">${type.name}</span>`;
  button.addEventListener('click', () => selectType(side, type.id));
  return button;
}

function selectType(side, typeId) {
  if (side === 'attack') attackType = typeId;
  if (side === 'defend') defendType = typeId;

  document.querySelectorAll(`.type-button[data-side="${side}"]`).forEach(button => {
    const isSelected = button.dataset.type === typeId;
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });

  showResult();
}

function showResult() {
  result.className = 'result';

  if (!attackType || !defendType) {
    result.classList.add('result-wait');
    resultFace.textContent = '👆';
    resultTitle.textContent = 'あと 1つ えらんでね';
    resultText.textContent = 'わざと あいて、どちらも えらぼう';
    return;
  }

  const matchup = MATCHUPS[attackType];
  const attack = typeById[attackType];
  const defend = typeById[defendType];

  if (matchup.none.includes(defendType)) {
    result.classList.add('result-none');
    resultFace.textContent = '🛑';
    resultTitle.textContent = 'こうか なし！';
    resultText.textContent = `${attack.name} → ${defend.name} は ダメージ 0`;
  } else if (matchup.strong.includes(defendType)) {
    result.classList.add('result-super');
    resultFace.textContent = '😆';
    resultTitle.textContent = 'ばつぐん！';
    resultText.textContent = `${attack.name} → ${defend.name} は とっても つよい！`;
  } else if (matchup.weak.includes(defendType)) {
    result.classList.add('result-notvery');
    resultFace.textContent = '😕';
    resultTitle.textContent = 'いまひとつ';
    resultText.textContent = `${attack.name} → ${defend.name} は よわめだよ`;
  } else {
    result.classList.add('result-normal');
    resultFace.textContent = '🙂';
    resultTitle.textContent = 'ふつう';
    resultText.textContent = `${attack.name} → ${defend.name} は いつもどおり`;
  }
}

function reset() {
  attackType = null;
  defendType = null;
  document.querySelectorAll('.type-button.selected').forEach(button => {
    button.classList.remove('selected');
    button.setAttribute('aria-pressed', 'false');
  });
  result.className = 'result result-wait';
  resultFace.textContent = '👆';
  resultTitle.textContent = '2つの タイプを えらんでね';
  resultText.textContent = 'えらぶと ここに けっかが でるよ';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function makeChip(typeId) {
  const type = typeById[typeId];
  const chip = document.createElement('span');
  chip.className = 'learn-chip';
  chip.style.setProperty('--type-color', type.color);
  chip.style.setProperty('--text-color', type.text);
  chip.textContent = `${type.icon} ${type.name}`;
  return chip;
}

function renderLearnList() {
  const favorites = [
    ['fire', 'grass'], ['water', 'fire'], ['grass', 'water'], ['electric', 'water'],
    ['ice', 'dragon'], ['fighting', 'normal'], ['ground', 'electric'], ['psychic', 'poison'],
    ['rock', 'flying'], ['ghost', 'psychic'], ['fairy', 'dragon'], ['steel', 'fairy'],
  ];

  favorites.forEach(([attack, defend]) => {
    const row = document.createElement('div');
    row.className = 'learn-row';
    row.append(makeChip(attack));
    const arrow = document.createElement('span');
    arrow.className = 'learn-arrow';
    arrow.textContent = '→';
    row.append(arrow, makeChip(defend));
    learnList.append(row);
  });
}

TYPES.forEach(type => {
  attackTypes.append(typeButton(type, 'attack'));
  defendTypes.append(typeButton(type, 'defend'));
});
renderLearnList();
resetButton.addEventListener('click', reset);
