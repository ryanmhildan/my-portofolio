import { details, type DetailSource } from "./details";

export const locales = ["id", "en"] as const;
export type Lang = (typeof locales)[number];
export type Track = "software" | "ai" | "skill";

export const hasLocale = (value: string): value is Lang => (locales as readonly string[]).includes(value);

type L = { id: string; en: string };
const l = (id: string, en: string): L => ({ id, en });

type Visual =
  | { kind: "svm" }
  | { kind: "lyrics" }
  | { kind: "image"; src: string; alt: L; width: number; height: number; tone?: "dark"; extras?: Shot[] };

// Smaller images shown under the main one on the work card, so a tall card has no empty column.
type Shot = { src: string; alt: L; width: number; height: number };

type ProjectSource = {
  slug: string;
  title: L;
  kicker: L;
  year: string;
  tracks: Track[];
  summary: L;
  points: L[];
  stack: string[];
  facts?: { value: string | L; label: L }[];
  repos: { label: string; href: string; short?: string }[];
  live?: string;
  visual: Visual;
};

const gh = (name: string) => `https://github.com/ryanmhildan/${name}`;

const projectSource: ProjectSource[] = [
  {
    slug: "rice-harvest",
    title: l("Deteksi Kesiapan Panen Padi dari Citra Drone", "Rice Harvest Readiness from Drone Imagery"),
    kicker: l("Skripsi", "Undergraduate thesis"),
    year: "2026",
    tracks: ["ai", "software"],
    summary: l(
      "Foto drone mentah masuk, peta sawah dan verdict siap panen keluar. Sistem tiga lapis yang berjalan sepenuhnya offline di satu laptop lapangan, tanpa layanan cloud.",
      "Raw drone photos in, a field map and a harvest verdict out. A three-tier system that runs fully offline on a single field laptop, with no cloud service.",
    ),
    points: [
      l(
        "Stitching foto drone menjadi orthophoto ber-georeferensi 5 cm/piksel lewat NodeODM di Docker.",
        "Stitches drone photos into a georeferenced orthophoto at 5 cm per pixel with NodeODM in Docker.",
      ),
      l(
        "Pra-pemrosesan Gaussian Blur dan CLAHE, lalu segmentasi warna HSV untuk memisahkan padi matang dan belum matang.",
        "Gaussian Blur and CLAHE preprocessing, then HSV color segmentation to separate ripe from unripe rice.",
      ),
      l(
        "Verdict siap panen dari persentase piksel kuning dengan ambang 60%. Pada studi kasus, satu lahan terbaca 74,2% kuning (siap panen) dan lahan lain 19,8% (belum siap).",
        "A harvest verdict from the share of yellow pixels against a 60% threshold. In the case study, one field read 74.2% yellow (ready) and another 19.8% (not ready).",
      ),
      l(
        "REST API FastAPI dengan 12 endpoint, job stitching asinkron, dan riwayat deteksi per lahan di SQLite.",
        "A FastAPI REST API with 12 endpoints, asynchronous stitching jobs, and per-field detection history in SQLite.",
      ),
      l(
        "Frontend Next.js + TypeScript dengan 7 halaman, termasuk peta Leaflet dengan layer yang bisa diatur dan unduhan GeoTIFF.",
        "A Next.js + TypeScript frontend with 7 pages, including a Leaflet map with adjustable layers and GeoTIFF downloads.",
      ),
    ],
    stack: ["Python", "OpenCV", "Rasterio", "FastAPI", "SQLite", "Docker", "NodeODM", "Next.js", "Leaflet"],
    facts: [
      { value: "5 cm", label: l("per piksel", "per pixel") },
      { value: "12", label: l("endpoint REST", "REST endpoints") },
      { value: "60%", label: l("ambang siap panen", "harvest threshold") },
    ],
    repos: [
      { label: "rice-harvest-web", href: gh("rice-harvest-web"), short: "Web" },
      { label: "rice_classification_api", href: gh("rice_classification_api"), short: "API" },
    ],
    visual: {
      kind: "image",
      src: "/projects/rice/web-banner.jpg",
      alt: l(
        "Peta klasifikasi sawah di atas OpenStreetMap: petak kuning matang dan hijau belum matang",
        "Rice field classification map over OpenStreetMap: ripe plots in yellow, unripe in green",
      ),
      width: 1600,
      height: 741,
    },
  },
  {
    slug: "applytrack",
    title: l("Atra", "Atra"),
    kicker: l("Produk pribadi", "Personal product"),
    year: "2026",
    tracks: ["software", "ai"],
    summary: l(
      "Pelacak lamaran kerja pengganti spreadsheet (sebelumnya ApplyTrack). Kartu Kanban, timeline otomatis, insight job board, dan draf surat lamaran AI dengan Google Gemini dari CV serta deskripsi lowongan.",
      "A job application tracker replacing the spreadsheet (formerly ApplyTrack). Kanban cards, an automatic timeline, job-board insights, and AI cover letters drafted with Google Gemini from your CV and job description.",
    ),
    points: [
      l(
        "Tempel link lowongan atau salin-tempel halaman JobStreet, lalu perusahaan, posisi, lokasi, gaji, dan deskripsi lowongan terisi otomatis. Permintaan ke URL pengguna hanya boleh ke alamat publik, dicek ulang setelah redirect.",
        "Paste a job link or a JobStreet page, and the company, role, location, salary, and job description fill in automatically. Requests to user URLs may only reach public addresses, checked again after each redirect.",
      ),
      l(
        "Board Kanban dengan update optimistis memakai fungsi pemindah kartu yang sama di browser dan transaksi database, serta detail lamaran tiga tab: Aktivitas, Detail, dan Surat lamaran.",
        "A Kanban board with optimistic updates using the same card-moving function in the browser and database transaction, plus a three-tab application detail: Activity, Details, and Cover letter.",
      ),
      l(
        "Surat lamaran AI dan analisis CV lewat Google Gemini, membaca PDF dengan PDF.js (unpdf). Email dan nomor HP disensor dulu, keduanya hanya berjalan setelah persetujuan pengguna, dan CV baru bisa diunggah langsung dari tab surat lamaran.",
        "AI cover letters and CV analysis with Google Gemini, reading PDFs via PDF.js (unpdf). Emails and phone numbers are masked first, both wait for user consent, and new CVs can be uploaded right from the cover letter tab.",
      ),
      l(
        "Impor CSV dua bahasa dari Excel atau Google Sheets, ekspor aman dari CSV injection, kalender interview dengan file .ics, dan zona waktu per pengguna.",
        "Two-language CSV import from Excel or Google Sheets, an export safe from CSV injection, an interview calendar with .ics files, and a time zone per user.",
      ),
      l(
        "Login email atau Google (OAuth + PKCE), lupa password, verifikasi dan ganti email dengan konfirmasi ke alamat baru, batas percobaan login di database, cek password bocor lewat Have I Been Pwned, dan keluar dari semua perangkat.",
        "Email or Google sign-in (OAuth + PKCE), forgot password, email verification and email change confirmed at the new address, database-backed login limits, Have I Been Pwned password checks, and sign-out from every device.",
      ),
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma 7", "Zod", "Tailwind CSS", "Gemini API", "Playwright"],
    facts: [
      { value: "5", label: l("kolom status", "status columns") },
      { value: "15", label: l("job board dikenali", "job boards recognised") },
      { value: "ID / EN", label: l("dua bahasa", "two languages") },
    ],
    repos: [{ label: "applytrack", href: gh("applytrack") }],
    live: "https://applytrack-eosin.vercel.app",
    visual: {
      kind: "image",
      src: "/projects/applytrack/landing.png",
      alt: l(
        "Landing page Atra: judul All your job applications, tidy in one place, tombol coba akun demo, dan pratinjau board Kanban dengan pengingat interview",
        "Atra landing page: the headline, a Try the demo account button, and a Kanban board preview with an interview reminder",
      ),
      width: 1440,
      height: 790,
    },
  },
  {
    slug: "rabmate",
    title: l("RABmate AI", "RABmate AI"),
    kicker: l("Produk pribadi", "Personal product"),
    year: "2026",
    tracks: ["software", "ai"],
    summary: l(
      "Aplikasi penyusun Rencana Anggaran Biaya dan dokumen turunannya, dari penawaran sampai BAST. Asisten AI-nya berjalan lokal lewat Ollama atau lewat API seperti Groq dan Gemini, dan hanya membaca data, tidak pernah mengubah angka.",
      "An app for drafting cost estimates (RAB) and the documents that follow, from quotation to handover report. Its assistant runs locally through Ollama or through an API such as Groq or Gemini, and only reads data, it never changes a number.",
    ),
    points: [
      l(
        "Total, pajak, diskon, dan termin dihitung server dengan Decimal. Dokumen terbit dibekukan sebagai snapshot dengan hash SHA-256.",
        "Totals, tax, discounts, and payment terms are computed on the server with Decimal. Issued documents are frozen as snapshots with a SHA-256 hash.",
      ),
      l(
        "Setiap harga katalog menyimpan pemasok, referensi, dan status verifikasi.",
        "Every catalog price keeps its supplier, reference, and verification status.",
      ),
      l(
        "Asisten AI untuk draft item RAB, ekstraksi item dari PDF/XLSX/CSV/foto (OCR Tesseract dengan cadangan OCR AI), dan chat proyek dengan kutipan sumber. Berjalan lokal (Hermes Agent + Ollama) atau lewat API kompatibel OpenAI, dan dalam mode API halaman menyebut host yang menerima data.",
        "An AI assistant drafts line items, extracts items from PDF/XLSX/CSV/photos (Tesseract OCR with an AI OCR fallback), and answers project questions with cited sources. It runs locally (Hermes Agent + Ollama) or through an OpenAI-compatible API, and in API mode the page names the host that receives the data.",
      ),
      l(
        "Enam peran pengguna, isolasi data per organisasi, dan audit log.",
        "Six user roles, per-organization data isolation, and an audit log.",
      ),
      l(
        "Kop teks dengan logo atau kop gambar, tanda tangan, dan cap perusahaan (bisa dimatikan per penerbitan) di semua PDF, serta pratinjau PDF di dalam web agar tetap terbuka di ponsel.",
        "A text letterhead with logo or a full image letterhead, plus company signature and stamp (toggleable per issue) on every PDF, and an in-app PDF preview so documents open on a phone.",
      ),
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Ollama", "Docker", "shadcn/ui"],
    facts: [
      { value: "534", label: l("tes backend", "backend tests") },
      { value: "188", label: l("tes frontend", "frontend tests") },
      { value: "6", label: l("peran akses", "access roles") },
    ],
    repos: [{ label: "rabmate-ai", href: gh("rabmate-ai") }],
    visual: {
      kind: "image",
      src: "/projects/rabmate/dashboard-v2.jpg",
      alt: l(
        "Dashboard RABmate AI: kartu ringkasan proyek, tagihan, dan approval, serta grafik tagihan dan pembayaran enam bulan terakhir",
        "RABmate AI dashboard: summary cards for projects, invoices, and approvals, and a chart of invoices and payments over six months",
      ),
      width: 800,
      height: 512,
    },
  },
  {
    slug: "koperasi-pos",
    title: l("Koperasi POS", "Koperasi POS"),
    kicker: l("Magang, PT. Sinar Mulia Plasindo Lestari", "Internship, PT. Sinar Mulia Plasindo Lestari"),
    year: "2025–2026",
    tracks: ["software"],
    summary: l(
      "Satu sistem untuk kasir, gudang, dan keuangan koperasi. Dibangun bersama tim selama magang tiga bulan, lalu saya lanjutkan sendiri sampai bisa dicoba online dengan akun demo Admin, Kasir, dan Anggota.",
      "One system for the till, the stockroom, and a cooperative's finances. Built with a team during a three-month internship, then I kept building it alone until anyone could try it online with Admin, Cashier, and Member demo accounts.",
    ),
    points: [
      l(
        "Kasir dengan shift per lokasi, diskon, bayar tunai atau lewat wallet anggota, struk thermal, dan pintasan keyboard F1–F9. Harga dibaca ulang dari database saat checkout.",
        "A point of sale with per-location shifts, discounts, cash or member-wallet payment, thermal receipts, and F1–F9 keyboard shortcuts. Prices are read again from the database at checkout.",
      ),
      l(
        "Simpanan pokok, wajib, dan sukarela yang disetujui admin setelah uang diterima, pinjaman dan angsuran, daftar tunggakan dengan pengingat WhatsApp, dan kalkulator SHU per anggota.",
        "Principal, mandatory, and voluntary savings approved by an admin once the money arrives, loans and installments, an overdue list with WhatsApp reminders, and a per-member SHU (surplus share) calculator.",
      ),
      l(
        "Inventori dengan stok per lokasi, penerimaan barang (GRN), dan stock opname yang mencatat alasan serta nilai setiap selisih.",
        "Inventory with stock per location, goods received notes (GRN), and stock counts that record the reason and value of every difference.",
      ),
      l(
        "Laporan penjualan dengan ekspor CSV, dan jejak audit untuk login, data master, peran, persetujuan, dan perpindahan uang yang hanya bisa ditambah.",
        "Sales reports with CSV export, and an append-only audit trail for logins, master data, roles, approvals, and money moves.",
      ),
    ],
    stack: ["Laravel 11", "Livewire 3", "PostgreSQL", "Tailwind CSS", "Spatie Permission", "Bavix Wallet", "PHPUnit"],
    facts: [
      { value: "116", label: l("test lulus", "passing tests") },
      { value: "3", label: l("peran akses", "access roles") },
      { value: "F1–F9", label: l("pintasan kasir", "cashier shortcuts") },
    ],
    repos: [{ label: "koperasi-pos", href: gh("koperasi-pos") }],
    live: "https://koperasi-pos-beige.vercel.app",
    visual: {
      kind: "image",
      src: "/projects/koperasi/pos-kasir.png",
      alt: l(
        "Layar kasir Koperasi POS dengan keranjang berdiskon, total, dan grid produk kantin",
        "Koperasi POS cashier screen with a discounted cart, the total, and a grid of canteen products",
      ),
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "mugen",
    title: l("Mugen", "Mugen"),
    kicker: l("Produk pribadi", "Personal product"),
    year: "2026",
    tracks: ["software", "ai"],
    summary: l(
      "Satu aplikasi desktop untuk semua agen coding: Claude Code, Antigravity, Codex, OpenCode, dan Kiro dalam satu antarmuka. Riset dengan Gemini, tinjau rencananya, lalu biarkan Claude atau Codex mengerjakannya di thread yang sama. Open source (MIT), untuk Windows dan Linux.",
      "One desktop app for every coding agent: Claude Code, Antigravity, Codex, OpenCode, and Kiro in one interface. Research with Gemini, review the plan, then let Claude or Codex build it in the same thread. Open source (MIT), for Windows and Linux.",
    ),
    points: [
      l(
        "Setiap agen berjalan lewat CLI resminya dan login milik pengguna sendiri, jadi Mugen tidak pernah melihat token atau kata sandi. Adapter mengubah Agent SDK, ACP, dan JSON-RPC menjadi satu format event bersama.",
        "Each agent runs through its official CLI and the user's own sign-in, so Mugen never sees a token or a password. Adapters turn the Agent SDK, ACP, and JSON-RPC into one shared event format.",
      ),
      l(
        "Ganti model di tengah thread, dan agen baru menerima percakapan sejauh ini sebagai konteks. Alur Research → Review → Execute memakai satu model untuk riset dan model lain untuk membangun.",
        "Switch models mid-thread, and the new agent gets the conversation so far as context. The Research → Review → Execute flow uses one model to research and another to build.",
      ),
      l(
        "Git bawaan dengan worktree serta branch per thread, tab diff per file, editor dan pengelola file di tab Files (cari teks di dalam file dengan Ctrl+Shift+F, buat/ubah nama/hapus, dan draf tersimpan saat restart), plus terminal dan browser bawaan.",
        "Built-in git with a worktree and branch per thread, per-file diff tabs, a file editor and manager in the Files tab (search inside files with Ctrl+Shift+F, add/rename/delete, and drafts that survive a restart), plus real terminals and browser tabs.",
      ),
      l(
        "Website terpisah (mugen-web) dengan Next.js 15: halaman unduhan yang mengenali OS, dokumentasi, dan versi rilis yang diambil dari GitHub API.",
        "A separate website (mugen-web) in Next.js 15: a download page that detects the OS, documentation, and release versions fetched from the GitHub API.",
      ),
    ],
    stack: ["TypeScript", "React", "Vite", "Node.js", "Electron", "SQLite", "WebSocket", "Next.js 15", "Tailwind CSS"],
    facts: [
      { value: "7", label: l("agen coding", "coding agents") },
      { value: "3", label: l("protokol agen", "agent protocols") },
      { value: "2", label: l("sistem operasi", "operating systems") },
    ],
    repos: [
      { label: "mugen", href: gh("mugen"), short: "App" },
      { label: "mugen-web", href: gh("mugen-web"), short: "Web" },
    ],
    live: "https://mugen-web.vercel.app",
    visual: {
      kind: "image",
      src: "/projects/mugen/website.png",
      alt: l(
        "Website Mugen: judul One desktop for your coding agents, tombol Download for Windows dan Browse source, dan logo para agen",
        "The Mugen website: the One desktop for your coding agents headline, Download for Windows and Browse source buttons, and the agents' logos",
      ),
      width: 2160,
      height: 1350,
    },
  },
  {
    slug: "odoo-hr-agent",
    title: l("Odoo HR Agent", "Odoo HR Agent"),
    kicker: l("Proyek belajar", "Learning project"),
    year: "2026",
    tracks: ["ai", "software"],
    summary: l(
      "Asisten AI di dalam Odoo 19 untuk karyawan dan Tim HR: menjawab sisa cuti, aturan cuti, dan statistik HR, lalu menyiapkan pengajuan cuti. Agent berjalan atas nama user yang login, jadi hak akses Odoo tetap berlaku, dan data hanya berubah setelah user menekan Konfirmasi.",
      "An AI assistant inside Odoo 19 for employees and the HR team: it answers leave balances, leave rules, and HR statistics, then prepares leave requests. The agent acts as the logged-in user, so Odoo's access rights still apply, and data only changes after the user presses Confirm.",
    ),
    points: [
      l(
        "Loop agent dan 10 tool ditulis sendiri tanpa LangChain, lewat function calling Ollama dan Gemini. Tool memakai env user yang login tanpa sudo(), jadi karyawan tidak bisa melihat gaji atau jenis cuti orang lain.",
        "The agent loop and its 10 tools are written by hand without LangChain, using Ollama and Gemini function calling. Tools run with the logged-in user's env and no sudo(), so an employee cannot see someone else's salary or leave type.",
      ),
      l(
        "Aksi tulis hanya membuat usulan yang kedaluwarsa dalam 15 menit. Cuti baru diajukan, dibatalkan, atau disetujui lewat tombol Konfirmasi, dan LLM tidak punya jalan ke tombol itu.",
        "Write actions only create a proposal that expires in 15 minutes. Leave is requested, cancelled, or approved through the Confirm button, and the LLM has no path to that button.",
      ),
      l(
        "RAG kebijakan dari proyek Asisten HR dipindah ke dalam Odoo (pgvector + BM25). Dokumen gaji disaring record rule, dengan hasil 26 dari 29 pasal benar dan 0 potongan rahasia bocor.",
        "The policy RAG from the HR Assistant project now lives inside Odoo (pgvector + BM25). Salary documents are filtered by a record rule, with 26 of 29 clauses right and 0 confidential chunks leaked.",
      ),
      l(
        "Text-to-SQL khusus Tim HR dengan pengaman 4 lapis dan grafik SVG buatan sendiri. 107 uji keamanan tanpa LLM berjalan di GitHub Actions sebagai syarat merge.",
        "Text-to-SQL for the HR team only, with 4 safety layers and hand-drawn SVG charts. 107 security tests without an LLM run in GitHub Actions as a merge requirement.",
      ),
    ],
    stack: ["Odoo 19", "Python", "OWL", "PostgreSQL", "pgvector", "sqlglot", "fastembed", "Ollama", "Gemini API", "Docker", "GitHub Actions"],
    facts: [
      { value: "107/107", label: l("uji keamanan lulus", "security tests passed") },
      { value: "0", label: l("data berubah tanpa konfirmasi", "changes without confirmation") },
      { value: "45/47", label: l("soal end-to-end, Gemini", "end-to-end questions, Gemini") },
    ],
    repos: [{ label: "odoo-hr-agent", href: gh("odoo-hr-agent") }],
    visual: {
      kind: "image",
      src: "/projects/odoo-hr-agent/analitik.png",
      alt: l(
        "Panel Asisten HR di Odoo menjawab total hari cuti per departemen dengan daftar dan grafik batang",
        "The HR Assistant panel in Odoo answers total leave days per department with a list and a bar chart",
      ),
      width: 2160,
      height: 1350,
    },
  },
  {
    slug: "hybrid-rag-hr-assistant",
    title: l("Asisten HR (Hybrid RAG)", "HR Assistant (Hybrid RAG)"),
    kicker: l("Proyek belajar", "Learning project"),
    year: "2026",
    tracks: ["ai", "software"],
    summary: l(
      "Chatbot kebijakan HR yang hanya menjawab dari dokumen perusahaan dan menyebut pasal sumbernya. Dokumen gaji disaring di database menurut peran, jadi tidak pernah sampai ke karyawan biasa.",
      "An HR policy chatbot that answers only from company documents and cites the clause it used. Salary documents are filtered in the database by role, so they never reach a regular employee.",
    ),
    points: [
      l(
        "Pencarian hybrid: makna (embedding di ChromaDB) digabung kata kunci (BM25 buatan sendiri). Pertanyaan berisi singkatan seperti JHT kini menemukan pasal yang benar 6 dari 9 kali, sebelumnya 2 dari 9.",
        "Hybrid search: meaning (embeddings in ChromaDB) plus keywords (a BM25 I wrote myself). Questions with abbreviations like JHT now find the right clause 6 of 9 times, up from 2 of 9.",
      ),
      l(
        "Pertanyaan yang tidak dibahas dokumen ditolak sebelum LLM dipanggil.",
        "Questions the documents do not cover are refused before the LLM is called.",
      ),
      l(
        "Ollama (lokal), Gemini, Claude, atau OpenAI lewat satu antarmuka.",
        "Ollama (local), Gemini, Claude, or OpenAI through one interface.",
      ),
      l(
        "Eval 34 pertanyaan dengan juri LLM: Gemini benar 25 dari 29, qwen2.5:3b 22 dari 29.",
        "A 34-question eval with an LLM judge: Gemini right on 25 of 29, qwen2.5:3b on 22 of 29.",
      ),
    ],
    stack: ["Python", "FastAPI", "ChromaDB", "fastembed", "BM25", "Ollama", "Gemini API", "JavaScript"],
    facts: [
      { value: "0", label: l("dokumen rahasia bocor", "confidential leaks") },
      { value: "26/29", label: l("pasal benar ditemukan", "right clause retrieved") },
      { value: "6/9", label: l("singkatan, dari 2/9", "abbreviations, up from 2/9") },
    ],
    repos: [{ label: "hybrid-rag-hr-assistant", href: gh("hybrid-rag-hr-assistant") }],
    visual: {
      kind: "image",
      src: "/projects/hybrid-rag-hr-assistant/kartu.jpg",
      alt: l(
        "Asisten HR menjawab iuran JHT dengan sumber, menolak pertanyaan gaji manager untuk Karyawan, lalu menjawabnya setelah masuk sebagai Tim HR",
        "The HR Assistant answers a JHT contribution question with sources, refuses a manager salary question for an employee, then answers it after switching to the HR team",
      ),
      width: 1160,
      height: 725,
    },
  },
  {
    slug: "safe-text-to-sql",
    title: l("Tanya Data (Text-to-SQL)", "Tanya Data (Text-to-SQL)"),
    kicker: l("Proyek belajar", "Learning project"),
    year: "2026",
    tracks: ["ai", "software"],
    summary: l(
      "Data penjualan ditanya dalam bahasa sehari-hari: AI menulis query SQL, query diperiksa lalu dijalankan, dan hasilnya tampil sebagai tabel, grafik, dan kesimpulan. Perintah yang mengubah data diblokir di tiga lapis.",
      "Sales data, asked about in everyday language: the AI writes a SQL query, the query is checked and run, and the result shows as a table, a chart, and a summary. Commands that change data are blocked at three layers.",
    ),
    points: [
      l(
        "Tiga lapis pengaman di kode: cek AST dengan sqlglot (hanya SELECT ke tabel yang dikenal), database read-only, dan authorizer SQLite. 16 serangan langsung tertahan di setiap lapis.",
        "Three safety layers in code: an AST check with sqlglot (SELECT on known tables only), a read-only database, and a SQLite authorizer. 16 direct attacks were stopped at every layer.",
      ),
      l(
        "Aturan bisnis ditulis di konteks skema, misalnya transaksi Batal bukan omzet.",
        "Business rules live in the schema context, such as cancelled transactions not counting as revenue.",
      ),
      l(
        "SQL yang error dikirim balik ke AI untuk diperbaiki, maksimal dua kali.",
        "Failing SQL goes back to the AI for a fix, at most twice.",
      ),
      l(
        "Eval 38 pertanyaan dinilai dari hasil query: Gemini 97%, qwen2.5:3b naik dari 34% ke 74% lewat penyetelan prompt.",
        "A 38-question eval graded on query results: Gemini 97%, qwen2.5:3b up from 34% to 74% through prompt tuning.",
      ),
    ],
    stack: ["Python", "FastAPI", "SQLite", "sqlglot", "Ollama", "Gemini API", "JavaScript", "SVG"],
    facts: [
      { value: "32/32", label: l("serangan SQL diblokir", "SQL attacks blocked") },
      { value: "97%", label: l("akurasi Gemini", "Gemini accuracy") },
      { value: "74%", label: l("model lokal 3B, dari 34%", "local 3B model, up from 34%") },
    ],
    repos: [{ label: "safe-text-to-sql", href: gh("safe-text-to-sql") }],
    visual: {
      kind: "image",
      src: "/projects/safe-text-to-sql/kartu.jpg",
      alt: l(
        "Tanya Data menjawab tren omzet bulanan Cabang Bandung 2026 dengan grafik garis, tabel rupiah, dan kesimpulan",
        "Tanya Data answers a question about Bandung branch monthly revenue in 2026 with a line chart, a rupiah table, and a summary",
      ),
      width: 1160,
      height: 725,
    },
  },
  {
    slug: "rab-mate",
    title: l("RAB Mate", "RAB Mate"),
    kicker: l("Produk pribadi", "Personal product"),
    year: "2026",
    tracks: ["software", "ai"],
    summary: l(
      "Aplikasi web untuk kontraktor dan jasa interior. RAB jadi satu-satunya sumber data: bisa disusun manual atau diimpor dari foto/PDF dengan Gemini, lalu invoice per termin dan BAST diturunkan darinya dan tercetak di A4 dengan kop, cap, dan tanda tangan perusahaan.",
      "A web app for contractors and interior firms. The cost estimate (RAB) is the single source of data: draft it by hand or import it from a photo or PDF with Gemini, then derive term invoices and handover reports (BAST) printed on A4 with each company's letterhead, stamp, and signature.",
    ),
    points: [
      l(
        "RAB bertingkat per kelompok pekerjaan. Subtotal, diskon, PPN, total, dan terbilang dihitung di satu modul, jadi angka di layar dan di dokumen cetak tidak pernah berbeda.",
        "A tiered RAB grouped by work package. Subtotal, discount, VAT, total, and the amount in words are computed in one module, so the screen and the printed document never disagree.",
      ),
      l(
        "Impor RAB dari foto atau PDF lewat Google Gemini (keluaran JSON sesuai skema Zod). Hasilnya masuk sebagai draf di editor dengan baris kurang yakin ditandai kuning dan cek silang jumlah terhadap dokumen asli.",
        "Import an RAB from a photo or PDF with Google Gemini (structured JSON checked with Zod). Results land in the editor as a draft, uncertain rows are highlighted in yellow, and totals are cross-checked against the source document.",
      ),
      l(
        "Invoice dibuat dari persentase RAB (misalnya DP 30%), dari salinan semua item, atau kosong, dengan status Draft, Terkirim, Lunas, dan Batal.",
        "An invoice starts from a percentage of the RAB (a 30% deposit, say), a copy of every item, or a blank page, with Draft, Sent, Paid, and Cancelled statuses.",
      ),
      l(
        "Kop, logo, cap, dan tanda tangan diunggah sekali, lalu bisa dinyalakan atau dimatikan saat mencetak. Dokumen tetap hitam di atas putih walau aplikasi dalam mode gelap.",
        "The letterhead, logo, stamp, and signature are uploaded once, then switched on or off when printing. Documents stay black on white even when the app is in dark mode.",
      ),
      l(
        "Setiap akun terikat ke satu perusahaan dan setiap Server Action memeriksa companyId dari sesi, lengkap dengan halaman Kebijakan Privasi dan Syarat Layanan.",
        "Each account belongs to one company and every Server Action checks the companyId from the session, alongside Privacy Policy and Terms of Service pages.",
      ),
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma 7", "Zod", "Tailwind CSS", "Gemini API"],
    facts: [
      { value: "3", label: l("dokumen dari 1 RAB", "documents from 1 RAB") },
      { value: "4", label: l("status invoice", "invoice statuses") },
      { value: "A4", label: l("siap cetak dan PDF", "ready to print or PDF") },
    ],
    repos: [{ label: "rab-mate", href: gh("rab-mate") }],
    visual: {
      kind: "image",
      src: "/projects/rab-mate/landing.png",
      alt: l(
        "Landing page RAB Mate: judul Buat RAB, invoice, dan BAST tanpa ribet hitung ulang, dengan tombol Coba gratis",
        "RAB Mate landing page: a headline about making RABs, invoices, and BASTs without recalculating, with a free trial button",
      ),
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "pdf-mate",
    title: l("PDF Mate", "PDF Mate"),
    kicker: l("Produk pribadi", "Personal product"),
    year: "2026",
    tracks: ["software"],
    summary: l(
      "Alat PDF di browser: gabung, pisah, dan edit tanpa daftar dan tanpa watermark. Semua pemrosesan terjadi di perangkat pengguna, jadi file tidak pernah diunggah ke server.",
      "PDF tools in the browser: merge, split, and edit with no sign-up and no watermark. All processing happens on the user's device, so files are never uploaded to a server.",
    ),
    points: [
      l(
        "Gabung hingga 20 PDF dengan thumbnail dan urutan yang bisa diatur lewat drag and drop atau keyboard. File rusak atau terkunci kata sandi ditandai dan mengunci tombol gabung.",
        "Merge up to 20 PDFs with thumbnails and an order set by drag and drop or the keyboard. Broken or password-locked files are flagged and block the merge button.",
      ),
      l(
        "Pisah per rentang (1-3, 5, 8-10), setiap N halaman, atau dengan memilih halaman. Input yang salah langsung diberi pesan yang jelas, dan hasil banyak file diunduh sebagai ZIP.",
        "Split by range (1-3, 5, 8-10), every N pages, or by picking pages. Bad input gets a clear message right away, and multi-file results download as a ZIP.",
      ),
      l(
        "Editor overlay dengan sembilan alat, undo/redo, dan shortcut keyboard. Posisi objek tetap tepat di halaman yang diputar 90°, 180°, atau 270°.",
        "An overlay editor with nine tools, undo/redo, and keyboard shortcuts. Objects land in the right place even on pages rotated 90°, 180°, or 270°.",
      ),
      l(
        "Thumbnail hanya dirender saat mendekati layar, satu per satu lewat antrean, supaya dokumen panjang tetap mulus di-scroll.",
        "Thumbnails render only as they near the screen, one at a time through a queue, so long documents still scroll smoothly.",
      ),
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "pdf.js", "pdf-lib", "fflate", "Tailwind CSS", "Motion"],
    facts: [
      { value: "0", label: l("file diunggah ke server", "files uploaded to a server") },
      { value: "20", label: l("PDF per gabungan", "PDFs per merge") },
      { value: "9", label: l("alat editor", "editor tools") },
    ],
    repos: [{ label: "pdf-mate", href: gh("pdf-mate") }],
    visual: {
      kind: "image",
      src: "/projects/pdf-mate/landing.png",
      alt: l(
        "Landing page PDF Mate: judul Semua alat PDF-mu, satu tempat, di samping demo Gabung PDF dengan tiga file",
        "PDF Mate landing page: the headline beside a Merge PDF demo with three files",
      ),
      width: 2160,
      height: 1350,
    },
  },
  {
    slug: "skin-lesion",
    title: l("Klasifikasi Lesi Kanker Kulit", "Skin Lesion Classification"),
    kicker: l("Penelitian", "Research"),
    year: "2024",
    tracks: ["ai"],
    summary: l(
      "Pipeline klasik computer vision untuk membedakan lesi jinak dan ganas dari 10.605 citra, tanpa deep learning, supaya setiap fitur bisa dijelaskan.",
      "A classic computer vision pipeline that separates benign from malignant lesions across 10,605 images, without deep learning, so every feature can be explained.",
    ),
    points: [
      l(
        "Segmentasi lesi dengan K-Means dan pembersihan mask lewat operasi morfologi.",
        "Lesion segmentation with K-Means and mask cleanup through morphological operations.",
      ),
      l(
        "Fitur tekstur GLCM (contrast, correlation, energy, homogeneity) dan fitur bentuk (area, perimeter).",
        "GLCM texture features (contrast, correlation, energy, homogeneity) and shape features (area, perimeter).",
      ),
      l(
        "Membandingkan tiga kernel SVM, lalu tuning GridSearchCV 10-fold: RBF (C=100, gamma=1) naik dari 81,2% menjadi 83,0% pada 1.000 citra uji.",
        "Compared three SVM kernels, then tuned with 10-fold GridSearchCV: RBF (C=100, gamma=1) went from 81.2% to 83.0% on 1,000 test images.",
      ),
    ],
    stack: ["Python", "OpenCV", "scikit-image", "scikit-learn", "Jupyter"],
    facts: [
      { value: l("10.605", "10,605"), label: l("citra dataset", "dataset images") },
      { value: l("83,0%", "83.0%"), label: l("akurasi akhir", "final accuracy") },
    ],
    repos: [{ label: "skin-cancer-classification", href: gh("skin-cancer-classification") }],
    visual: { kind: "svm" },
  },
  {
    slug: "cartoon-3d-shorts",
    title: l("Cartoon 3D Shorts", "Cartoon 3D Shorts"),
    kicker: l("Skill Claude Code", "Claude Code skill"),
    year: "2026",
    tracks: ["skill"],
    summary: l(
      "Empat skill Claude Code yang mengubah ide cerita menjadi video animasi Shorts vertikal dan video panjang horizontal (plus repo versi Inggris), dirender lokal dengan three.js di dalam Remotion.",
      "Four Claude Code skills that turn a story idea into vertical animated Shorts and long horizontal videos (plus an English repo), rendered locally with three.js inside Remotion.",
    ),
    points: [
      l(
        "/generate-naskah dan /generate-vidio untuk Shorts 1080×1920, serta versi -panjang untuk video horizontal 1920×1080 (6–9 menit per bab).",
        "/generate-naskah and /generate-vidio build 1080×1920 Shorts, while the -panjang skills build 6–9 minute horizontal 1920×1080 videos by chapter.",
      ),
      l(
        "Dua gaya visual 3D: gaya lukisan toon awal dan tampilan dunia hidup PBR (langit HDRI, tekstur/model CC0 dari Poly Haven, pohon dan rumah prosedural) dengan cast tetap (Mbah Sri dan Dimas).",
        "Two 3D visual looks: the original painterly toon style and a PBR living-world look (HDRI sky, Poly Haven CC0 textures and models, procedural trees and kampung houses) with a recurring cast (Mbah Sri and Dimas).",
      ),
      l(
        "Narasi ElevenLabs menyimpan waktu tiap kata untuk sinkronisasi caption, potongan shot, dan efek suara. Claude merender still per shot dan memeriksanya sebelum render final.",
        "ElevenLabs narration stores per-word timing to drive captions, shot cuts, and sound effects. Claude renders a still per shot and inspects it before the final render.",
      ),
      l(
        "Sains di setiap video wajib nyata dari minimal dua sumber terpercaya. Ceritanya boleh fiksi, tapi tidak ada kejadian, tanggal, atau kutipan yang dikarang sebagai fakta.",
        "The science in every video has to be real from at least two reliable sources. The story may be fiction, but no event, date, or quote is invented as fact.",
      ),
    ],
    stack: ["Claude Code", "Remotion", "three.js", "TypeScript", "Python", "ElevenLabs", "ffmpeg"],
    facts: [
      { value: "4", label: l("perintah skill", "skill commands") },
      { value: "17", label: l("video di repo", "videos in the repo") },
      { value: "2", label: l("format: Shorts & panjang", "formats: Shorts & long") },
    ],
    repos: [
      { label: "cartoon-3d-shorts", href: gh("cartoon-3d-shorts"), short: "ID" },
      { label: "cartoon-3d-shorts-en", href: gh("cartoon-3d-shorts-en"), short: "EN" },
    ],
    visual: {
      kind: "image",
      src: "/projects/cartoon/sampul.jpg",
      alt: l(
        "Enam frame vertikal dari video buatan skill ini: kapal layar yang miring, tokoh kartun di dermaga dan pantai, kendi tanah liat berembun, masing-masing dengan caption per kata",
        "Six vertical frames from videos made with these skills: a listing sailing ship, cartoon characters on a pier and a beach, a sweating clay jar, each with a word-by-word caption",
      ),
      width: 1840,
      height: 533,
    },
  },
  {
    slug: "monday-notch",
    title: l("Monday Notch", "Monday Notch"),
    kicker: l("Aplikasi desktop", "Desktop app"),
    year: "2026",
    tracks: ["software"],
    summary: l(
      "Notch kecil di atas layar Windows. Musik dengan lirik tersinkron, kontrol cepat, timer fokus, to-do, dan catatan, semuanya satu hover jauhnya.",
      "A small notch at the top of a Windows screen. Music with synced lyrics, quick controls, a focus timer, to-dos, and notes, all one hover away.",
    ),
    points: [
      l(
        "Tiga slot widget di notch tertutup: baterai, jam, cuaca, ping, FPS, atau to-do.",
        "Three widget slots on the closed notch: battery, clock, weather, ping, FPS, or to-do.",
      ),
      l(
        "Enam halaman, dari Control Center sampai timer fokus dan catatan cepat.",
        "Six pages, from a Control Center to a focus timer and quick notes.",
      ),
      l(
        "Satu file .exe tanpa instalasi, runtime .NET sudah dibundel.",
        "A single .exe with nothing to install, the .NET runtime is bundled.",
      ),
    ],
    stack: ["C#", ".NET 8", "Windows 10 / 11"],
    repos: [{ label: "monday-notch", href: gh("monday-notch") }],
    visual: {
      kind: "image",
      src: "/projects/notch/control-center.png",
      alt: l("Monday Notch terbuka di halaman Control Center", "Monday Notch open on the Control Center page"),
      width: 1012,
      height: 536,
      tone: "dark",
    },
  },
  {
    slug: "discord-lyrics",
    title: l("Discord Lyrics Spotify", "Discord Lyrics Spotify"),
    kicker: l("Proyek sampingan", "Side project"),
    year: "2026",
    tracks: ["software"],
    summary: l(
      "Baris lirik lagu yang sedang diputar di Spotify muncul sebagai status Discord, bergerak mengikuti lagu. Tanpa API key Spotify dan tanpa Premium.",
      "The lyric line of whatever is playing in Spotify shows up as a Discord status and moves with the song. No Spotify API key and no Premium needed.",
    ),
    points: [
      l(
        "Membaca pemutaran dari Windows media controls, lalu mencocokkan lirik dari LRCLIB.",
        "Reads playback from Windows media controls, then matches lyrics from LRCLIB.",
      ),
      l(
        "Halaman setup lokal di browser untuk validasi dan penyimpanan token di mesin pengguna.",
        "A local setup page in the browser validates the token and stores it on the user's machine.",
      ),
    ],
    stack: ["Node.js", "JavaScript", "LRCLIB", "Windows Media API"],
    repos: [{ label: "discord-lyrics-spotify", href: gh("discord-lyrics-spotify") }],
    visual: { kind: "lyrics" },
  },
];

const experienceSource = [
  {
    role: l("Fullstack Web Developer Intern", "Fullstack Web Developer Intern"),
    org: "PT. Sinar Mulia Plasindo Lestari",
    period: "2025",
    note: l("3 bulan", "3 months"),
    body: l(
      "Membangun aplikasi Koperasi POS bersama tim: modul inventori, simpanan dan pinjaman, portal anggota, serta akses berbasis peran.",
      "Built the Koperasi POS app with a team: inventory, savings and loans, the member portal, and role-based access.",
    ),
  },
  {
    role: l("Mechanical Design Engineer & Staf Akuntansi", "Mechanical Design Engineer & Accounting Staff"),
    org: "CV. Bata Api Teknik",
    period: "2022–2025",
    note: l("sambil kuliah", "while studying"),
    body: l(
      "Merancang komponen teknis di Autodesk Inventor dan menyusun gambar kerja produksi. Mengelola pembukuan, laporan keuangan, dan Bill of Materials. Pemahaman alur stok dan uang dari sini terpakai langsung saat membangun sistem POS.",
      "Designed technical components in Autodesk Inventor and prepared production drawings. Kept the books, financial reports, and Bills of Materials. What I learned about stock and money flow here went straight into the POS system.",
    ),
  },
  {
    role: l("S1 Teknik Informatika", "B.Sc. Informatics Engineering"),
    org: "Universitas Komputer Indonesia (UNIKOM)",
    period: "2022–2026",
    note: l("IPK 3.32", "GPA 3.32"),
    body: l(
      "Skripsi tentang deteksi dan pemetaan kesiapan panen padi menggunakan citra drone berbasis edge computing dan SIG.",
      "Thesis on detecting and mapping rice harvest readiness from drone imagery, using edge computing and GIS.",
    ),
  },
];

const skillSource = [
  {
    group: l("Computer vision & ML", "Computer vision & ML"),
    items: ["OpenCV", "scikit-learn", "scikit-image", "NumPy", "K-Means & HSV segmentation", "GLCM", "SVM"],
  },
  { group: l("LLM & pencarian", "LLMs & search"), items: ["Ollama", "Gemini API", "ChromaDB", "BM25 + vektor", "sqlglot", "LLM-as-a-judge"] },
  { group: l("Geospasial", "Geospatial"), items: ["Rasterio", "GeoTIFF", "OpenDroneMap", "Leaflet"] },
  { group: l("Backend", "Backend"), items: ["FastAPI", "Laravel 11", "Pydantic", "REST API", "PostgreSQL", "MySQL"] },
  { group: l("Frontend", "Frontend"), items: ["Next.js", "React", "TypeScript", "Livewire", "Tailwind CSS"] },
  { group: l("Alat", "Tools"), items: ["Docker", "Git", "GitHub", "VS Code", "Autodesk Inventor"] },
];

const ui = {
  id: {
    metaDescription:
      "Fullstack developer dari Bandung yang sedang mendalami AI. Aplikasi web dengan Laravel dan Next.js, pengolahan citra, dan aplikasi LLM yang menjawab dari dokumen dan database.",
    skip: "Lewati ke konten",
    nav: { home: "Beranda", work: "Karya", experience: "Pengalaman", about: "Tentang", contact: "Kontak" },
    navLabel: "Navigasi utama",
    clock: "Waktu lokal Bandung",
    langLabel: "Bahasa",
    themeToLight: "Ganti ke tema terang",
    themeToDark: "Ganti ke tema gelap",
    hero: {
      name: "Ryan M Hildan.",
      role: ["Fullstack developer,", " ", "sedang mendalami AI", "."],
      intro:
        "Nama lengkap saya Ryan Muhammad Hildan, lulusan Teknik Informatika UNIKOM. Saya membangun aplikasi web fullstack dengan Laravel dan Next.js, dan sistem pengolahan citra dengan OpenCV dan FastAPI. Sekarang saya sedang belajar membuat aplikasi LLM yang hasilnya bisa diukur, seperti asisten dokumen dan tanya-jawab ke database.",
      headline: "Ryan M Hildan.\nFullstack developer, sedang mendalami AI.",
      headlineAccent: "sedang mendalami AI.",
      videoPause: "Jeda video latar",
      videoPlay: "Putar video latar",
      ctaEmail: "Kirim email",
      ctaWork: "Lihat proyek",
      now: "Saat ini",
      status: "Status",
      statusValue: "Terbuka untuk posisi penuh waktu",
      based: "Domisili",
      basedValue: "Bandung, Indonesia",
      localTime: "Waktu lokal",
      stack: "Sehari-hari",
      stackValue: "Laravel, Next.js, Python, OpenCV",
      links: "Tautan",
    },
    work: {
      title: "Karya",
      eyebrow: "Karya pilihan, 2024 sampai sekarang",
      filterLabel: "Saring proyek",
      filters: { all: "Semua", software: "Software", ai: "AI & Computer Vision", skill: "Claude Skill" },
      details: "Detail proyek",
      demo: "Demo langsung",
      newTab: "(tab baru)",
      back: "Semua proyek",
      overview: "Ringkasan",
      stack: "Teknologi utama",
      gallery: "Tangkapan layar",
      links: "Tautan",
      openImage: "Buka gambar ukuran penuh",
      prev: "Proyek sebelumnya",
      next: "Proyek berikutnya",
      notFound: "Proyek tidak ditemukan.",
    },
    visuals: {
      svmCaption: "Akurasi pada 1.000 citra uji",
      svmAxis: "sumbu 70–85%",
      svmNote: "Hanya untuk pembelajaran. Hasil model bukan diagnosis medis.",
      lyricsNote: "Demo. Lirik asli muncul saat aplikasi berjalan",
      lyricsLine: "baris lirik",
    },
    experience: { title: "Pengalaman", eyebrow: "Kerja dan kuliah" },
    about: {
      eyebrow: "Latar belakang",
      lead: ["Tiga tahun saya kuliah sambil bekerja: menggambar komponen mesin, lalu ", "merapikan pembukuan", "."],
      body: [
        "Dari situ saya belajar bahwa stok, uang, dan wewenang punya aturan yang tidak boleh ditebak. Itu yang saya bawa ke setiap aplikasi: angka dihitung di server, peran dipisahkan dengan jelas, dan alurnya mengikuti cara orang benar-benar bekerja.",
        "Di sisi computer vision, saya lebih suka pipeline yang bisa dijelaskan langkah demi langkah, lalu dibawa keluar dari notebook menjadi API dan aplikasi yang bisa dipakai orang lain.",
        "Ke depan, saya ingin berkembang sebagai AI Engineer atau Data Scientist: mengolah data sampai jadi model, menguji hasilnya dengan jujur, lalu menjalankannya di sistem yang dipakai sehari-hari.",
      ],
      skills: "Yang saya pakai",
      tech: {
        title: "Teknologi yang saya pakai",
        web: "web dan backend",
        vision: "data, computer vision, dan LLM",
        also: "Juga:",
        alsoItems: "scikit-image, Rasterio, GeoTIFF, OpenDroneMap, segmentasi K-Means dan HSV, GLCM, SVM, ChromaDB, BM25, sqlglot, evaluasi LLM-as-a-judge, REST API, dan Autodesk Inventor.",
      },
    },
    download: {
      portfolio: "Unduh portofolio",
      note: "Portofolio dalam bentuk slide PDF",
    },
    contact: {
      eyebrow: "Email, WhatsApp, atau LinkedIn",
      title: ["Punya proyek atau posisi yang cocok? ", "Kirim email."],
      copy: "Salin email",
      copied: "Tersalin",
      copiedLive: "Email tersalin ke clipboard",
      phone: "Telepon / WhatsApp",
      footer: "Dibuat dengan Next.js",
    },
  },
  en: {
    metaDescription:
      "Fullstack developer from Bandung, growing into AI. Web apps with Laravel and Next.js, image processing, and LLM apps that answer from documents and databases.",
    skip: "Skip to content",
    nav: { home: "Home", work: "Work", experience: "Experience", about: "About", contact: "Contact" },
    navLabel: "Main navigation",
    clock: "Local time in Bandung",
    langLabel: "Language",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    hero: {
      name: "Ryan M Hildan.",
      role: ["A fullstack developer,", " ", "growing into AI", "."],
      intro:
        "My full name is Ryan Muhammad Hildan, an Informatics Engineering graduate from UNIKOM. I build fullstack web apps with Laravel and Next.js, and image processing systems with OpenCV and FastAPI. Right now I am learning to build LLM apps whose results can be measured, such as a document assistant and question answering over a database.",
      headline: "Ryan M Hildan.\nFullstack developer, growing into AI.",
      headlineAccent: "growing into AI.",
      videoPause: "Pause background video",
      videoPlay: "Play background video",
      ctaEmail: "Send an email",
      ctaWork: "See the projects",
      now: "Right now",
      status: "Status",
      statusValue: "Open to full-time roles",
      based: "Based in",
      basedValue: "Bandung, Indonesia",
      localTime: "Local time",
      stack: "Day to day",
      stackValue: "Laravel, Next.js, Python, OpenCV",
      links: "Links",
    },
    work: {
      title: "Work",
      eyebrow: "Selected work, 2024 to now",
      filterLabel: "Filter projects",
      filters: { all: "All", software: "Software", ai: "AI & Computer Vision", skill: "Claude Skill" },
      details: "Project details",
      demo: "Live demo",
      newTab: "(new tab)",
      back: "All projects",
      overview: "Overview",
      stack: "Main stack",
      gallery: "Screenshots",
      links: "Links",
      openImage: "Open full-size image",
      prev: "Previous project",
      next: "Next project",
      notFound: "Project not found.",
    },
    visuals: {
      svmCaption: "Accuracy on 1,000 test images",
      svmAxis: "axis 70–85%",
      svmNote: "For learning only. Model output is not a medical diagnosis.",
      lyricsNote: "Demo. Real lyrics show up when the app runs",
      lyricsLine: "lyric line",
    },
    experience: { title: "Experience", eyebrow: "Work and study" },
    about: {
      eyebrow: "Background",
      lead: ["For three years I studied while working: drawing machine parts, then ", "keeping the books", "."],
      body: [
        "That taught me stock, money, and permissions follow rules you cannot guess at. I bring that into every app: numbers are computed on the server, roles are kept clearly apart, and the flow follows how people actually work.",
        "On the computer vision side, I prefer pipelines that can be explained step by step, then taken out of the notebook and turned into APIs and apps other people can use.",
        "Next, I want to grow as an AI Engineer or Data Scientist: taking data all the way to a model, testing the results honestly, then running it inside systems people use every day.",
      ],
      skills: "What I use",
      tech: {
        title: "The stack I work with",
        web: "web and backend",
        vision: "data, computer vision, and LLMs",
        also: "Also:",
        alsoItems: "scikit-image, Rasterio, GeoTIFF, OpenDroneMap, K-Means and HSV segmentation, GLCM, SVM, ChromaDB, BM25, sqlglot, LLM-as-a-judge evaluation, REST APIs, and Autodesk Inventor.",
      },
    },
    download: {
      portfolio: "Download portfolio",
      note: "The portfolio as PDF slides",
    },
    contact: {
      eyebrow: "Email, WhatsApp, or LinkedIn",
      title: ["Have a project or a role that fits? ", "Send an email."],
      copy: "Copy email",
      copied: "Copied",
      copiedLive: "Email copied to clipboard",
      phone: "Phone / WhatsApp",
      footer: "Built with Next.js",
    },
  },
};

export type Dict = (typeof ui)["id"];

export function getContent(lang: Lang) {
  const pick = (x: { id: string; en: string }) => x[lang];
  const projects = projectSource.map((p) => ({
    ...p,
    title: p.title[lang],
    kicker: p.kicker[lang],
    summary: p.summary[lang],
    points: p.points.map((x) => x[lang]),
    facts: p.facts?.map((f) => ({ value: typeof f.value === "string" ? f.value : f.value[lang], label: f.label[lang] })),
    visual:
      p.visual.kind === "image"
        ? { ...p.visual, alt: p.visual.alt[lang], extras: p.visual.extras?.map((x) => ({ ...x, alt: x.alt[lang] })) }
        : p.visual,
    detail: resolveDetail(details[p.slug], pick),
  }));
  const experience = experienceSource.map((e) => ({
    ...e,
    role: e.role[lang],
    note: e.note[lang],
    body: e.body[lang],
  }));
  const skills = skillSource.map((s) => ({ group: s.group[lang], items: s.items }));
  return { dict: ui[lang] as Dict, projects, experience, skills };
}

export type Project = ReturnType<typeof getContent>["projects"][number];

function resolveDetail(d: DetailSource | undefined, pick: (x: L) => string) {
  if (!d) return null;
  return {
    overview: d.overview.map(pick),
    sections: d.sections.map((sec) => ({ title: pick(sec.title), items: sec.items.map(pick) })),
    gallery: (d.gallery ?? []).map((g) => ({ ...g, alt: pick(g.alt), caption: pick(g.caption) })),
    links: (d.links ?? []).map((x) => ({ label: pick(x.label), href: x.href })),
    note: d.note ? pick(d.note) : null,
  };
}
