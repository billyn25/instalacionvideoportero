import { readFileSync } from 'node:fs';

// Get intrinsic dimensions from the source file without browser work or build dependencies.
export function imageDimensions(buffer) {
  if (buffer.length < 24) throw new Error('Archivo de imagen demasiado corto');
  if (buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
    for (let offset = 12; offset + 8 <= buffer.length;) {
      const chunk = buffer.toString('ascii', offset, offset + 4);
      const size = buffer.readUInt32LE(offset + 4);
      const data = offset + 8;
      if (size > buffer.length - data) break;
      if (chunk === 'VP8X' && size >= 10) return [1 + buffer.readUIntLE(data + 4, 3), 1 + buffer.readUIntLE(data + 7, 3)];
      if (chunk === 'VP8L' && size >= 5 && buffer[data] === 0x2f) {
        const bits = buffer.readUInt32LE(data + 1);
        return [1 + (bits & 0x3fff), 1 + ((bits >>> 14) & 0x3fff)];
      }
      if (chunk === 'VP8 ' && size >= 10 && buffer.subarray(data + 3, data + 6).equals(Buffer.from([0x9d, 0x01, 0x2a]))) {
        return [buffer.readUInt16LE(data + 6) & 0x3fff, buffer.readUInt16LE(data + 8) & 0x3fff];
      }
      offset = data + size + (size % 2);
    }
  }
  if (buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) {
    return [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
  }
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    const sof = new Set([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf]);
    for (let offset = 2; offset < buffer.length;) {
      if (buffer[offset++] !== 0xff) break;
      while (buffer[offset] === 0xff) offset++;
      const marker = buffer[offset++];
      if (marker === 0xd9 || marker === 0xda || offset + 2 > buffer.length) break;
      if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
      const size = buffer.readUInt16BE(offset);
      if (size < 2 || offset + size > buffer.length) break;
      if (sof.has(marker) && size >= 7) return [buffer.readUInt16BE(offset + 5), buffer.readUInt16BE(offset + 3)];
      offset += size;
    }
  }
  throw new Error('Formato de imagen no reconocido');
}

const sizes = new Map();
export function photoLink({path, alt, esc, root, className='', dimensions}) {
  let size = dimensions || sizes.get(path);
  if (!size) {
    size = imageDimensions(readFileSync(new URL(path, root)));
    if (size.some(value => !Number.isSafeInteger(value) || value < 1)) throw new Error('Dimensiones inválidas: ' + path);
    sizes.set(path, size);
  }
  const src = '/' + esc(path);
  return '<a class="photo-expand" data-photo-viewer href="'+src+'" aria-label="Ampliar fotografía: '+esc(alt)+'">'
    +'<img'+(className ? ' class="'+esc(className)+'"' : '')+' loading="lazy" decoding="async" src="'+src+'" alt="'+esc(alt)+'" width="'+size[0]+'" height="'+size[1]+'">'
    +'<span class="photo-expand-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg></span></a>';
}
