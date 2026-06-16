
/* ============================================================
   SIMRS IHC — Shared Data Store
   Data ini di-share antar halaman via localStorage
   ============================================================ */

const DEFAULT_PATIENTS = [
  {id:'P-2025-1001',rm:'RM-88001',nama:'Budi Santoso',      jk:'L',umur:45,poli:'Poli Umum',         tanggal:'03 Jun 2025',status:'Lunas'},
  {id:'P-2025-1002',rm:'RM-88002',nama:'Siti Rahayu',       jk:'P',umur:38,poli:'Poli Penyakit Dalam',tanggal:'05 Jun 2025',status:'Belum Lunas'},
  {id:'P-2025-1003',rm:'RM-88003',nama:'Ahmad Fauzi',       jk:'L',umur:52,poli:'Poli Anak',          tanggal:'05 Jun 2025',status:'Pending'},
  {id:'P-2025-1004',rm:'RM-88004',nama:'Dewi Lestari',      jk:'P',umur:29,poli:'Poli Kandungan',     tanggal:'07 Jun 2025',status:'Lunas'},
  {id:'P-2025-1005',rm:'RM-88005',nama:'Hendra Wijaya',     jk:'L',umur:61,poli:'Poli Mata',          tanggal:'07 Jun 2025',status:'Lunas'},
  {id:'P-2025-1006',rm:'RM-88006',nama:'Rina Marlina',      jk:'P',umur:34,poli:'Poli Bedah',         tanggal:'08 Jun 2025',status:'Belum Lunas'},
  {id:'P-2025-1007',rm:'RM-88007',nama:'Joko Sugiarto',     jk:'L',umur:47,poli:'Poli Umum',          tanggal:'09 Jun 2025',status:'Lunas'},
  {id:'P-2025-1008',rm:'RM-88008',nama:'Annisa Putri',      jk:'P',umur:23,poli:'Poli Kandungan',     tanggal:'09 Jun 2025',status:'Pending'},
  {id:'P-2025-1009',rm:'RM-88009',nama:'Rizki Pratama',     jk:'L',umur:31,poli:'Poli Penyakit Dalam',tanggal:'10 Jun 2025',status:'Lunas'},
  {id:'P-2025-1010',rm:'RM-88010',nama:'Fatimah Zahra',     jk:'P',umur:55,poli:'Poli Mata',          tanggal:'10 Jun 2025',status:'Belum Lunas'},
  {id:'P-2025-1011',rm:'RM-88011',nama:'Yusuf Hakim',       jk:'L',umur:42,poli:'Poli Bedah',         tanggal:'11 Jun 2025',status:'Pending'},
  {id:'P-2025-1012',rm:'RM-88012',nama:'Laila Sari',        jk:'P',umur:37,poli:'Poli Umum',          tanggal:'11 Jun 2025',status:'Lunas'},
  {id:'P-2025-1013',rm:'RM-88013',nama:'Doni Kurniawan',    jk:'L',umur:49,poli:'Poli Anak',          tanggal:'12 Jun 2025',status:'Lunas'},
  {id:'P-2025-1014',rm:'RM-88014',nama:'Maya Anggraini',    jk:'P',umur:26,poli:'Poli Penyakit Dalam',tanggal:'12 Jun 2025',status:'Belum Lunas'},
  {id:'P-2025-1015',rm:'RM-88015',nama:'Tono Sugiarto',     jk:'L',umur:58,poli:'Poli Umum',          tanggal:'12 Jun 2025',status:'Lunas'},
  {id:'P-2025-1016',rm:'RM-88016',nama:'Wulan Sari',        jk:'P',umur:33,poli:'Poli Kandungan',     tanggal:'13 Jun 2025',status:'Pending'},
  {id:'P-2025-1017',rm:'RM-88017',nama:'Bagas Prabowo',     jk:'L',umur:40,poli:'Poli Mata',          tanggal:'13 Jun 2025',status:'Lunas'},
  {id:'P-2025-1018',rm:'RM-88018',nama:'Sinta Dewi',        jk:'P',umur:28,poli:'Poli Bedah',         tanggal:'13 Jun 2025',status:'Belum Lunas'},
  {id:'P-2025-1019',rm:'RM-88019',nama:'Agus Santosa',      jk:'L',umur:63,poli:'Poli Penyakit Dalam',tanggal:'13 Jun 2025',status:'Lunas'},
  {id:'P-2025-1020',rm:'RM-88020',nama:'Novi Handayani',    jk:'P',umur:44,poli:'Poli Umum',          tanggal:'14 Jun 2025',status:'Pending'},
  {id:'P-2025-1021',rm:'RM-88021',nama:'Hadi Wibowo',       jk:'L',umur:36,poli:'Poli Anak',          tanggal:'14 Jun 2025',status:'Lunas'},
  {id:'P-2025-1022',rm:'RM-88022',nama:'Rini Kusuma',       jk:'P',umur:51,poli:'Poli Penyakit Dalam',tanggal:'14 Jun 2025',status:'Belum Lunas'},
  {id:'P-2025-1023',rm:'RM-88023',nama:'Dedi Supriyadi',    jk:'L',umur:39,poli:'Poli Mata',          tanggal:'14 Jun 2025',status:'Lunas'},
  {id:'P-2025-1024',rm:'RM-88024',nama:'Lilis Suryani',     jk:'P',umur:46,poli:'Poli Umum',          tanggal:'14 Jun 2025',status:'Pending'},
  {id:'P-2025-1025',rm:'RM-88025',nama:'Eko Prasetyo',      jk:'L',umur:54,poli:'Poli Bedah',         tanggal:'14 Jun 2025',status:'Belum Lunas'},
];

/* Tarif per poli (untuk generate tagihan otomatis) */
const TARIF_POLI = {
  'Poli Umum':           150000,
  'Poli Penyakit Dalam': 250000,
  'Poli Anak':           200000,
  'Poli Kandungan':      300000,
  'Poli Mata':           275000,
  'Poli Bedah':          500000,
};

const JATUH_TEMPO = [
  '20 Jun 2025','22 Jun 2025','25 Jun 2025','28 Jun 2025','30 Jun 2025'
];

/* Generate AR data dari pasien */
function generateAR(patients) {
  return patients.map((p, i) => {
    const tagihan = TARIF_POLI[p.poli] || 200000;
    const terbayar = p.status==='Lunas' ? tagihan : p.status==='Pending' ? Math.round(tagihan*0.5) : 0;
    return {
      id: `TRX-2025-${String(860+i).padStart(4,'0')}`,
      pasienId: p.id,
      nama: p.nama,
      poli: p.poli,
      tanggal: p.tanggal,
      tagihan,
      terbayar,
      sisa: tagihan - terbayar,
      jatuh: JATUH_TEMPO[i % JATUH_TEMPO.length],
      status: p.status
    };
  });
}

/* ── Storage helpers ── */
function loadPatients() {
  try {
    const raw = localStorage.getItem('simrs_patients');
    return raw ? JSON.parse(raw) : [...DEFAULT_PATIENTS];
  } catch(e) { return [...DEFAULT_PATIENTS]; }
}

function savePatients(data) {
  try { localStorage.setItem('simrs_patients', JSON.stringify(data)); } catch(e) {}
}

function loadAR(patients) {
  // AR selalu di-generate ulang dari pasien agar sinkron
  // tapi simpan override pembayaran manual
  const base = generateAR(patients);
  try {
    const overrides = JSON.parse(localStorage.getItem('simrs_ar_overrides') || '{}');
    return base.map(a => overrides[a.id] ? {...a, ...overrides[a.id]} : a);
  } catch(e) { return base; }
}

function saveAROverride(id, data) {
  try {
    const overrides = JSON.parse(localStorage.getItem('simrs_ar_overrides') || '{}');
    overrides[id] = data;
    localStorage.setItem('simrs_ar_overrides', JSON.stringify(overrides));
  } catch(e) {}
}

function loadClosings() {
  try {
    const raw = localStorage.getItem('simrs_closings');
    if (raw) return JSON.parse(raw);
  } catch(e) {}
  return [
    {no:'CLO-2025-024',periode:'01 – 31 Mei 2025',  tgl:'31 Mei 2025', officer:'Admin IHC', trx:412, nominal:205000000, lunas:185000000, status:'Selesai'},
    {no:'CLO-2025-023',periode:'01 – 30 Apr 2025',  tgl:'30 Apr 2025', officer:'Budi K.',   trx:398, nominal:198000000, lunas:176000000, status:'Selesai'},
    {no:'CLO-2025-022',periode:'01 – 31 Mar 2025',  tgl:'31 Mar 2025', officer:'Siti A.',   trx:425, nominal:212500000, lunas:195000000, status:'Selesai'},
    {no:'CLO-2025-021',periode:'01 – 28 Feb 2025',  tgl:'28 Feb 2025', officer:'Admin IHC', trx:380, nominal:190000000, lunas:170000000, status:'Selesai'},
    {no:'CLO-2025-020',periode:'01 – 31 Jan 2025',  tgl:'31 Jan 2025', officer:'Rini W.',   trx:395, nominal:197500000, lunas:179000000, status:'Selesai'},
    {no:'CLO-2024-019',periode:'01 – 31 Des 2024',  tgl:'31 Des 2024', officer:'Admin IHC', trx:440, nominal:220000000, lunas:202000000, status:'Selesai'},
    {no:'CLO-2024-018',periode:'01 – 30 Nov 2024',  tgl:'30 Nov 2024', officer:'Budi K.',   trx:418, nominal:209000000, lunas:188000000, status:'Selesai'},
    {no:'CLO-2024-017',periode:'01 – 31 Okt 2024',  tgl:'31 Okt 2024', officer:'Siti A.',   trx:402, nominal:201000000, lunas:182000000, status:'Selesai'},
  ];
}

function saveClosings(data) {
  try { localStorage.setItem('simrs_closings', JSON.stringify(data)); } catch(e) {}
}
const NOTIFICATION_SETTINGS = [
  {
    title: 'Notifikasi AR Jatuh Tempo',
    desc: 'Kirim peringatan saat piutang mendekati jatuh tempo',
    checked: true
  },
  {
    title: 'Email Laporan Harian',
    desc: 'Terima ringkasan laporan keuangan via email setiap hari',
    checked: true
  },
  {
    title: 'Notifikasi Pasien Baru',
    desc: 'Alert saat ada pasien baru terdaftar',
    checked: false
  },
  {
    title: 'Laporan Mingguan',
    desc: 'Rangkuman performa mingguan',
    checked: true
  },
  {
    title: 'Alert Closing AR',
    desc: 'Pengingat saat mendekati periode closing',
    checked: true
  }
];