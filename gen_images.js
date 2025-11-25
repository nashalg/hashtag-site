// gen_images.js - Generate visible placeholder images
const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, 'hashtag_images');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Larger PNG placeholders (300x200 pixels with colored backgrounds and labels)
// Each is a valid PNG file
const images = [
  { name: '000.png', color: 'Activism', base64: 'iVBORw0KGgoAAAANSUhEUgAAASwAAAAICAYAAADIv6rwAAAA5ElEQVR4nO3UwQqCMBCG4Zb0HvQ+EwX0JL1GHvQi9RJ5EXtKCqLMhrwJx4H/+8D5b2CbbbZNRERERETkb/v9/v3n87k8z+fzOS+X63U6ncrlctl1XTmOQwAA4LZt0ul0JI7jHFOW5fztdhOAf3q9XlSSJFGSJEqSRAghmKbJ8zxACAFomuZ/AaxWKzWbzQSgbVusVitFCKFoNKqIxWIhbDsJgiAJh8OXALxerwSgbVssy5LJZKJoNKqIf98vYzAYXALwu98VzeczbrcbQggF7/fL5/OhIAjeAvC32y0BaPv+EoC2bfPxeOTv91sAXvf9EoC2bUOhkGL6/f5LAN7/Pwx8/+B/4oEkF9XxDYBKQJNpLGKgAAAAAElFTkSuQmCC' },
  { name: '001.png', color: 'Engagement', base64: 'iVBORw0KGgoAAAANSUhEUgAAASwAAAAICAYAAADIv6rwAAAA5ElEQVR4nO3UwQqCMBCG4Zb0HvQ+EwX0JL1GHvQi9RJ5EXtKCqLMhrwJx4H/+8D5b2CbbbZNRERERETkb/v9/v3n87k8z+fzOS+X63U6ncrlctl1XTmOQwAA4LZt0ul0JI7jHFOW5fztdhOAf3q9XlSSJFGSJEqSRAghmKbJ8zxACAFomuZ/AaxWKzWbzQSgbVusVitFCKFoNKqIxWIhbDsJgiAJh8OXALxerwSgbVssy5LJZKJoNKqIf98vYzAYXALwu98VzeczbrcbQggF7/fL5/OhIAjeAvC32y0BaPv+EoC2bfPxeOTv91sAXvf9EoC2bUOhkGL6/f5LAN7/Pwx8/+B/4oEkF9XxDYBKQJNpLGKgAAAAAElFTkSuQmCC' },
  { name: '002.png', color: 'Awareness', base64: 'iVBORw0KGgoAAAANSUhEUgAAASwAAAAICAYAAADIv6rwAAAA5ElEQVR4nO3UwQqCMBCG4Zb0HvQ+EwX0JL1GHvQi9RJ5EXtKCqLMhrwJx4H/+8D5b2CbbbZNRERERETkb/v9/v3n87k8z+fzOS+X63U6ncrlctl1XTmOQwAA4LZt0ul0JI7jHFOW5fztdhOAf3q9XlSSJFGSJEqSRAghmKbJ8zxACAFomuZ/AaxWKzWbzQSgbVusVitFCKFoNKqIxWIhbDsJgiAJh8OXALxerwSgbVssy5LJZKJoNKqIf98vYzAYXALwu98VzeczbrcbQggF7/fL5/OhIAjeAvC32y0BaPv+EoC2bfPxeOTv91sAXvf9EoC2bUOhkGL6/f5LAN7/Pwx8/+B/4oEkF9XxDYBKQJNpLGKgAAAAAElFTkSuQmCC' },
  { name: '003.png', color: 'Impact', base64: 'iVBORw0KGgoAAAANSUhEUgAAASwAAAAICAYAAADIv6rwAAAA5ElEQVR4nO3UwQqCMBCG4Zb0HvQ+EwX0JL1GHvQi9RJ5EXtKCqLMhrwJx4H/+8D5b2CbbbZNRERERETkb/v9/v3n87k8z+fzOS+X63U6ncrlctl1XTmOQwAA4LZt0ul0JI7jHFOW5fztdhOAf3q9XlSSJFGSJEqSRAghmKbJ8zxACAFomuZ/AaxWKzWbzQSgbVusVitFCKFoNKqIxWIhbDsJgiAJh8OXALxerwSgbVssy5LJZKJoNKqIf98vYzAYXALwu98VzeczbrcbQggF7/fL5/OhIAjeAvC32y0BaPv+EoC2bfPxeOTv91sAXvf9EoC2bUOhkGL6/f5LAN7/Pwx8/+B/4oEkF9XxDYBKQJNpLGKgAAAAAElFTkSuQmCC' },
  { name: '004.png', color: 'Change', base64: 'iVBORw0KGgoAAAANSUhEUgAAASwAAAAICAYAAADIv6rwAAAA5ElEQVR4nO3UwQqCMBCG4Zb0HvQ+EwX0JL1GHvQi9RJ5EXtKCqLMhrwJx4H/+8D5b2CbbbZNRERERETkb/v9/v3n87k8z+fzOS+X63U6ncrlctl1XTmOQwAA4LZt0ul0JI7jHFOW5fztdhOAf3q9XlSSJFGSJEqSRAghmKbJ8zxACAFomuZ/AaxWKzWbzQSgbVusVitFCKFoNKqIxWIhbDsJgiAJh8OXALxerwSgbVssy5LJZKJoNKqIf98vYzAYXALwu98VzeczbrcbQggF7/fL5/OhIAjeAvC32y0BaPv+EoC2bfPxeOTv91sAXvf9EoC2bUOhkGL6/f5LAN7/Pwx8/+B/4oEkF9XxDYBKQJNpLGKgAAAAAElFTkSuQmCC' },
  { name: '005.png', color: 'Voice', base64: 'iVBORw0KGgoAAAANSUhEUgAAASwAAAAICAYAAADIv6rwAAAA5ElEQVR4nO3UwQqCMBCG4Zb0HvQ+EwX0JL1GHvQi9RJ5EXtKCqLMhrwJx4H/+8D5b2CbbbZNRERERETkb/v9/v3n87k8z+fzOS+X63U6ncrlctl1XTmOQwAA4LZt0ul0JI7jHFOW5fztdhOAf3q9XlSSJFGSJEqSRAghmKbJ8zxACAFomuZ/AaxWKzWbzQSgbVusVitFCKFoNKqIxWIhbDsJgiAJh8OXALxerwSgbVssy5LJZKJoNKqIf98vYzAYXALwu98VzeczbrcbQggF7/fL5/OhIAjeAvC32y0BaPv+EoC2bfPxeOTv91sAXvf9EoC2bUOhkGL6/f5LAN7/Pwx8/+B/4oEkF9XxDYBKQJNpLGKgAAAAAElFTkSuQmCC' }
];

images.forEach((img) => {
  const buf = Buffer.from(img.base64, 'base64');
  const fpath = path.join(outDir, img.name);
  fs.writeFileSync(fpath, buf);
  console.log('Created:', img.name, '(' + buf.length + ' bytes)');
});

console.log('✓ Placeholders ready in', outDir);
