const pieces = [
  ['green-gold', 'Green & Gold Dress', 'Garments', 'Geometric print with a gathered waist and ruffled hem.'],
  ['red-gown', 'Red Evening Gown', 'Garments', 'Thin shoulder straps and a full, gathered skirt with a sheer outer layer.'],
  ['yellow-bonnet', 'Yellow Bonnet', 'Headwear', 'A wide, structured brim with a gathered crown.'],
  ['printed-bonnet', 'Printed Bonnet', 'Headwear', 'A broad brim in blue and orange circle-print fabric.'],
  ['floral-dress', 'Red Floral Dress', 'Garments', 'A belted waist and a full skirt in a bold floral print.'],
  ['puff-dress', 'Printed Puff-Sleeve Dress', 'Garments', 'A fitted printed dress with gathered sleeves.'],
  ['teal-wrap', 'Teal Bow Headwrap', 'Headwear', 'Gathered folds and a side bow in deep teal.'],
  ['navy-wrap', 'Navy Headwrap', 'Headwear', 'Layered folds give the headwrap its shape.'],
  ['tote-slippers', 'Quilted Tote & Slippers', 'Accessories', 'A yellow quilted tote styled with green-and-gold slippers.'],
  ['striped-slippers', 'Striped Slippers', 'Accessories', 'Green and yellow stripes finished with dark binding.'],
  ['red-slippers', 'Red Print Slippers', 'Accessories', 'Red, black and white printed uppers with dark quilted footbeds.'],
  ['green-slippers', 'Green & Gold Slippers', 'Accessories', 'Geometric print slippers with contrasting black trim.'],
  ['slipper-trio', 'Slipper Variations', 'Accessories', 'Three versions in olive, striped print and red patterned fabric.'],
  ['runway-red', 'Black & Red Runway Look', 'Runway', 'A cropped off-shoulder top with red accents and red cargo trousers.'],
  ['runway-cream', 'Cream Runway Set', 'Runway', 'A cream top and skirt with contrasting dark trim.'],
  ['pleated', 'Burgundy Pleats', 'Garments', 'A flat-lay view of the waist seam and wide skirt pleats.']
];
const featuredPieces = new Set(['red-gown', 'green-gold', 'yellow-bonnet', 'tote-slippers']);
const gallery = document.querySelector('#gallery');
const filters = document.querySelector('#filters');
const dialog = document.querySelector('dialog');
let activePiece;
function showPiece(piece, opener) {
  const [id, title, category, description] = piece;
  activePiece = opener;
  const image = dialog.querySelector('img');
  image.src = 'images/box-' + id + '.webp';
  image.alt = title + ' inside its Tafras collector box';
  dialog.querySelector('h2').textContent = title;
  dialog.querySelector('.category').textContent = category;
  dialog.querySelector('.description').textContent = description;
  dialog.showModal();
}
function render(category) {
  gallery.replaceChildren();
  for (const piece of pieces.filter(piece => category === 'All' || piece[2] === category)) {
    const [id, title] = piece;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'piece';
    const image = document.createElement('img');
    image.src = 'images/box-' + id + '.webp';
    image.alt = '';
    image.loading = 'lazy';
    const name = document.createElement('span');
    name.className = featuredPieces.has(id) ? 'sr-only' : 'piece-name';
    name.textContent = title;
    button.append(image, name);
    button.addEventListener('click', () => showPiece(piece, button));
    const shelfSlot = document.createElement('div');
    shelfSlot.className = 'shelf-slot';
    shelfSlot.append(button);
    gallery.append(shelfSlot);
  }
}
for (const category of ['All', 'Garments', 'Headwear', 'Accessories', 'Runway']) {
  const filter = document.createElement('button');
  filter.type = 'button';
  filter.textContent = category;
  filter.setAttribute('aria-pressed', String(category === 'All'));
  filter.addEventListener('click', () => {
    filters.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
    filter.setAttribute('aria-pressed', 'true');
    render(category);
  });
  filters.append(filter);
}
for (const button of document.querySelectorAll('.shelf-piece')) {
  const piece = pieces.find(entry => entry[0] === button.dataset.piece);
  if (piece) button.addEventListener('click', () => showPiece(piece, button));
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => activePiece?.focus());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
render('All');

const shelf = document.querySelector('#shelf');
const windowShadow = shelf.querySelector('.window-shadow');
const daylightMotion = matchMedia('(min-width: 621px) and (prefers-reduced-motion: no-preference)');
let shadowFrame = 0;
function positionShadow() {
  shadowFrame = 0;
  const bounds = shelf.getBoundingClientRect();
  const travel = Math.max(1, Math.min(bounds.height, window.innerHeight) * 0.62);
  const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.18 - bounds.top) / travel));
  windowShadow.style.setProperty('--shadow-x', (-3 + progress * 21) + '%');
  windowShadow.style.setProperty('--shadow-y', (-2 + progress * 9) + '%');
}
function queueShadowPosition() {
  if (daylightMotion.matches && !shadowFrame) shadowFrame = requestAnimationFrame(positionShadow);
}
window.addEventListener('scroll', queueShadowPosition, { passive: true });
window.addEventListener('resize', queueShadowPosition);
daylightMotion.addEventListener('change', queueShadowPosition);
queueShadowPosition();
