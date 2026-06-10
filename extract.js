const fs = require('fs');
const zlib = require('zlib');

const html = fs.readFileSync('Mobile Slot Wheel.html', 'utf8');
const manifestMatch = html.match(/<script type="__bundler\/manifest">\n(.*?)\n\s*<\/script>/);

if (manifestMatch) {
  const manifest = JSON.parse(manifestMatch[1]);
  for (const [uuid, entry] of Object.entries(manifest)) {
    if (entry.mime === 'text/jsx' || entry.mime === 'application/javascript') {
      const buffer = Buffer.from(entry.data, 'base64');
      const decompressed = entry.compressed ? zlib.gunzipSync(buffer) : buffer;
      const ext = entry.mime === 'text/jsx' ? '.jsx' : '.js';
      fs.writeFileSync(`extracted_${uuid}${ext}`, decompressed);
      console.log(`Extracted: extracted_${uuid}${ext}`);
    }
  }
} else {
  console.log("Manifest not found");
}
