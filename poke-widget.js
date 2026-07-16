// ===== CONFIG — edit these =====
const POKEMON = [571, 359, 720, 94, 197, 229, 429, 487, 717, 802];
const SPRITE_COUNT = 10;      // how many little guys to scatter
const SPRITE_SIZE  = 56;     // size of each sprite in px
const BG_TOP    = "#1f2933"; // gradient top color
const BG_BOTTOM = "#3a4a5c"; // gradient bottom color
// ================================

const W = 360, H = 170; // medium widget canvas (approx)

function hexRGB(h){h=h.replace("#","");return{r:parseInt(h.slice(0,2),16),g:parseInt(h.slice(2,4),16),b:parseInt(h.slice(4,6),16)}}
function col(r,g,b){const p=n=>Math.round(n).toString(16).padStart(2,"0");return new Color("#"+p(r)+p(g)+p(b))}

async function sprite(id){
  const url = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  try { return await new Request(url).loadImage(); } catch(e){ return null; }
}

// load chosen sprites
const imgs = [];
for (const id of POKEMON){ const s = await sprite(id); if(s) imgs.push(s); }

// draw background
const dc = new DrawContext();
dc.size = new Size(W, H);
dc.respectScreenScale = true;

const a = hexRGB(BG_TOP), b = hexRGB(BG_BOTTOM);
for (let y=0; y<H; y++){
  const t = y/(H-1);
  dc.setFillColor(col(a.r+(b.r-a.r)*t, a.g+(b.g-a.g)*t, a.b+(b.b-a.b)*t));
  dc.fillRect(new Rect(0,y,W,1));
}
const placed = [];
const minGap = SPRITE_SIZE * 0.9; // how far apart centers must be
for (let i=0; i<SPRITE_COUNT && imgs.length; i++){
  const img = imgs[i % imgs.length];
  let x, y, tries = 0, ok = false;
  while (tries < 200 && !ok){
    x = Math.random()*(W-SPRITE_SIZE);
    y = Math.random()*(H-SPRITE_SIZE);
    ok = true;
    for (const p of placed){
      const dx = (x+SPRITE_SIZE/2)-(p.x+SPRITE_SIZE/2);
      const dy = (y+SPRITE_SIZE/2)-(p.y+SPRITE_SIZE/2);
      if (Math.sqrt(dx*dx+dy*dy) < minGap){ ok = false; break; }
    }
    tries++;
  }
  placed.push({x,y});
  dc.drawImageInRect(img, new Rect(x, y, SPRITE_SIZE, SPRITE_SIZE));
}


// build widget
const wg = new ListWidget();
wg.backgroundImage = dc.getImage();

if (config.runsInWidget) { Script.setWidget(wg); }
else { wg.presentMedium(); }
Script.complete();
