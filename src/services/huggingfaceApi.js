const HF_TOKEN = 'ISI_HF_TOKEN_DI_SINI';
const MODEL = 'google/vit-base-patch16-224-in21k';
const URL = `https://api-inference.huggingface.co/models/${MODEL}`;

function mapLabelToKategori(label = '') {
  const t = label.toLowerCase();

  if (t.includes('plastic') || t.includes('bottle') || t.includes('bag') || t.includes('packet')) {
    return { kategori: 'Plastik', harga_per_kg: 3000, saran: 'Pisahkan plastik, bersihkan, lalu setorkan ke bank sampah.' };
  }
  if (t.includes('paper') || t.includes('cardboard') || t.includes('newspaper') || t.includes('book')) {
    return { kategori: 'Kertas', harga_per_kg: 2000, saran: 'Keringkan kertas/kardus dan ikat rapi untuk didaur ulang.' };
  }
  if (t.includes('metal') || t.includes('can') || t.includes('tin') || t.includes('aluminum')) {
    return { kategori: 'Logam', harga_per_kg: 12000, saran: 'Bilas kaleng/logam lalu jual ke pengepul.' };
  }
  if (t.includes('banana') || t.includes('fruit') || t.includes('vegetable') || t.includes('leaf')) {
    return { kategori: 'Organik', harga_per_kg: 0, saran: 'Pisahkan organik untuk kompos.' };
  }
  return { kategori: 'Unknown', harga_per_kg: 0, saran: 'Tidak teridentifikasi jelas. Pilah manual sesuai jenis sampah.' };
}

function base64ToBytes(base64) {
  const cleaned = base64.replace(/^data:image\/\w+;base64,/, '');
  const binary = global.atob
    ? global.atob(cleaned)
    : Buffer.from(cleaned, 'base64').toString('binary');

  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export async function analyzeImageWithHF(base64) {
  if (!HF_TOKEN || HF_TOKEN.includes('ISI_')) {
    throw new Error('HuggingFace token belum diisi');
  }

  const imageBytes = base64ToBytes(base64);

  const res = await fetch(URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${HF_TOKEN}`,
    },
    body: imageBytes,
  });

  const raw = await res.text();
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    throw new Error('Response HuggingFace bukan JSON');
  }

  if (!res.ok || data?.error) {
    const msg = data?.error || `HTTP ${res.status}`;
    throw new Error(`HuggingFace error: ${msg}`);
  }

  const top = Array.isArray(data) ? data[0] : null;
  const label = top?.label || '';
  const score = typeof top?.score === 'number' ? top.score : 0;

  const mapped = mapLabelToKategori(label);

  return {
    is_sampah: true,
    kategori: mapped.kategori,
    harga_per_kg: mapped.harga_per_kg,
    saran: `${mapped.saran} (deteksi: ${label || 'n/a'}, conf: ${(score * 100).toFixed(1)}%)`,
  };
}
