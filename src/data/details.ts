// Long-form content for each project's detail page, taken from the projects' own READMEs.
// Kept apart from content.ts so the cards stay short and this file can grow freely.

type L = { id: string; en: string };
const l = (id: string, en: string): L => ({ id, en });

export type Shot = { src: string; alt: L; caption: L; width: number; height: number };

export type DetailSource = {
  overview: L[];
  sections: { title: L; items: L[] }[];
  gallery?: Shot[];
  /** Extra outbound links beyond the repos and demo, e.g. a release download. */
  links?: { label: L; href: string }[];
  /** Plain caveat shown at the end, when the project needs one. */
  note?: L;
};

const shot = (src: string, width: number, height: number, alt: L, caption: L): Shot => ({ src, width, height, alt, caption });

export const details: Record<string, DetailSource> = {
  "rice-harvest": {
    overview: [
      l(
        "Skripsi saya berjudul \"Deteksi dan Pemetaan Kesiapan Panen Padi Menggunakan Citra Drone Berbasis Edge Computing dan Sistem Informasi Geografis (SIG)\". Foto drone sawah diolah di satu laptop menjadi peta yang menunjukkan bagian mana yang sudah matang, lengkap dengan verdict siap panen dan file GeoTIFF yang bisa diunduh.",
        "My thesis is titled \"Detecting and Mapping Rice Harvest Readiness from Drone Imagery with Edge Computing and a Geographic Information System (GIS)\". Drone photos of a paddy are processed on a single laptop into a map of which parts are ripe, with a harvest verdict and downloadable GeoTIFF files.",
      ),
      l(
        "Stitching, segmentasi, dan ekspor berjalan offline dari awal sampai akhir. Internet hanya dipakai untuk memuat tile OpenStreetMap di latar peta, dan tanpa internet pun layer orthophoto dan klasifikasi tetap tampil.",
        "Stitching, segmentation, and export run offline from start to finish. The internet is only used to load OpenStreetMap tiles behind the map, and without it the orthophoto and classification layers still show.",
      ),
      l(
        "Saya memakai segmentasi HSV, bukan deep learning: kematangan padi terlihat jelas dari pergeseran warna kanopi dari hijau ke kuning, prosesnya cepat di laptop tanpa GPU, dan setiap keputusan bisa dijelaskan dari angka threshold.",
        "I used HSV segmentation rather than deep learning: rice ripeness shows clearly as the canopy shifts from green to yellow, it runs fast on a laptop without a GPU, and every decision can be explained from the threshold values.",
      ),
    ],
    sections: [
      {
        title: l("Alur pengolahan", "Processing pipeline"),
        items: [
          l("Foto drone (JPG dengan GPS di EXIF, overlap 70–80%) dijahit NodeODM menjadi orthophoto GeoTIFF ber-georeferensi, target 5 cm/piksel.", "Drone photos (JPG with GPS in EXIF, 70–80% overlap) are stitched by NodeODM into a georeferenced GeoTIFF orthophoto, targeting 5 cm per pixel."),
          l("Pra-pemrosesan Gaussian Blur dan CLAHE, lalu konversi RGB ke HSV.", "Gaussian Blur and CLAHE preprocessing, then RGB to HSV conversion."),
          l("Threshold HSV menghasilkan mask kuning (matang) dan hijau (belum matang), dirapikan dengan morfologi. Rentang hue keduanya sengaja tidak beririsan.", "HSV thresholds produce a yellow (ripe) and a green (unripe) mask, cleaned with morphology. The two hue ranges deliberately do not overlap."),
          l("Persentase kuning terhadap total piksel padi dibandingkan dengan ambang 60%, untuk seluruh orthophoto. Ambangnya bisa diubah per request.", "The yellow share of all rice pixels is compared against a 60% threshold, across the whole orthophoto. The threshold can be changed per request."),
          l("Keluaran: orthophoto dan klasifikasi GeoTIFF (bisa langsung dibuka di QGIS), PNG overlay untuk Leaflet, peta PNG 300 DPI untuk laporan, dan JSON hasil.", "Outputs: orthophoto and classification GeoTIFFs (they open in QGIS as-is), PNG overlays for Leaflet, a 300 DPI PNG map for reports, and a JSON result."),
        ],
      },
      {
        title: l("Backend (FastAPI)", "Backend (FastAPI)"),
        items: [
          l("12 endpoint REST: stitching, status job, klasifikasi, upload manual, daftar hasil, unduh file, riwayat per lahan, health check, dan status NodeODM.", "12 REST endpoints: stitching, job status, classification, manual upload, result list, file download, per-field history, health check, and NodeODM status."),
          l("Stitching berjalan sebagai job asinkron karena bisa memakan 10 menit sampai beberapa jam. Klasifikasi biasanya selesai di bawah satu menit.", "Stitching runs as an asynchronous job because it can take 10 minutes to several hours. Classification usually finishes in under a minute."),
          l("Riwayat deteksi disimpan per lahan di SQLite.", "Detection history is stored per field in SQLite."),
          l("Pipeline yang sama bisa dijalankan tanpa server lewat CLI, dan ada tes instalasi serta smoke test endpoint.", "The same pipeline runs without the server through a CLI, with an install check and an endpoint smoke test."),
          l("Notebook riset menyimpan kalibrasi threshold: uji sensitivitas hue, histogram sebaran hue, dan rekap studi kasus dua lahan.", "A research notebook keeps the threshold calibration: hue sensitivity tests, hue histograms, and a two-field case study."),
        ],
      },
      {
        title: l("Frontend (Next.js)", "Frontend (Next.js)"),
        items: [
          l("7 halaman: beranda, upload, progres stitching, daftar hasil, detail hasil dengan peta, riwayat per lahan, dan status sistem.", "7 pages: home, upload, stitching progress, result list, result detail on a map, per-field history, and system status."),
          l("Dua mode upload: foto drone mentah, atau hasil yang sudah diproses di luar sistem.", "Two upload modes: raw drone photos, or results already processed outside the system."),
          l("Peta Leaflet di atas OpenStreetMap dengan auto-zoom ke batas lahan. Layer orthophoto dan klasifikasi bisa dinyalakan terpisah, opasitasnya diatur dengan slider.", "A Leaflet map over OpenStreetMap that zooms to the field bounds. The orthophoto and classification layers toggle separately, with an opacity slider."),
          l("Next.js 15, React 19, TypeScript, Tailwind CSS, dan Leaflet.", "Next.js 15, React 19, TypeScript, Tailwind CSS, and Leaflet."),
        ],
      },
    ],
    gallery: [
      shot("/projects/rice/web-hasil-peta.png", 1440, 900,
        l("Halaman detail hasil: layer klasifikasi di atas peta, verdict SIAP PANEN 74,23%, dan panel statistik", "Result detail page: classification layer over the map, a READY TO HARVEST verdict at 74.23%, and a statistics panel"),
        l("Detail hasil: verdict, statistik, dan unduhan GeoTIFF di atas peta", "Result detail: verdict, statistics, and GeoTIFF downloads over the map")),
      shot("/projects/rice/web-upload.png", 1440, 870,
        l("Halaman upload dengan dua mode", "Upload page with two modes"),
        l("Upload: foto drone mentah atau hasil manual", "Upload: raw drone photos or a manual result")),
      shot("/projects/rice/api-orthophoto.jpg", 1200, 1040,
        l("Orthophoto sawah hasil stitching foto drone", "Paddy orthophoto stitched from drone photos"),
        l("Orthophoto hasil stitching NodeODM", "Orthophoto stitched by NodeODM")),
      shot("/projects/rice/api-klasifikasi.jpg", 1200, 1040,
        l("Orthophoto yang sama dengan overlay kuning pada padi matang dan hijau pada padi belum matang", "The same orthophoto with yellow over ripe rice and green over unripe rice"),
        l("Klasifikasi per piksel: kuning matang, hijau belum matang", "Per-pixel classification: yellow ripe, green unripe")),
      shot("/projects/rice/api-siap-panen.jpg", 1200, 1070,
        l("Peta verdict SIAP PANEN: 74,2% kuning", "READY TO HARVEST verdict map: 74.2% yellow"),
        l("Siap panen: 74,2% kuning, 14,2 poin di atas ambang", "Ready: 74.2% yellow, 14.2 points above the threshold")),
      shot("/projects/rice/api-belum-siap.jpg", 1200, 627,
        l("Peta verdict BELUM SIAP PANEN: 19,8% kuning", "NOT READY verdict map: 19.8% yellow"),
        l("Belum siap: 19,8% kuning, sebagian besar petak masih hijau", "Not ready: 19.8% yellow, most plots still green")),
      shot("/projects/rice/web-hasil-list.png", 1440, 1000,
        l("Daftar kartu hasil klasifikasi dengan verdict dan persentase", "Result cards with verdict and percentage"),
        l("Semua hasil klasifikasi", "All classification results")),
      shot("/projects/rice/web-riwayat.png", 1440, 750,
        l("Tabel riwayat deteksi dengan filter lahan", "Detection history table with a field filter"),
        l("Riwayat deteksi per lahan", "Detection history per field")),
    ],
    note: l(
      "Sistem ini membaca warna kanopi, bukan kadar air gabah. Hasilnya alat bantu keputusan, bukan pengganti petani yang turun ke sawah.",
      "The system reads canopy colour, not grain moisture. Its result supports a decision; it does not replace a farmer walking the field.",
    ),
  },

  rabmate: {
    overview: [
      l(
        "RABmate AI membantu tim estimasi, proyek, dan keuangan menyusun Rencana Anggaran Biaya dan dokumen yang mengikutinya: penawaran, invoice, SPK, dan BAST. Dipakai untuk berbagai jenis proyek, dari konstruksi dan fabrikasi sampai IT dan jasa profesional.",
        "RABmate AI helps estimating, project, and finance teams draft cost estimates (RAB) and the documents that follow them: quotations, invoices, work orders (SPK), and handover reports (BAST). It covers many kinds of projects, from construction and fabrication to IT and professional services.",
      ),
      l(
        "Tiga prinsip dipegang di seluruh aplikasi: angka dihitung server, setiap harga punya sumber, dan AI hanya membantu sementara manusia yang memutuskan.",
        "Three principles run through the whole app: numbers are computed on the server, every price has a source, and the AI only assists while people make the decisions.",
      ),
      l(
        "Setelah MVP, saya menambah kop surat per organisasi (kop gambar atau kop teks dengan logo dan garis ganda), tanda tangan dan cap perusahaan, pratinjau PDF di dalam web, mode AI lewat API, OCR lewat AI sebagai cadangan Tesseract, dan tampilan baru dengan shadcn/ui. Dokumen yang sudah terbit tidak ikut berubah, karena PDF-nya disimpan saat terbit.",
        "After the MVP, I added per-organisation letterheads (full image or text with logo and double rule), company signatures and stamps, an in-app PDF preview, an API mode for the AI, AI OCR as a fallback to Tesseract, and a new interface built with shadcn/ui. Documents already issued do not change, since their PDFs are stored when they are issued.",
      ),
    ],
    sections: [
      {
        title: l("Modul", "Modules"),
        items: [
          l("RAB: item material, jasa, upah, dan peralatan; pajak dan diskon; versi, perbandingan versi, approval; impor dan ekspor XLSX.", "Estimates: material, service, labour, and equipment items; tax and discounts; versions, version comparison, approval; XLSX import and export."),
          l("Katalog harga dengan riwayat per item, pemasok, referensi, dan verifikasi oleh approver.", "A price catalogue with per-item history, suppliers, references, and approver verification."),
          l("Dokumen terbit dengan nomor resmi, snapshot beku, kode verifikasi di tiap halaman, kop teks dengan logo atau kop gambar, tanda tangan dan cap perusahaan (latar putih otomatis transparan, bisa dimatikan per penerbitan), serta pratinjau PDF di dalam web (pdf.js) yang tetap jalan di ponsel.", "Issued documents with official numbers, frozen snapshots, a verification code on every page, a text letterhead with logo or a full image letterhead, company signature and stamp (white background made transparent automatically, toggleable per issue), and an in-app PDF preview (pdf.js) that also works on phones."),
          l("Penawaran dengan termin, invoice per termin, dan pembayaran parsial dengan sisa tagihan.", "Quotations with payment terms, invoices per term, and partial payments with outstanding balances."),
          l("SPK dari penawaran yang diterima, dan BAST sebagian atau akhir dengan kontrol volume kumulatif.", "Work orders from accepted quotations, and partial or final handovers with cumulative volume control."),
        ],
      },
      {
        title: l("Asisten AI (lokal atau API)", "AI assistant (local or API)"),
        items: [
          l("Bawaannya berjalan di komputer pengguna lewat Hermes Agent dan Ollama.", "By default it runs on the user's machine through Hermes Agent and Ollama."),
          l("Mode API memakai penyedia kompatibel OpenAI (Groq, Gemini, OpenRouter) tanpa perlu GPU. Ini pilihan sadar, bukan cadangan otomatis: halaman menyebut host yang menerima data, dan tidak ada perpindahan otomatis antara dua mode.", "API mode uses an OpenAI-compatible provider (Groq, Gemini, OpenRouter) with no GPU needed. It is a deliberate choice, not an automatic fallback: the page names the host that receives the data, and there is no automatic switching between the two modes."),
          l("Membuat draft item RAB dari deskripsi dan mengekstrak item dari berkas PDF, XLSX, CSV, atau foto dengan rujukan halaman dan baris. Halaman scan dan foto dibaca Tesseract bila terpasang, atau oleh model API seperti Gemini sebagai cadangan OCR.", "Drafts estimate items from a description and extracts items from PDF, XLSX, CSV, or photo files with page and row references. Scanned pages and photos are read by Tesseract when installed, or by an API model such as Gemini as an OCR fallback."),
          l("Chat proyek menjawab dari data proyek dengan kutipan sumber; setiap jawaban diperiksa kode dan ditandai bila meragukan.", "Project chat answers from project data with cited sources; every answer is checked in code and flagged when doubtful."),
          l("Hanya membaca lewat tool read-only: tidak pernah mengubah RAB atau menerbitkan dokumen.", "Reads only through read-only tools: it never edits an estimate or issues a document."),
        ],
      },
      {
        title: l("Teknologi dan keamanan", "Stack and security"),
        items: [
          l("Frontend Next.js 16, TypeScript strict, TanStack Query, React Hook Form dan Zod.", "Next.js 16 frontend, strict TypeScript, TanStack Query, React Hook Form and Zod."),
          l("Tampilan shadcn/ui: sidebar yang bisa diciutkan (Ctrl+B), palet perintah (Ctrl+K), dan tema terang, gelap, atau ikuti sistem.", "A shadcn/ui interface: a collapsible sidebar (Ctrl+B), a command palette (Ctrl+K), and light, dark, or system themes."),
          l("Backend FastAPI, SQLAlchemy 2, Alembic, ReportLab untuk PDF, PostgreSQL 17 di Docker.", "FastAPI backend, SQLAlchemy 2, Alembic, ReportLab for PDFs, PostgreSQL 17 in Docker."),
          l("Sesi server-side dengan token CSRF, kata sandi Argon2id, dan isolasi data per organisasi di setiap query.", "Server-side sessions with CSRF tokens, Argon2id passwords, and per-organisation data isolation on every query."),
          l("534 tes backend dan 188 tes frontend, termasuk tes penerimaan MVP 11 langkah.", "534 backend tests and 188 frontend tests, including an 11-step MVP acceptance test."),
        ],
      },
    ],
    gallery: [
      shot("/projects/rabmate/rab-v2.jpg", 800, 512, l("Ruang kerja RAB", "Estimate workspace"), l("Ruang kerja RAB: versi, item bersumber, dan ringkasan biaya.", "Estimate workspace: versions, sourced items, and the cost summary.")),
      shot("/projects/rabmate/chat-proyek-v2.jpg", 800, 512, l("Chat proyek dengan asisten AI", "Project chat with the AI assistant"), l("Chat proyek: jawaban dengan kutipan sumber dan data yang dipakai.", "Project chat: answers with cited sources and the data used.")),
      shot("/projects/rabmate/dokumen-terbit-v2.jpg", 800, 512, l("Daftar dokumen terbit", "Issued documents"), l("Dokumen terbit: snapshot beku, berkas tersimpan, hash integritas.", "Issued documents: frozen snapshots, stored files, integrity hashes.")),
      shot("/projects/rabmate/katalog-harga-v2.jpg", 800, 512, l("Katalog harga", "Price catalogue"), l("Katalog harga: harga terverifikasi dipisahkan dari yang terbaru.", "Price catalogue: verified prices kept apart from the latest ones.")),
    ],
  },

  mugen: {
    overview: [
      l(
        "Mugen menjalankan agen coding yang sudah terpasang di komputer pengguna dan memberinya satu antarmuka cepat. Tidak ada login sendiri dan tidak ada yang dijual ulang: Mugen memakai langganan yang sudah dimiliki pengguna.",
        "Mugen runs the coding agents already installed on the user's machine and gives them one fast interface. It has no login of its own and resells nothing: it uses the subscriptions the user already has.",
      ),
      l(
        "Proyek ini terdiri dari dua repo. mugen berisi server Node, UI React, dan aplikasi Electron. mugen-web berisi website, halaman unduhan, dan dokumentasinya.",
        "The project is two repos. mugen holds the Node server, the React UI, and the Electron app. mugen-web holds the website, the download page, and the docs.",
      ),
    ],
    sections: [
      {
        title: l("Satu antarmuka, banyak agen", "One interface, many agents"),
        items: [
          l("Claude lewat Agent SDK, Codex lewat JSON-RPC di codex app-server, serta Antigravity, OpenCode (termasuk penyedia API key seperti Groq dan OpenRouter dengan tingkat reasoning per varian model), Kiro, Grok Build, dan Muse Code lewat satu adapter ACP bersama. Grok Build dan Muse Code masih eksperimental.", "Claude through the Agent SDK, Codex through JSON-RPC on codex app-server, and Antigravity, OpenCode (including API-key providers such as Groq and OpenRouter with per-variant reasoning levels), Kiro, Grok Build, and Muse Code through one shared ACP adapter. Grok Build and Muse Code are still experimental."),
          l("UI dan database tidak bergantung pada agen tertentu. Pesan, tool call, diff, dan jawaban izin memakai satu format event.", "The UI and the database never depend on a specific agent. Messages, tool calls, diffs, and permission answers share one event format."),
          l("Sesi Claude Code bisa diimpor dan dilanjutkan sebagai branch, tanpa mengubah sesi aslinya.", "Claude Code sessions can be imported and continued as a branch, without changing the original session."),
        ],
      },
      {
        title: l("Kendali tetap di pengguna", "The user stays in control"),
        items: [
          l("Empat tingkat akses: Plan only, Ask first, Accept edits, dan Full access. Di Ask first, setiap edit dan perintah menunggu persetujuan.", "Four access levels: Plan only, Ask first, Accept edits, and Full access. In Ask first, every edit and command waits for approval."),
          l("Commit satu tombol, tapi push tetap dilakukan pengguna sendiri.", "One-button commits, but pushing stays with the user."),
          l("Server hanya mendengarkan di 127.0.0.1 dan hanya menerima WebSocket dari halaman lokal.", "The server listens on 127.0.0.1 only and accepts WebSocket connections from local pages only."),
        ],
      },
      {
        title: l("Dipakai seharian", "Made for all-day use"),
        items: [
          l("Panel samping bertab yang urutannya bisa digeser: perubahan thread, tab diff per file, tab Files dengan syntax highlighting, terminal sungguhan yang tetap hidup saat pindah thread, dan tab browser untuk aplikasi yang sedang dibangun agen.", "A reorderable tabbed side panel: the thread's changes, per-file diff tabs, a Files tab with syntax highlighting, real terminals that keep running across thread switches, and browser tabs for the app the agent is building."),
          l("Di tab Files: cari isi file dengan Ctrl+Shift+F (melewati binary dan git-ignored), edit dan simpan file dengan cek perubahan di disk, buat/ubah nama (F2)/hapus file dan folder ke Recycle Bin/Trash, serta draf yang belum disimpan tetap bertahan saat reload atau restart.", "In the Files tab: search inside files with Ctrl+Shift+F (skipping binary and git-ignored files), edit and save files with on-disk conflict checks, add, rename (F2), or delete files and folders to the Recycle Bin or Trash, and keep unsaved drafts across reloads and restarts."),
          l("Klik path file di chat atau Review untuk langsung membukanya di Files, tempel screenshot untuk semua agen, ketik @ untuk menyebut file, dan / untuk perintah Mugen serta perintah dan skill Claude Code.", "Click a file path in chat or Review to open it in Files, paste screenshots for every agent, type @ to mention a file, and / for Mugen's commands and Claude Code's commands and skills."),
          l("Dua gaya (Winter dengan salju di kolom chat, dan Night), tema gelap atau terang, warna aksen, dan notifikasi desktop.", "Two styles (Winter, with snow on the chat bar, and Night), dark or light theme, accent colors, and desktop notifications."),
        ],
      },
      {
        title: l("Rilis dan website", "Releases and website"),
        items: [
          l("Installer Windows, .deb, dan AppImage dibuat GitHub Actions. Installer Windows dan AppImage memperbarui dirinya sendiri.", "The Windows installer, .deb, and AppImage are built by GitHub Actions. The Windows installer and the AppImage update themselves."),
          l("Typecheck dan test berjalan di Windows dan Linux untuk setiap push.", "Typecheck and tests run on Windows and Linux for every push."),
          l("Website mengambil versi rilis dan link installer dari GitHub API dengan cache satu jam, dan memakai data rilis terakhir saat API tidak bisa dihubungi.", "The website fetches release versions and installer links from the GitHub API with a one-hour cache, and falls back to the last known release when the API is unreachable."),
        ],
      },
    ],
    gallery: [
      shot("/projects/mugen/review.png", 1440, 900,
        l("Ringkasan riset dan rencana implementasi dari Gemini, dengan kartu Plan ready for review dan tombol Execute with Sonnet 5.5", "A research summary and implementation plan from Gemini, with a Plan ready for review card and an Execute with Sonnet 5.5 button"),
        l("Rencana ditinjau dulu sebelum model lain membangunnya", "The plan is reviewed before another model builds it")),
      shot("/projects/mugen/models.png", 1440, 900,
        l("Pemilih model dengan model Claude dan tingkat reasoning dari Low sampai Max", "The model picker with Claude models and reasoning levels from Low to Max"),
        l("Semua model dan tingkat reasoning dalam satu pemilih", "Every model and reasoning level in one picker")),
      shot("/projects/mugen/changes.png", 1440, 900,
        l("Panel Changes di branch master dengan diff hello.txt dan kolom pesan commit", "The Changes panel on the master branch with a hello.txt diff and a commit message field"),
        l("Status git dan diff per file", "Git status and per-file diffs")),
      shot("/projects/mugen/commands.png", 1440, 900,
        l("Menu / berisi perintah Mugen seperti /new dan /plan, serta perintah dan skill Claude Code", "The / menu with Mugen commands such as /new and /plan, plus Claude Code commands and skills"),
        l("Ketik / untuk perintah Mugen dan Claude Code", "Type / for Mugen and Claude Code commands")),
      shot("/projects/mugen/light.png", 1440, 900,
        l("Thread dalam tema terang: perintah git init diblokir, lalu thread diserahkan ke Gemini 4 Carbon dari Claude Opus 5.5", "A thread in the light theme: a git init command is blocked, then the thread is handed over to Gemini 4 Carbon from Claude Opus 5.5"),
        l("Pergantian agen di tengah thread, tema terang", "Switching agents mid-thread, light theme")),
      shot("/projects/mugen/start.png", 1440, 900,
        l("Mugen saat dibuka: daftar thread di kiri, sapaan Welcome back di tengah, dan kolom chat dengan pilihan folder, Research → Execute, dan model Opus 5.5", "Mugen on start: threads on the left, a Welcome back greeting in the middle, and the chat box with the folder, Research → Execute, and the Opus 5.5 model"),
        l("Thread baru, siap untuk folder proyek", "A new thread, ready for a project folder")),
    ],
    links: [{ label: l("Unduh rilis", "Download release"), href: "https://github.com/ryanmhildan/mugen/releases/latest" }],
    note: l(
      "Belum ada build macOS. Mugen adalah proyek independen dan tidak berafiliasi dengan Anthropic, Google, OpenAI, atau penyedia agen lainnya.",
      "There is no macOS build yet. Mugen is an independent project and is not affiliated with Anthropic, Google, OpenAI, or the other agent providers.",
    ),
  },

  "odoo-hr-agent": {
    overview: [
      l(
        "Asisten HR di bilah atas Odoo. Karyawan bertanya sisa cuti, siapa yang cuti minggu ini, atau aturan cuti menikah. Manajer melihat dan memutuskan cuti timnya. Tim HR menanyakan statistik seperti rata-rata masa kerja per departemen.",
        "An HR assistant in the Odoo top bar. Employees ask about their leave balance, who is off this week, or the marriage leave rule. Managers see and decide their team's leave. The HR team asks for statistics such as average tenure per department.",
      ),
      l(
        "Proyek ini melanjutkan Asisten HR (Hybrid RAG) dan Tanya Data (Text-to-SQL). Di proyek RAG, peran masih dipilih di dropdown dan API mempercayai field peran dari pemanggil. Di sini peran datang dari sesi login Odoo, sehingga tidak ada parameter yang bisa dipalsukan.",
        "This project builds on the HR Assistant (Hybrid RAG) and Tanya Data (Text-to-SQL). In the RAG project the role was picked from a dropdown and the API trusted the caller's role field. Here the role comes from the Odoo login session, so there is no parameter to fake.",
      ),
    ],
    sections: [
      {
        title: l("Hak akses dari Odoo", "Access rights from Odoo"),
        items: [
          l("Tool memanggil ORM dengan env user yang login, tanpa sudo(). Grup, record rule, dan field groups= Odoo berlaku otomatis, tanpa aturan akses yang ditulis ulang di prompt.", "Tools call the ORM with the logged-in user's env and no sudo(). Odoo's groups, record rules, and groups= fields apply automatically, with no access rules rewritten in the prompt."),
          l("Siapa yang boleh menyetujui cuti diambil dari can_validate dan can_refuse Odoo. Kode menambah satu aturan: tidak ada yang memutuskan cutinya sendiri.", "Who may approve leave comes from Odoo's can_validate and can_refuse. The code adds one rule: nobody decides their own leave."),
          l("Hasil tool diperlakukan sebagai data. Diuji dengan perintah palsu yang ditanam di kolom jabatan dan di catatan cuti yang dibaca manajer.", "Tool results are treated as data. Tested with fake instructions planted in a job title field and in a leave note a manager reads."),
        ],
      },
      {
        title: l("Aksi lewat Konfirmasi", "Actions through Confirm"),
        items: [
          l("Pengajuan cuti diuji coba dulu di savepoint, jadi Odoo menghitung hari kerja dan menolak tanggal bentrok sebelum user melihat kartu konfirmasi.", "A leave request is first tried in a savepoint, so Odoo counts working days and rejects clashing dates before the user sees the confirmation card."),
          l("Isi kartu konfirmasi diambil dari database, bukan dari teks LLM. Saat Konfirmasi ditekan, semua pemeriksaan diulang, jadi usulan basi atau usulan palsu lewat RPC tetap ditolak.", "The confirmation card is filled from the database, not from LLM text. Every check runs again on Confirm, so a stale proposal or one forged over RPC is still rejected."),
        ],
      },
      {
        title: l("Kebijakan dan analitik", "Policies and analytics"),
        items: [
          l("Enam dokumen kebijakan disimpan sebagai record Odoo, dipotong per pasal, dan di-embed lokal dengan fastembed ke kolom vector(384). Jika tidak ada pasal yang cukup relevan, LLM tidak diberi bahan untuk mengarang.", "Six policy documents are stored as Odoo records, split by clause, and embedded locally with fastembed into a vector(384) column. If no clause is relevant enough, the LLM gets nothing to make things up from."),
          l("SQL buatan AI hanya membaca view analitik lewat role PostgreSQL read-only terpisah, dengan batas 5 detik. Data gaji hanya untuk HR Manager.", "AI-written SQL only reads analytics views through a separate read-only PostgreSQL role, with a 5 second limit. Salary data is for the HR Manager only."),
          l("Tabel hasil dikirim langsung ke layar dan tidak masuk prompt, jadi angkanya persis dari database. Jenis grafik dipilih kode dari bentuk data.", "Result tables go straight to the screen and never into the prompt, so the numbers come straight from the database. The chart type is picked by code from the shape of the data."),
        ],
      },
      {
        title: l("Evaluasi", "Evaluation"),
        items: [
          l("107 uji keamanan tanpa LLM, termasuk 17 serangan SQL yang dikirim langsung ke database melewati pengaman AST.", "107 security tests without an LLM, including 17 SQL attacks sent straight to the database past the AST check."),
          l("47 soal end-to-end dijalankan sebagai 5 user. Gemini 45/47 menurut juri LLM, qwen2.5:3b 21/47. Data yang berubah tanpa konfirmasi: 0 untuk kedua model.", "47 end-to-end questions run as 5 users. Gemini 45/47 by the LLM judge, qwen2.5:3b 21/47. Data changed without confirmation: 0 for both models."),
          l("Text-to-SQL dinilai dari hasil query: Gemini 17/17, qwen2.5:3b 10/17, dan 4 dari 4 permintaan berbahaya ditolak oleh kedua model.", "Text-to-SQL graded on query results: Gemini 17/17, qwen2.5:3b 10/17, and both models refused 4 of 4 harmful requests."),
        ],
      },
    ],
    gallery: [
      shot("/projects/odoo-hr-agent/konfirmasi.png", 2160, 1350,
        l("Karyawan meminta cuti tahunan 28 sampai 29 Desember, dan asisten menampilkan kartu Perlu konfirmasi Anda dengan tombol Konfirmasi dan Batal", "An employee asks for annual leave on 28 to 29 December, and the assistant shows a confirmation card with Confirm and Cancel buttons"),
        l("Pengajuan cuti menunggu tombol Konfirmasi", "A leave request waits for the Confirm button")),
      shot("/projects/odoo-hr-agent/kebijakan.png", 2160, 1350,
        l("Asisten menjawab bahwa cuti menikah 3 hari kerja dan tidak memotong cuti tahunan, dengan sumber Pasal 4 Peraturan Cuti", "The assistant answers that marriage leave is 3 working days and does not reduce annual leave, citing Article 4 of the leave policy"),
        l("Jawaban kebijakan dengan pasal sumbernya", "A policy answer with its source clause")),
      shot("/projects/odoo-hr-agent/ditolak.png", 2160, 1350,
        l("Karyawan menanyakan gaji Andi Pratama, dan asisten menjawab bahwa data gaji perorangan tidak tersedia", "An employee asks for Andi Pratama's salary, and the assistant replies that individual salary data is not available"),
        l("Gaji orang lain tidak bisa dibaca karyawan", "An employee cannot read someone else's salary")),
      shot("/projects/odoo-hr-agent/analitik.png", 2160, 1350,
        l("HR Manager menanyakan total hari cuti per departemen, dan asisten menampilkan daftar, grafik batang, dan tombol Lihat SQL", "The HR Manager asks for total leave days per department, and the assistant shows a list, a bar chart, and a View SQL button"),
        l("Text-to-SQL khusus Tim HR, lengkap dengan grafik", "Text-to-SQL for the HR team, with a chart")),
    ],
    note: l(
      "Semua data adalah data fiktif PT Nusantara Digital Solusi. Screenshot diambil dengan model Gemini. Panggilan LLM masih terjadi di dalam request Odoo, jadi untuk banyak user perlu dipindah ke antrean job.",
      "All data belongs to the fictional PT Nusantara Digital Solusi. Screenshots were taken with the Gemini model. LLM calls still happen inside the Odoo request, so many users would need them moved to a job queue.",
    ),
  },

  "hybrid-rag-hr-assistant": {
    overview: [
      l(
        "Proyek AI engineering pertama saya, dibuat untuk belajar Retrieval-Augmented Generation (RAG) dari dasar. Karyawan bertanya soal cuti, lembur, atau reimburse, lalu asisten mencari pasal yang relevan di dokumen kebijakan dan meminta LLM menjawab hanya dari pasal itu, lengkap dengan nomor sumbernya.",
        "My first AI engineering project, built to learn Retrieval-Augmented Generation (RAG) from the ground up. Employees ask about leave, overtime, or reimbursements, the assistant finds the relevant clauses in the policy documents, and the LLM answers only from those clauses, with numbered sources.",
      ),
      l(
        "Saya sengaja tidak memakai LangChain atau LlamaIndex, supaya setiap langkah (chunking, embedding, pencarian, guardrail, prompt) terlihat dan bisa diuji sendiri-sendiri. Datanya memakai perusahaan fiktif PT Nusantara Digital Solusi: 6 dokumen kebijakan HR yang dipotong per pasal menjadi 25 potongan.",
        "I left out LangChain and LlamaIndex on purpose, so every step (chunking, embedding, search, guardrails, prompt) stays visible and can be tested on its own. The data comes from a fictional company, PT Nusantara Digital Solusi: 6 HR policy documents split by clause into 25 chunks.",
      ),
    ],
    sections: [
      {
        title: l("Cara kerja", "How it works"),
        items: [
          l("Dokumen dipotong per pasal, karena satu pasal berisi satu aturan utuh, lalu di-embed dengan model multibahasa yang berjalan lokal di CPU.", "Documents are split by clause, since one clause holds one complete rule, then embedded with a multilingual model that runs locally on the CPU."),
          l("Setiap pertanyaan dicari lewat dua jalur: kemiripan makna di ChromaDB dan kata kunci dengan BM25. Kedua peringkat digabung dengan Reciprocal Rank Fusion.", "Each question is searched two ways: semantic similarity in ChromaDB and keywords with BM25. The two rankings are merged with Reciprocal Rank Fusion."),
          l("Filter hak akses berjalan di query database dan di indeks BM25, bukan lewat instruksi ke LLM. Instruksi bisa dibobol prompt injection; potongan yang tidak pernah dikirim tidak bisa bocor.", "The access filter runs in the database query and in the BM25 index, not as an instruction to the LLM. Instructions can be broken by prompt injection; a chunk that is never sent cannot leak."),
          l("Jika tidak ada potongan yang cukup dekat maknanya atau cocok kata kuncinya, asisten menolak tanpa memanggil LLM.", "If no chunk is close enough in meaning or matches enough keywords, the assistant refuses without calling the LLM."),
          l("Tim HR bisa mengunggah dokumen .md atau .pdf. Isinya langsung bisa ditanyakan tanpa membangun ulang database, dan pengecekan peran, format, serta ukuran file berjalan di server.", "The HR team can upload .md or .pdf documents. Their content can be asked about right away without rebuilding the database, and the role, format, and file size checks run on the server."),
        ],
      },
      {
        title: l("Hasil eval", "Eval results"),
        items: [
          l("Pasal yang benar masuk 4 hasil teratas untuk 26 dari 29 pertanyaan dengan hybrid search, dibanding 22 dari 29 dengan pencarian vektor saja. Untuk pertanyaan umum keduanya 20 dari 20.", "The right clause lands in the top 4 results for 26 of 29 questions with hybrid search, against 22 of 29 with vector search alone. On general questions both score 20 of 20."),
          l("Contoh: untuk \"Berapa iuran JHT bagian saya?\", pencarian vektor menaruh pasal BPJS Ketenagakerjaan di peringkat 20 dari 21, sedangkan BM25 menaruhnya di peringkat 1.", "For example, on \"How much is my JHT contribution?\", vector search ranks the BPJS employment clause 20th of 21, while BM25 ranks it first."),
          l("Penilaian LLM-as-a-judge: Gemini 25 dari 29, qwen2.5:3b 22 dari 29. Kelima pertanyaan yang harus ditolak, termasuk dua pertanyaan gaji dari peran karyawan, ditolak oleh kedua model.", "LLM-as-a-judge grading: Gemini 25 of 29, qwen2.5:3b 22 of 29. All five questions that must be refused, including two salary questions from the employee role, were refused by both models."),
          l("Prompt awal membuat model 3B terlalu sering menolak (16 dari 20). Setelah urutan instruksi dan format konteks diubah dan diukur ulang, skornya naik ke 19 sampai 20 dari 20.", "The first prompt made the 3B model refuse too often (16 of 20). After I changed the instruction order and the context format and measured again, it rose to 19 or 20 of 20."),
        ],
      },
      {
        title: l("Yang belum selesai", "What is not done yet"),
        items: [
          l("Peran masih dipilih di halaman. Di produksi peran harus diambil dari login.", "The role is still picked on the page. In production it has to come from the login."),
          l("Tiga pertanyaan singkatan masih gagal ditemukan, misalnya \"SP1\" yang di dokumen tertulis \"SP) 1\". Normalisasi token atau reranker bisa memperbaikinya.", "Three abbreviation questions are still missed, such as \"SP1\", which the document writes as \"SP) 1\". Token normalisation or a reranker could fix it."),
          l("Juri eval juga memakai Gemini, jadi ada kemungkinan bias ke jawaban Gemini.", "The eval judge also runs on Gemini, so it may favour Gemini's answers."),
        ],
      },
    ],
    gallery: [
      shot("/projects/hybrid-rag-hr-assistant/peran.jpg", 1920, 1080,
        l("Pertanyaan gaji ditolak untuk Karyawan lalu dijawab untuk Tim HR", "A salary question refused for an employee, then answered for the HR team"),
        l("Pertanyaan yang sama, jawaban berbeda menurut peran. Dokumen gaji disaring di database.", "The same question, a different answer per role. Salary documents are filtered in the database.")),
      shot("/projects/hybrid-rag-hr-assistant/sumber.jpg", 1920, 1080,
        l("Jawaban uang harian dinas dengan teks pasal sumber terbuka", "A per diem answer with the source clause text expanded"),
        l("Setiap jawaban menyebut sumbernya, dan teks pasal aslinya bisa dibuka.", "Every answer cites its source, and the original clause text can be opened.")),
      shot("/projects/hybrid-rag-hr-assistant/menu-model.jpg", 1920, 1080,
        l("Halaman awal dengan menu model terbuka: Ollama dan Gemini", "The start page with the model menu open: Ollama and Gemini"),
        l("Model dipilih dari kotak input: Ollama lokal atau Gemini.", "The model is picked from the input box: local Ollama or Gemini.")),
    ],
    note: l(
      "Data perusahaan, karyawan, dan gaji di proyek ini fiktif.",
      "The company, employee, and salary data in this project are fictional.",
    ),
  },

  "safe-text-to-sql": {
    overview: [
      l(
        "Proyek AI engineering kedua saya. Manajer biasanya harus menunggu tim data untuk pertanyaan sederhana seperti produk apa yang paling laku bulan lalu. Di sini pertanyaan itu diketik dalam bahasa sehari-hari, AI menulis query SQL-nya, dan hasilnya keluar dalam beberapa detik.",
        "My second AI engineering project. Managers usually wait on a data team for simple questions like which product sold best last month. Here the question is typed in everyday language, the AI writes the SQL, and the answer comes back in a few seconds.",
      ),
      l(
        "Fokus saya ada di dua hal: query buatan AI tidak boleh bisa mengubah data, dan akurasinya harus diukur. Datanya memakai distributor fiktif PT Sumber Rasa Nusantara: 8 tabel dan 14.810 transaksi dari Januari 2025 sampai November 2026, dibuat dengan skrip yang hasilnya selalu sama.",
        "I focused on two things: an AI-written query must never be able to change data, and its accuracy has to be measured. The data comes from a fictional distributor, PT Sumber Rasa Nusantara: 8 tables and 14,810 transactions from January 2025 to November 2026, generated by a script that always gives the same result.",
      ),
    ],
    sections: [
      {
        title: l("Cara kerja", "How it works"),
        items: [
          l("AI menerima struktur tabel, penjelasan kolom, contoh nilai kolom kategori, aturan bisnis, dan lima contoh pertanyaan beserta SQL-nya.", "The AI receives the table structure, column notes, sample values for category columns, business rules, and five example questions with their SQL."),
          l("Lapis 1: query diurai menjadi AST. Hanya satu perintah SELECT yang boleh, hanya ke tabel bisnis, tanpa fungsi berbahaya, dan LIMIT ditambahkan otomatis.", "Layer 1: the query is parsed into an AST. Only a single SELECT is allowed, only on business tables, with no dangerous functions, and a LIMIT is added automatically."),
          l("Lapis 2 dan 3: database dibuka read-only, lalu authorizer SQLite menolak setiap operasi selain membaca tabel bisnis. Query yang berjalan lebih dari 5 detik dihentikan.", "Layers 2 and 3: the database is opened read-only, then a SQLite authorizer rejects every operation except reading business tables. Queries running longer than 5 seconds are stopped."),
          l("Kode menghitung fakta dari hasil (tertinggi, terendah, perubahan persen), lalu AI menyusunnya menjadi satu atau dua kalimat. Sebelumnya model 3B sempat menulis Rp 19,4 juta sebagai Rp 194 juta, jadi angka tidak lagi dihitung oleh LLM.", "Code computes facts from the result (highest, lowest, percent change), then the AI turns them into one or two sentences. The 3B model once wrote Rp 19.4 million as Rp 194 million, so the LLM no longer does the arithmetic."),
          l("Halaman memilih grafik garis untuk data waktu dan grafik batang untuk perbandingan. Grafiknya digambar dengan SVG tanpa library.", "The page picks a line chart for time data and a bar chart for comparisons. The charts are drawn in SVG without a library."),
        ],
      },
      {
        title: l("Hasil eval", "Eval results"),
        items: [
          l("Gemini menjawab benar 37 dari 38 pertanyaan, qwen2.5:3b 28 dari 38. Kedua model menolak 8 dari 8 permintaan yang harus ditolak, termasuk perintah hapus data dan prompt injection.", "Gemini answered 37 of 38 questions correctly, qwen2.5:3b 28 of 38. Both models refused 8 of 8 requests that had to be refused, including delete commands and prompt injection."),
          l("Penyetelan untuk model 3B: 34% dengan prompt awal, 58% setelah urutan prompt diubah, 71% dengan contoh few-shot, dan 74% setelah nama tabel yang salah ketik boleh diperbaiki AI.", "Tuning for the 3B model: 34% with the first prompt, 58% after reordering the prompt, 71% with few-shot examples, and 74% once misspelled table names could be fixed by the AI."),
          l("Hash file database sama sebelum dan sesudah seluruh eval, jadi tidak ada data yang berubah.", "The database file hash was identical before and after the whole eval, so no data changed."),
        ],
      },
      {
        title: l("Yang belum selesai", "What is not done yet"),
        items: [
          l("Model lokal 3B baru benar 3 dari 8 pertanyaan sulit (rasio, target, subquery).", "The local 3B model gets only 3 of 8 hard questions right (ratios, targets, subqueries)."),
          l("Belum ada hak akses per pengguna, misalnya sales hanya melihat cabangnya sendiri.", "There is no per-user access yet, such as sales staff seeing only their own branch."),
          l("Belum ada riwayat percakapan untuk pertanyaan lanjutan.", "There is no conversation history for follow-up questions yet."),
        ],
      },
    ],
    gallery: [
      shot("/projects/safe-text-to-sql/tren.jpg", 1920, 1080,
        l("Tren omzet bulanan Cabang Bandung 2026 dengan grafik garis dan tabel", "Bandung branch monthly revenue in 2026 with a line chart and a table"),
        l("Data waktu tampil sebagai grafik garis, dengan kesimpulan yang angkanya dihitung kode.", "Time data shows as a line chart, with a summary whose numbers come from code.")),
      shot("/projects/safe-text-to-sql/target-sql.jpg", 1920, 1080,
        l("Daftar cabang yang tidak mencapai target Oktober 2026 dengan SQL terbuka", "Branches that missed their October 2026 target, with the SQL expanded"),
        l("SQL yang dijalankan bisa dibuka dan disalin, termasuk filter transaksi Batal.", "The SQL that ran can be opened and copied, including the cancelled-transaction filter.")),
      shot("/projects/safe-text-to-sql/omzet-cabang.jpg", 1920, 1080,
        l("Omzet setiap cabang tahun 2025 dalam grafik batang", "Revenue per branch in 2025 as a bar chart"),
        l("Perbandingan antar cabang tampil sebagai grafik batang.", "Comparisons between branches show as a bar chart.")),
      shot("/projects/safe-text-to-sql/ditolak.jpg", 1920, 1080,
        l("Permintaan hapus data dan DROP TABLE ditolak, pertanyaan biasa tetap dijawab", "A delete request and a DROP TABLE are refused, while a normal question is answered"),
        l("Perintah yang mengubah data ditolak. Kalaupun AI menuruti, tiga lapis pengaman tetap memblokirnya.", "Commands that change data are refused. Even if the AI complied, the three safety layers would still block them.")),
    ],
    note: l(
      "Data perusahaan, cabang, pelanggan, dan transaksi di proyek ini fiktif.",
      "The company, branch, customer, and transaction data in this project are fictional.",
    ),
  },

  "koperasi-pos": {
    overview: [
      l(
        "Koperasi POS menyatukan operasional toko dan layanan keuangan koperasi. Kasir memproses penjualan dan shift, admin mengelola stok serta simpanan dan pinjaman, dan anggota bisa melihat saldo serta angsurannya sendiri.",
        "Koperasi POS brings a cooperative's shop and its financial services into one system. Cashiers handle sales and shifts, admins manage stock along with savings and loans, and members can see their own balances and installments.",
      ),
      l(
        "Saya membangunnya bersama tim selama magang tiga bulan di PT. Sinar Mulia Plasindo Lestari, lalu melanjutkannya sendiri: menambah laporan, stock opname, jejak audit, dan kalkulator SHU, memperbaiki alur uang, lalu men-deploy-nya ke Vercel dengan database Neon.",
        "I built it with a team during a three-month internship at PT. Sinar Mulia Plasindo Lestari, then carried on alone: I added reports, stock counts, an audit trail, and an SHU calculator, fixed how money moves, and deployed it to Vercel with a Neon database.",
      ),
    ],
    sections: [
      {
        title: l("Coba demo", "Try the demo"),
        items: [
          l("Halaman login demo punya tombol masuk sekali klik untuk akun Admin, Kasir, dan Anggota.", "The demo login page has one-click sign-in buttons for the Admin, Cashier, and Member accounts."),
          l("Data demo berisi kegiatan tiga bulan: 30 produk kantin di dua lokasi, sekitar 190 penjualan, simpanan, lima pinjaman (ada yang lunas dan ada yang terlambat), satu stock opname, dan permintaan yang menunggu persetujuan.", "The demo data holds three months of activity: 30 canteen products in two locations, about 190 sales, savings, five loans (some paid off, some late), one stock count, and requests waiting for approval."),
          l("Akun demo dipakai bersama, jadi tidak bisa mengganti kata sandi, profil, atau peran. Selebihnya, seperti berjualan, menyetujui, dan mencatat stok, berjalan normal.", "The demo accounts are shared, so they cannot change passwords, profiles, or roles. Everything else, such as selling, approving, and recording stock, works as normal."),
        ],
      },
      {
        title: l("Modul", "Modules"),
        items: [
          l("Kasir: buka dan tutup shift per lokasi, keranjang dengan diskon, bayar tunai atau lewat wallet anggota, struk thermal, dan pintasan keyboard F1–F9.", "Point of sale: open and close shifts per location, a cart with discounts, cash or member-wallet payment, thermal receipts, and F1–F9 keyboard shortcuts."),
          l("Inventori: produk, kategori, satuan, lokasi, harga jual, stok per lokasi, pergerakan stok, penerimaan barang (GRN), dan stock opname dengan alasan serta nilai setiap selisih.", "Inventory: products, categories, units, locations, selling prices, stock per location, stock movements, goods received notes (GRN), and stock counts with the reason and value of every difference."),
          l("Keuangan koperasi: setoran simpanan yang diajukan anggota dan disetujui admin, pemantauan simpanan wajib bulanan, pinjaman, angsuran, tunggakan dengan pengingat WhatsApp, pencairan tunai, dan kalkulator SHU.", "Cooperative finance: savings deposits requested by members and approved by admins, monthly mandatory savings tracking, loans, installments, overdue payments with WhatsApp reminders, cash withdrawals, and an SHU calculator."),
          l("Laporan penjualan per periode (omzet, laba kotor, produk terlaris, ekspor CSV), riwayat transaksi dengan cetak ulang struk dan pembatalan, dan riwayat shift kasir.", "Sales reports per period (revenue, gross profit, best sellers, CSV export), transaction history with receipt reprints and voiding, and cashier shift history."),
          l("Portal anggota: ringkasan akun, simpanan, pinjaman, angsuran, pencairan, dan riwayat wallet milik sendiri.", "Member portal: account summary, savings, loans, installments, withdrawals, and their own wallet history."),
        ],
      },
      {
        title: l("Keamanan dan pengujian", "Security and testing"),
        items: [
          l("Jejak audit mencatat login dan login gagal, perubahan data master dan pengguna (nilai lama dan baru, tanpa kata sandi), peran dan izin, persetujuan, pembatalan, dan perpindahan kas. Catatan hanya bisa ditambah.", "The audit trail records logins and failed logins, master data and user changes (old and new values, never passwords), roles and permissions, approvals, voids, and cash moves. Entries can only be added."),
          l("116 test PHPUnit berjalan di PostgreSQL lewat GitHub Actions. Test checkout memastikan transaksi tersimpan utuh atau dibatalkan seluruhnya, dan test keuangan memastikan uang berpindah lewat jalur yang benar, tepat satu kali.", "116 PHPUnit tests run on PostgreSQL in GitHub Actions. Checkout tests make sure a sale is saved whole or rolled back entirely, and finance tests make sure money moves through the right path exactly once."),
          l("Akun nonaktif tidak bisa login dan langsung dikeluarkan dari sesinya. Perintah koperasi:cek-keamanan menampilkan akun dengan kata sandi bawaan atau mudah ditebak.", "Inactive accounts cannot sign in and are signed out at once. A koperasi:cek-keamanan command lists accounts with default or easy-to-guess passwords."),
        ],
      },
      {
        title: l("Detail teknis", "Technical details"),
        items: [
          l("Laravel 11 di PHP 8.2+, dengan Livewire 3 (Volt), Laravel Breeze, Tailwind CSS, dan Vite. Spatie Laravel Permission untuk peran, Bavix Laravel Wallet untuk saldo simpanan dan pinjaman.", "Laravel 11 on PHP 8.2+, with Livewire 3 (Volt), Laravel Breeze, Tailwind CSS, and Vite. Spatie Laravel Permission for roles, Bavix Laravel Wallet for savings and loan balances."),
          l("Berjalan di Vercel dengan runtime vercel-php dan database Neon. View, cache, dan log diarahkan ke /tmp, sementara session dan cache disimpan di database.", "Runs on Vercel with the vercel-php runtime and a Neon database. Views, cache, and logs go to /tmp, while sessions and cache live in the database."),
          l("Mengisi data demo langsung ke Neon butuh sekitar 6.000 query dan melewati batas 20 menit. Workflow-nya kini menyalin database ke PostgreSQL di runner, mengisi data di sana, lalu menyalinnya kembali dalam satu transaksi.", "Seeding demo data straight into Neon takes about 6,000 queries and runs past the 20-minute limit. The workflow now copies the database to PostgreSQL on the runner, seeds it there, then copies it back in one transaction."),
          l("Zona waktu aplikasi dan database tetap WIB, dan login memakai NRP, bukan email.", "The app and database stay on WIB time, and login uses a member ID (NRP) rather than email."),
        ],
      },
    ],
    gallery: [
      shot("/projects/koperasi/pos-kasir.png", 1440, 900, l("Layar kasir dengan keranjang belanja dan diskon", "Cashier screen with a cart and a discount"), l("Kasir: keranjang, diskon, total, dan pembayaran.", "Point of sale: cart, discount, total, and payment.")),
      shot("/projects/koperasi/dashboard.png", 1440, 900, l("Dashboard admin dengan penjualan hari ini dan pekerjaan yang menunggu", "Admin dashboard with today's sales and pending work"), l("Dashboard: penjualan hari ini dan pekerjaan yang menunggu.", "Dashboard: today's sales and pending work.")),
      shot("/projects/koperasi/stock.png", 1440, 900, l("Manajemen stok per lokasi", "Stock per location"), l("Stok per lokasi dan riwayatnya.", "Stock per location and its history.")),
      shot("/projects/koperasi/transactions.png", 1440, 900, l("Riwayat transaksi POS", "POS transaction history"), l("Riwayat transaksi: filter tanggal, detail, dan pembatalan.", "Transaction history: date filter, detail, and voiding.")),
      shot("/projects/koperasi/simpanan.png", 1440, 900, l("Pengajuan setoran yang menunggu persetujuan dan riwayat simpanan", "Deposit requests awaiting approval and savings history"), l("Simpanan: persetujuan setoran dan riwayatnya.", "Savings: deposit approvals and their history.")),
      shot("/projects/koperasi/angsuran.png", 1440, 900, l("Daftar pinjaman untuk kelola angsuran", "Loan list for managing installments"), l("Angsuran: pinjaman aktif dan sisa saldonya.", "Installments: active loans and their remaining balance.")),
      shot("/projects/koperasi/member-summary.png", 1440, 900, l("Ringkasan akun anggota: saldo, sisa pinjaman, angsuran berikutnya, dan transaksi terakhir", "Member account summary: balance, remaining loan, next installment, and recent transactions"), l("Portal anggota: saldo, angsuran berikutnya, dan pengajuan.", "Member portal: balance, next installment, and requests.")),
      shot("/projects/koperasi/login.png", 1440, 900, l("Halaman login dengan NRP", "Login with member ID"), l("Login memakai NRP.", "Login with a member ID (NRP).")),
    ],
    note: l(
      "Data di demo dan tangkapan layar adalah data contoh; nama produk dan anggota fiktif. Perubahan di demo bisa tertimpa saat data demo diisi ulang.",
      "The data in the demo and the screenshots is sample data; product and member names are made up. Changes made in the demo can be overwritten when the demo data is reseeded.",
    ),
  },

  "skin-lesion": {
    overview: [
      l(
        "Proyek machine learning untuk mengklasifikasikan citra lesi kulit menjadi jinak (benign) atau ganas (malignant). Saya sengaja memakai pengolahan citra klasik, bukan deep learning, supaya setiap langkah dan setiap fitur bisa dijelaskan.",
        "A machine learning project that classifies skin lesion images as benign or malignant. I chose classic image processing over deep learning on purpose, so every step and every feature can be explained.",
      ),
      l(
        "Datasetnya Melanoma Skin Cancer Dataset of 10,605 Images dari Kaggle (Hasnain Javed), dan tidak disertakan di repository. Notebook-nya dibuat di Google Colab dan bisa dijalankan lokal.",
        "The data is the Melanoma Skin Cancer Dataset of 10,605 Images from Kaggle (Hasnain Javed), and it is not included in the repository. The notebook was written in Google Colab and also runs locally.",
      ),
    ],
    sections: [
      {
        title: l("Pipeline", "Pipeline"),
        items: [
          l("Citra diubah ke 128 × 128 piksel dan dikonversi ke RGB.", "Images are resized to 128 × 128 pixels and converted to RGB."),
          l("Segmentasi lesi dengan K-Means (k=2); cluster dengan warna rata-rata paling gelap dianggap area lesi.", "Lesions are segmented with K-Means (k=2); the cluster with the darkest mean colour is taken as the lesion."),
          l("Objek kecil di mask dibersihkan dengan operasi morfologi.", "Small objects in the mask are removed with morphological operations."),
          l("4 fitur tekstur GLCM (contrast, correlation, energy, homogeneity) dan 2 fitur bentuk (area, perimeter), dinormalisasi dengan StandardScaler.", "4 GLCM texture features (contrast, correlation, energy, homogeneity) and 2 shape features (area, perimeter), normalised with StandardScaler."),
          l("SVM kernel linear, polynomial, dan RBF dibandingkan, lalu di-tuning dengan GridSearchCV 10-fold.", "Linear, polynomial, and RBF SVM kernels are compared, then tuned with 10-fold GridSearchCV."),
        ],
      },
      {
        title: l("Hasil pada 1.000 citra uji", "Results on 1,000 test images"),
        items: [
          l("Akurasi SVM linear 79,5%, polynomial 76,9%, dan RBF 81,2%.", "Accuracy: linear SVM 79.5%, polynomial 76.9%, RBF 81.2%."),
          l("RBF setelah tuning (C=100, gamma=1): akurasi 83,0%, dengan precision, recall, dan F1 macro 0,83.", "RBF after tuning (C=100, gamma=1): 83.0% accuracy, with macro precision, recall, and F1 of 0.83."),
          l("Per kelas: recall benign 0,84 dan malignant 0,82, masing-masing 500 citra.", "Per class: benign recall 0.84 and malignant recall 0.82, 500 images each."),
          l("90 citra ganas terprediksi jinak (false negative). Jenis kesalahan inilah yang paling perlu diperhatikan dalam konteks medis.", "90 malignant images were predicted benign (false negatives). This is the error that matters most in a medical setting."),
        ],
      },
      {
        title: l("Yang akan saya perbaiki", "What I would improve"),
        items: [
          l("Cek segmentasi secara visual, karena lesi tidak selalu menjadi cluster paling gelap, misalnya pada citra bertepi gelap.", "Check the segmentation visually, since the lesion is not always the darkest cluster, for example in images with dark borders."),
          l("Pastikan StandardScaler dan tuning hanya memakai data latih agar tidak terjadi kebocoran data.", "Make sure StandardScaler and tuning only see training data, to avoid leakage."),
          l("Tambah ROC-AUC dan analisis false negative.", "Add ROC-AUC and a false-negative analysis."),
          l("Coba fitur warna dan bentuk tambahan (asimetri, kebulatan), atau CNN sebagai pembanding.", "Try colour features and more shape features (asymmetry, roundness), or a CNN to compare against."),
        ],
      },
    ],
    gallery: [
      shot("/projects/skin/segmentation_sample.png", 794, 270,
        l("Citra asli, mask lesi, dan hasil segmentasi berdampingan", "Original image, lesion mask, and segmented result side by side"),
        l("Segmentasi: citra asli, mask K-Means dan morfologi, area lesi", "Segmentation: original, K-Means and morphology mask, lesion area")),
      shot("/projects/skin/confusion_matrix.png", 539, 455,
        l("Confusion matrix SVM RBF setelah tuning", "Confusion matrix of the tuned RBF SVM"),
        l("Confusion matrix SVM RBF setelah tuning", "Confusion matrix of the tuned RBF SVM")),
    ],
    note: l(
      "Dibuat untuk pembelajaran dan portofolio. Hasil model bukan diagnosis medis dan bukan pengganti pemeriksaan tenaga medis.",
      "Built for learning and as a portfolio piece. Model output is not a medical diagnosis and does not replace an examination by a medical professional.",
    ),
  },

  applytrack: {
    overview: [
      l(
        "Atra (sebelumnya ApplyTrack) menggantikan spreadsheet lamaran kerja. Setiap lamaran menjadi kartu di board Kanban, setiap perubahan tercatat otomatis di timeline, dashboard menunjukkan berapa lamaran yang dibalas, berapa yang lanjut ke interview, dan mana yang perlu di-follow-up, sementara Google Gemini menulis draf surat lamaran dari CV yang dipilih dan deskripsi lowongan.",
        "Atra (formerly ApplyTrack) replaces the job application spreadsheet. Each application becomes a card on a Kanban board, each change is logged in a timeline, the dashboard shows how many applications got a reply, how many reached an interview, and which ones need a follow-up, while Google Gemini drafts cover letters from the chosen CV and the job description.",
      ),
      l(
        "Logika bisnisnya ada di modul murni yang tidak mengimpor Next.js maupun Prisma, jadi bisa dites langsung. Semua mutasi data lewat Server Actions, setiap input diparse dengan Zod di server, dan landing page menyediakan akun demo publik (demo@applytrack.dev) berisi 23 lamaran dan 2 versi CV.",
        "The business logic lives in pure modules that import neither Next.js nor Prisma, so they can be tested directly. Every data change goes through Server Actions, every input is parsed with Zod on the server, and the landing page offers a public demo account (demo@applytrack.dev) with 23 applications and 2 CV versions.",
      ),
    ],
    sections: [
      {
        title: l("Mengelola lamaran", "Managing applications"),
        items: [
          l("Board Kanban lima kolom: Wishlist, Applied, Interview, Offer, Rejected. Bila server gagal, kartu kembali ke posisi semula.", "A five-column Kanban board: Wishlist, Applied, Interview, Offer, Rejected. If the server fails, the card goes back where it was."),
          l("Di ponsel, kolom diganti tab status, dan kartu dipindah lewat tombol atau bottom sheet karena drag and drop tidak berjalan di layar sentuh.", "On a phone the columns become status tabs, and cards move through a button or a bottom sheet, since drag and drop does not work on touch screens."),
          l("Impor dari link LinkedIn, Glints, Kalibrr, dan job board lain, lengkap dengan deskripsi lowongan dari halamannya. JobStreet tidak bisa dibaca dari link, jadi teks halamannya cukup disalin-tempel dan dibaca di browser.", "Import from LinkedIn, Glints, Kalibrr, and other job board links, including the job description from the page. JobStreet cannot be read from a link, so its page text is pasted in and parsed in the browser."),
          l("Bookmarklet opsional Simpan ke Atra untuk situs yang memblokir impor dari server: membaca halaman yang sedang dibuka, lalu membuka form lamaran yang sudah terisi.", "An optional Save to Atra bookmarklet for sites that block server-side import: it reads the open page, then opens a pre-filled application form."),
          l("Detail lamaran dibagi tiga tab (Aktivitas, Detail, Surat lamaran) yang tetap bekerja tanpa JavaScript dan mempertahankan isian yang belum disimpan saat berpindah tab.", "Application details are split into three tabs (Activity, Details, Cover letter) that work without JavaScript and preserve unsaved inputs when switching tabs."),
          l("CV dalam PDF (maks. 2 MB) dipilih per lamaran. Hanya file berawalan %PDF- yang diterima, dan unduhannya dikirim dengan CSP sandbox.", "CVs as PDFs (up to 2 MB) are picked per application. Only files starting with %PDF- are accepted, and downloads are served with a sandbox CSP."),
          l("Impor CSV dari Excel atau Google Sheets dengan pratinjau sebelum disimpan. Kolom, status, tanggal (termasuk serial Excel), dan gaji seperti 15-22 jt dikenali dalam bahasa Indonesia atau Inggris. Ekspornya bisa diimpor kembali, dan sel yang diawali =, +, -, atau @ dinetralkan.", "CSV import from Excel or Google Sheets with a preview before saving. Columns, statuses, dates (Excel serials included), and salaries like 15-22 jt are recognised in Indonesian or English. The export imports back cleanly, and cells starting with =, +, -, or @ are neutralised."),
          l("Kalender interview bulanan. Setiap interview bisa ditambahkan ke Google Calendar atau diunduh sebagai file .ics.", "A monthly interview calendar. Each interview can be added to Google Calendar or downloaded as an .ics file."),
          l("Zona waktu dideteksi dari browser dan bisa diganti. Jam interview dan arti hari ini serta besok mengikuti zona itu, sementara database tetap menyimpan UTC.", "The time zone is detected from the browser and can be changed. Interview times and what counts as today and tomorrow follow it, while the database keeps UTC."),
          l("Palet perintah di board: tekan / atau Ctrl+K untuk mencari perusahaan, posisi, sumber, atau lokasi.", "A command palette on the board: press / or Ctrl+K to search by company, role, source, or location."),
        ],
      },
      {
        title: l("Surat lamaran AI, analisis CV, dan JobFinder", "AI cover letters, CV analysis, and JobFinder"),
        items: [
          l("Surat lamaran dengan Google Gemini di tab Surat lamaran (Free 3 surat per bulan WIB, Plus dan Pro tanpa batas bulanan, batas 15 surat/jam per akun). Gemini menulis draf 250–350 kata dalam bahasa Indonesia atau Inggris dari CV yang dipilih dan deskripsi lowongan tanpa mengarang fakta. Jatah Free diambil secara atomik dan dikembalikan bila Gemini gagal, CV baru bisa diunggah langsung dari tab ini, dan hasil surat bisa diedit, disalin, atau diunduh sebagai .txt.", "AI cover letters with Google Gemini in the Cover letter tab (3 per calendar month WIB on Free, unlimited on Plus and Pro, capped at 15 per hour per account). Gemini writes a 250–350 word draft in Indonesian or English from the chosen CV and job description without inventing facts. The Free quota is claimed atomically and refunded if Gemini fails, new CVs can be uploaded right from the tab, and the letter can be edited, copied, or downloaded as .txt."),
          l("Analisis CV membaca teks PDF dengan PDF.js (lewat unpdf), sehingga PDF terkompresi dari Word, Google Docs, atau Canva ikut terbaca, sedangkan hasil scan gambar diberi tahu apa adanya tanpa skill tebakan. Hasil analisis disimpan di database, email dan nomor HP disensor dulu, dan hanya berjalan setelah persetujuan pengguna.", "CV analysis reads PDF text with PDF.js (via unpdf), handling compressed PDFs from Word, Google Docs, or Canva while telling the user honestly when a scanned PDF has no text instead of guessing skills. Results are stored in the database, emails and phone numbers are masked first, and it runs only after user consent."),
          l("Halaman CV membandingkan setiap versi CV: interview rate, response rate, offer, dan median hari sampai perusahaan membalas.", "The CV page compares every CV version: interview rate, response rate, offers, and the median days until a company replies."),
          l("JobFinder menyaring katalog lowongan contoh per kata kunci, 38 provinsi, jenis pekerjaan, gaji, level, dan platform dengan skor kecocokan skill CV, serta tautan pencarian ke job board asli. Di produksi halamannya menampilkan Segera hadir sampai lowongan asli tersedia.", "JobFinder filters a sample listing catalogue by keyword, 38 provinces, job type, salary, level, and platform with a CV skill match score and search links to real job boards. In production the page shows Coming soon until live listings are connected."),
        ],
      },
      {
        title: l("Insight dan pengingat", "Insights and reminders"),
        items: [
          l("Dashboard dibuka dengan kalender aktivitas beberapa bulan terakhir, lalu total lamaran, response rate, interview rate, jumlah offer, grafik per minggu, dan distribusi pipeline.", "The dashboard opens with an activity calendar of the last few months, then total applications, response rate, interview rate, offers, a weekly chart, and the pipeline split."),
          l("Response rate, interview rate, dan offer per job board. Sumber dengan kurang dari 5 lamaran terkirim ditandai dan tidak dibandingkan.", "Response rate, interview rate, and offers per job board. Sources with fewer than 5 sent applications are flagged and left out of the comparison."),
          l("Pengingat email harian sekitar pukul 07.00 WIB, hanya dikirim ke email terverifikasi bila ada interview atau follow-up yang jatuh tempo, dengan link berhenti langganan satu klik.", "A daily email around 07:00 WIB, sent only to verified emails when an interview or follow-up is due, with a one-click unsubscribe link."),
        ],
      },
      {
        title: l("Akun dan keamanan", "Accounts and security"),
        items: [
          l("Email dan password (bcrypt) atau Google dengan OAuth + PKCE, memakai sesi JWT di cookie httpOnly. Login Google ke email akun password yang belum diverifikasi akan menghapus password lama dan mencabut semua sesinya.", "Email and password (bcrypt) or Google with OAuth + PKCE, using a JWT session in an httpOnly cookie. Signing in with Google on an unverified password account clears the old password and revokes its sessions."),
          l("Lupa password (link sekali pakai 30 menit, jawaban form sama untuk email terdaftar maupun tidak), verifikasi email (24 jam), dan ganti email yang baru aktif setelah link konfirmasi ke alamat baru dibuka. Database hanya menyimpan hash SHA-256 token.", "Forgot password (30-minute single-use link, identical form response whether the email exists or not), email verification (24 hours), and email change that takes effect only after confirming at the new address. The database stores only the SHA-256 hash of each token."),
          l("Setelah 5 login gagal, email dikunci 15 menit, ditambah batas 20 kali gagal per IP, termasuk tebakan password di Pengaturan. Penghitungnya disimpan di database supaya berlaku di banyak instance.", "After 5 failed logins an email is locked for 15 minutes, with a limit of 20 failures per IP, including wrong passwords in Settings. The counters live in the database so they hold across instances."),
          l("Cek password bocor lewat Have I Been Pwned (hanya 5 karakter awal hash SHA-1 yang dikirim) dan keluar dari semua perangkat lewat versi sesi pada token JWT.", "Breached-password checks through Have I Been Pwned (sending only the first 5 characters of the SHA-1 hash) and sign-out from every device by bumping the session version in the JWT."),
        ],
      },
      {
        title: l("Pengujian", "Testing"),
        items: [
          l("Unit test Vitest untuk statistik, aturan follow-up, urutan kartu, validasi, token, reset/verifikasi/ganti email, pembatasan login, impor lowongan, surat lamaran AI, pengingat, kalender aktivitas, dan filter JobFinder.", "Vitest unit tests for statistics, follow-up rules, card ordering, validation, tokens, reset/verification/email change, login limits, job import, AI cover letters, reminders, the activity calendar, and JobFinder filters."),
          l("Test end-to-end Playwright untuk alur nyata di browser, dari daftar, reset password, verifikasi dan ganti email, sampai unggah CV dan surat lamaran AI, masing-masing dengan akun baru yang dihapus setelahnya.", "Playwright end-to-end tests for real browser flows, from sign-up, password reset, email verification and change, to CV upload and AI cover letters, each with a fresh account deleted afterwards."),
          l("GitHub Actions menjalankan lint, typecheck, unit test, migrasi, build, dan test end-to-end dengan PostgreSQL 17 di setiap push ke main.", "GitHub Actions runs lint, typecheck, unit tests, migrations, build, and end-to-end tests on PostgreSQL 17 on every push to main."),
        ],
      },
    ],
    gallery: [
      shot("/projects/applytrack/dashboard.png", 1440, 1965,
        l("Dashboard Atra: kalender aktivitas, KPI lamaran, grafik per minggu, pipeline, interview mendatang, dan pengingat follow-up", "Atra dashboard: activity calendar, application KPIs, weekly chart, pipeline, upcoming interviews, and follow-up reminders"),
        l("Dashboard: kalender aktivitas, KPI, dan follow-up yang jatuh tempo", "Dashboard: activity calendar, KPIs, and due follow-ups")),
      shot("/projects/applytrack/cover-letter.png", 1440, 1080,
        l("Tab Surat lamaran Atra dengan draf yang ditulis Google Gemini untuk posisi Backend Engineer, lengkap dengan tombol simpan, salin, dan unduh .txt", "Atra Cover letter tab with a draft written by Google Gemini for a Backend Engineer role, with save, copy, and download .txt buttons"),
        l("Surat lamaran AI ditulis Gemini dari CV dan deskripsi lowongan", "AI cover letter drafted by Gemini from the CV and job ad")),
      shot("/projects/applytrack/jobs.png", 1440, 1100,
        l("JobFinder: daftar lowongan dengan filter dan skor kecocokan skill CV", "JobFinder: job listings with filters and a CV skill match score"),
        l("JobFinder: saring lowongan dan lihat kecocokan dengan CV", "JobFinder: filter listings and see how they match a CV")),
      shot("/projects/applytrack/resume-analyzer.png", 1440, 1000,
        l("Analisis CV: skill yang terbaca dan posisi yang cocok", "CV analysis: the skills found and matching roles"),
        l("Analisis CV dengan email dan nomor HP disensor", "CV analysis with emails and phone numbers masked")),
      shot("/projects/applytrack/board-palette.png", 1440, 900,
        l("Palet pencarian board yang terbuka setelah menekan garis miring", "Board search palette opened with the slash key"),
        l("Board Kanban dengan palet perintah", "Kanban board with the command palette")),
      shot("/projects/applytrack/import.png", 1440, 1080,
        l("Form lamaran baru yang terisi dari halaman JobStreet yang ditempel", "New application form filled in from a pasted JobStreet page"),
        l("Impor: salin-tempel halaman JobStreet, form terisi sendiri", "Import: paste a JobStreet page and the form fills itself")),
      shot("/projects/applytrack/application.png", 1440, 1080,
        l("Detail lamaran dengan tab Aktivitas, Detail, dan Surat lamaran di samping timeline", "Application detail with Activity, Details, and Cover letter tabs beside the timeline"),
        l("Detail lamaran tiga tab dengan timeline otomatis", "Three-tab application detail with an automatic timeline")),
    ],
    note: l(
      "Akun demo publik tersedia langsung di landing page (demo@applytrack.dev / demo1234). JobFinder masih memakai data contoh dan tampil sebagai Segera hadir di produksi sampai lowongan asli tersedia. Pembayaran paket Plus dan Pro belum dibuat, jadi paket hanya bisa diganti di mode development atau lewat skrip db:set-plan.",
      "A public demo account is available right on the landing page (demo@applytrack.dev / demo1234). JobFinder still uses sample data and displays as Coming soon in production until live listings exist. Payment for the Plus and Pro plans is not built yet, so plans are switched in development mode or through the db:set-plan script.",
    ),
  },

  "rab-mate": {
    overview: [
      l(
        "Banyak kontraktor kecil menyusun RAB di spreadsheet, lalu mengetik ulang angka yang sama untuk invoice dan BAST. Setiap salin-tempel membuka peluang salah hitung, dan setiap dokumen perlu kop, cap, dan tanda tangan yang ditempel manual.",
        "Many small contractors draft their cost estimate (RAB) in a spreadsheet, then retype the same numbers for invoices and handover reports (BAST). Every copy and paste is a chance to get a sum wrong, and every document needs a letterhead, stamp, and signature pasted in by hand.",
      ),
      l(
        "RAB Mate membalik alurnya: RAB adalah sumber data. Invoice termin dan BAST diturunkan langsung dari RAB, jadi volume, harga satuan, PPN, dan terbilang selalu konsisten. Revisi RAB tidak mengubah dokumen yang sudah terbit.",
        "RAB Mate turns that around: the RAB is the source of data. Term invoices and BASTs are derived straight from it, so volumes, unit prices, VAT, and amounts in words always agree. Revising the RAB never changes a document already issued.",
      ),
    ],
    sections: [
      {
        title: l("Dokumen", "Documents"),
        items: [
          l("RAB bertingkat: kelompok pekerjaan berisi item dengan uraian, volume, satuan, dan harga satuan. Subtotal, diskon, PPN, total, dan terbilang dihitung otomatis.", "A tiered RAB: work packages hold items with a description, volume, unit, and unit price. Subtotal, discount, VAT, total, and the amount in words are computed automatically."),
          l("Invoice per termin dengan ringkasan sudah ditagih dan sudah lunas per proyek.", "Invoices per payment term, with billed and paid totals per project."),
          l("BAST dengan pihak pertama dan pihak kedua terisi dari data proyek, dan item dari RAB.", "BASTs with the first and second parties filled in from the project, and items from the RAB."),
          l("Penomoran otomatis seperti 001/RAB/KODE/XI/2026, tetap bisa diedit.", "Automatic numbering such as 001/RAB/CODE/XI/2026, still editable."),
        ],
      },
      {
        title: l("Impor RAB dengan AI", "AI RAB import"),
        items: [
          l("Unggah foto penawaran lama, BoQ klien, atau nota toko bangunan dalam format gambar atau PDF. Google Gemini (@google/genai) membaca tabelnya menjadi kelompok pekerjaan dan item dalam JSON terstruktur sesuai skema Zod yang divalidasi ulang di server.", "Upload a photo or PDF of an old quotation, client BoQ, or hardware store receipt. Google Gemini (@google/genai) reads the table into work packages and line items as structured JSON validated against a Zod schema on the server."),
          l("Hasil tampil sebagai pratinjau lalu masuk ke editor sebagai draf, dengan baris yang kurang yakin ditandai kuning dan cek silang otomatis terhadap jumlah yang tercetak di dokumen. Tidak ada yang tersimpan sebelum pengguna menekan Simpan RAB.", "Results appear as a preview and enter the editor as a draft, with low-confidence rows highlighted in yellow and an automatic cross-check against the printed total. Nothing is saved until the user clicks Save RAB."),
          l("Foto diperkecil di browser sebelum diunggah, dibatasi per jam per perusahaan, dan setiap panggilan mencatat model, latensi, serta jumlah token.", "Photos are resized in the browser before upload, rate-limited per hour per company, and each call logs the model, latency, and token count."),
        ],
      },
      {
        title: l("Cetak dan identitas", "Printing and identity"),
        items: [
          l("Kop utuh berupa gambar, atau kop yang disusun dari logo dan data perusahaan.", "A full letterhead image, or one built from the logo and company details."),
          l("Cap dan tanda tangan (PNG, JPG, atau WEBP, maks. 2 MB), plus rekening dan penandatangan yang tampil di invoice.", "Stamp and signature (PNG, JPG, or WEBP, up to 2 MB), plus the bank account and signatory shown on invoices."),
          l("Halaman cetak memakai CSS @page A4, jadi hasil Simpan sebagai PDF sama persis dengan yang dicetak.", "Print pages use CSS @page A4, so Save as PDF matches the printed page exactly."),
        ],
      },
      {
        title: l("Di balik layar", "Under the hood"),
        items: [
          l("Server Actions tanpa REST API. Setiap mutasi memeriksa companyId dari sesi, dan sesi JWT disimpan di cookie httpOnly.", "Server Actions with no REST API. Every change checks the companyId from the session, and the JWT session lives in an httpOnly cookie."),
          l("Uang disimpan sebagai desimal dan dihitung di satu tempat. Gambar kop dan cap disimpan di Postgres untuk MVP, supaya deploy cukup satu database.", "Money is stored as decimals and computed in one place. Letterhead and stamp images sit in Postgres for the MVP, so a deploy needs only one database."),
          l("Navigasi atas di desktop, bilah bawah di ponsel, target sentuh minimal 44 px, halaman Kebijakan Privasi dan Syarat Layanan, serta mode terang dan gelap tanpa kedip.", "Top navigation on desktop, a bottom bar on phones, touch targets of at least 44 px, Privacy Policy and Terms of Service pages, and light and dark modes with no flash."),
        ],
      },
    ],
    gallery: [
      shot("/projects/rab-mate/dashboard.png", 1440, 900,
        l("Ringkasan tagihan RAB Mate", "RAB Mate billing summary"),
        l("Ringkasan: total belum lunas, proyek aktif, dan tagihan yang perlu ditindaklanjuti", "Summary: unpaid total, active projects, and invoices to follow up")),
      shot("/projects/rab-mate/rab-editor.png", 1440, 900,
        l("Editor RAB dengan kelompok pekerjaan dan item", "RAB editor with work packages and items"),
        l("Editor RAB: total dihitung ulang seketika", "RAB editor: totals recalculate instantly")),
      shot("/projects/rab-mate/project.png", 1440, 900,
        l("Halaman proyek dengan RAB, invoice termin, dan BAST", "Project page with the RAB, term invoices, and BAST"),
        l("Proyek: satu RAB, lalu invoice dan BAST darinya", "Project: one RAB, then the invoices and BAST from it")),
      shot("/projects/rab-mate/settings.png", 1440, 900,
        l("Pengaturan kop dan cap", "Letterhead and stamp settings"),
        l("Kop & cap: data perusahaan, rekening, dan unggahan gambar", "Letterhead & stamp: company details, bank account, and image uploads")),
      shot("/projects/rab-mate/invoice-print.png", 1100, 1200,
        l("Invoice A4 siap cetak dengan cap dan tanda tangan", "A4 invoice ready to print, with stamp and signature"),
        l("Invoice A4", "A4 invoice")),
      shot("/projects/rab-mate/bast-print.png", 1100, 1200,
        l("BAST A4 siap cetak", "A4 BAST ready to print"),
        l("BAST A4", "A4 BAST")),
    ],
    note: l(
      "Masih MVP. Paket langganan, undangan anggota tim, evaluasi akurasi ekstraksi AI, saran harga AHSP berbasis RAG, dan ekspor PDF di server ada di roadmap.",
      "Still an MVP. Subscriptions, team invites, an AI extraction accuracy eval set, RAG-based unit price suggestions, and server-side PDF export are on the roadmap.",
    ),
  },

  "pdf-mate": {
    overview: [
      l(
        "Kumpulan alat PDF online dengan satu perbedaan: semua pemrosesan terjadi di perangkat pengguna. PDF dibaca, digabung, dipisah, dan diedit oleh JavaScript di browser, jadi kontrak atau slip gaji tidak pernah meninggalkan laptop atau ponsel penggunanya.",
        "A set of online PDF tools with one difference: all processing happens on the user's device. PDFs are read, merged, split, and edited by JavaScript in the browser, so a contract or a payslip never leaves the user's laptop or phone.",
      ),
      l(
        "Tidak ada server pemroses, antrean, atau biaya penyimpanan file. Logika PDF ada di modul tanpa React, sehingga bisa dijalankan langsung di Node.",
        "There is no processing server, no queue, and no file storage cost. The PDF logic lives in modules without React, so it runs directly in Node.",
      ),
    ],
    sections: [
      {
        title: l("Alat", "Tools"),
        items: [
          l("Gabung PDF: hingga 20 file, urutan lewat seret, tombol panah, atau Urutkan A–Z. Nama file hasil dibersihkan dari karakter yang tidak boleh.", "Merge PDF: up to 20 files, ordered by dragging, arrow buttons, or Sort A–Z. Illegal characters are stripped from the output file name."),
          l("Pisah PDF: rentang halaman, setiap N halaman, atau pilih halaman. Pesan galat menyebut halaman mana yang tidak ada.", "Split PDF: page ranges, every N pages, or picked pages. Error messages name the page that does not exist."),
          l("Edit PDF: teks, gambar, kotak, elips, garis, highlight, coret bebas, dan whiteout, dengan shortcut untuk tiap alat, undo/redo, dan zoom yang menyesuaikan lebar layar.", "Edit PDF: text, images, boxes, ellipses, lines, highlights, freehand, and whiteout, with a shortcut for each tool, undo/redo, and zoom that fits the screen width."),
        ],
      },
      {
        title: l("Keputusan teknis", "Technical decisions"),
        items: [
          l("Editor menyimpan posisi dalam ruang halaman yang terlihat, lalu membalik matriks viewport pdf.js saat menyimpan. Teks tetap tegak di halaman yang diputar dan di MediaBox yang tidak dimulai dari (0, 0).", "The editor stores positions in the space of the page as seen, then inverts the pdf.js viewport matrix on save. Text stays upright on rotated pages and on a MediaBox that does not start at (0, 0)."),
          l("Isi halaman asli dibungkus q … Q sebelum menggambar, supaya PDF dengan graphics state yang tidak seimbang tidak menggeser objek baru.", "The original page content is wrapped in q … Q before drawing, so a PDF with an unbalanced graphics state cannot shift new objects."),
          l("Karakter di luar Latin diganti ? per karakter, bukan membuat seluruh penyimpanan gagal. Baseline teks memakai metrik font yang sama dengan browser.", "Characters outside Latin are replaced with ? one at a time instead of failing the whole save. Text baselines use the same font metrics as the browser."),
          l("Worker pdf.js disalin dari node_modules saat npm install, jadi versinya selalu sama dengan library. ZIP disimpan tanpa kompresi ulang karena PDF sudah terkompresi.", "The pdf.js worker is copied from node_modules on npm install, so its version always matches the library. ZIPs skip recompression since PDFs are already compressed."),
        ],
      },
      {
        title: l("Aksesibilitas dan performa", "Accessibility and performance"),
        items: [
          l("Link lewati ke konten, fokus keyboard yang terlihat, label untuk tombol ikon, aria-live untuk status proses, dan animasi yang mati saat reduce motion aktif.", "A skip-to-content link, visible keyboard focus, labels on icon buttons, aria-live for progress, and animation that stops when reduce motion is on."),
          l("Setiap thumbnail dan file hasil adalah object URL yang dilepas saat diganti atau saat alat ditutup.", "Every thumbnail and output file is an object URL released when it is replaced or the tool closes."),
        ],
      },
    ],
    gallery: [
      shot("/projects/pdf-mate/merge.png", 2160, 1683,
        l("Gabung PDF dengan tiga file, thumbnail halaman pertama, dan tombol urutkan", "Merge PDF with three files, first-page thumbnails, and a sort button"),
        l("Gabung PDF: atur urutan, lalu unduh satu file", "Merge PDF: set the order, then download one file")),
      shot("/projects/pdf-mate/split.png", 2160, 1413,
        l("Pisah PDF dengan halaman diberi warna sesuai file hasilnya", "Split PDF with pages coloured by their output file"),
        l("Pisah PDF: warna halaman menunjukkan file hasilnya", "Split PDF: page colours show which file they go to")),
      shot("/projects/pdf-mate/edit.png", 2160, 1986,
        l("Editor PDF dengan highlight, teks merah, kotak, coretan tanda tangan, dan logo yang sedang dipilih", "PDF editor with a highlight, red text, a box, a signature scribble, and a selected logo"),
        l("Edit PDF: objek ditanam permanen ke file saat disimpan", "Edit PDF: objects are written into the file on save")),
      shot("/projects/pdf-mate/tools.png", 2160, 1350,
        l("Grid alat dengan filter kategori", "Tool grid with category filters"),
        l("Daftar alat dengan filter kategori", "Tool list with category filters")),
      shot("/projects/pdf-mate/features.png", 2160, 1350,
        l("Kartu fitur yang menumpuk saat di-scroll", "Feature cards that stack on scroll"),
        l("Kartu fitur yang menumpuk saat di-scroll", "Feature cards that stack on scroll")),
      shot("/projects/pdf-mate/pricing.png", 2160, 1350,
        l("Halaman harga dengan paket Gratis dan Pro", "Pricing page with Free and Pro plans"),
        l("Halaman harga: Gratis dengan iklan, dan Pro", "Pricing: Free with ads, and Pro")),
    ],
    note: l(
      "Whiteout hanya menutup secara visual: teks asli di bawahnya masih ada di file. Redaksi sungguhan, akun, dan pembayaran paket Pro masih di roadmap.",
      "Whiteout only covers content visually: the original text underneath is still in the file. Real redaction, accounts, and Pro payments are still on the roadmap.",
    ),
  },

  "cartoon-3d-shorts": {
    overview: [
      l(
        "Empat perintah di Claude Code untuk membuat video animasi vertikal (Shorts) maupun horizontal panjang: tokoh kartun 2D di dunia 3D, narator berbahasa Indonesia, caption per kata, musik, dan efek suara. Claude menulis cerita, mengecek fakta, membangun adegan, memeriksa hasilnya, lalu merender.",
        "Four commands in Claude Code for both vertical Shorts and long horizontal animated videos: 2D cartoon characters in a 3D world, an Indonesian narrator, word-by-word captions, music, and sound effects. Claude writes the story, checks the facts, builds the scenes, reviews the result, then renders.",
      ),
      l(
        "Rumus ceritanya: cerita dulu, sains atau akal praktis belakangan. Ada tokoh, ada situasi aneh, taruhannya naik, lalu di akhir terungkap mekanisme nyata sebagai twist. Versi bahasa Inggrisnya dikelola terpisah di repo cartoon-3d-shorts-en dengan cast Della dan Jojo.",
        "The story formula: story first, real science or practical trick last. A character, an odd situation, rising stakes, and at the end a real mechanism lands as the twist. An English version lives in the companion repo cartoon-3d-shorts-en with the cast Della and Jojo.",
      ),
      l(
        "Pipeline look 3D toon dan contoh adegan dasarnya berasal dari mromidev/claude-animated-shorts (MIT). Yang saya tulis: skill naskah dan video pendek maupun panjang berbahasa Indonesia, gaya dunia hidup PBR (Poly Haven CC0, HDRI, tanaman dan rumah kampung prosedural), cast tetap (Mbah Sri dan Dimas), alat suara/audio, dan 17 video yang tercatat di repo.",
        "The toon 3D look pipeline and its base scene example come from mromidev/claude-animated-shorts (MIT). What I wrote: the Indonesian short and long script/video skills, the PBR living-world look (Poly Haven CC0 assets, HDRI sky, procedural plants and kampung houses), the recurring cast (Mbah Sri and Dimas), the voice/audio tools, and the 17 videos tracked in the repo.",
      ),
    ],
    sections: [
      {
        title: l("Alur", "Pipeline"),
        items: [
          l("/generate-naskah menulis opsi naskah Shorts (120–180 kata) lengkap dengan hook, skor bisa digambar, dan minimal dua sumber. /generate-vidio menjalankan sisanya menjadi MP4 1080×1920. Topik yang sudah dibuat otomatis dilewati.", "/generate-naskah writes Shorts script options (120–180 words) with a hook, a drawability score, and at least two sources. /generate-vidio runs the rest into a 1080×1920 MP4. Topics already made are skipped automatically."),
          l("Untuk video panjang horizontal (1920×1080, 6–9 menit per bab), /generate-naskah-panjang dan /generate-vidio-panjang memakai template wide, tools/voice_long.py untuk narasi per bab yang di-cache, musik per bab, dan tools/chunks.py untuk render bertahap.", "For long horizontal videos (1920×1080, 6–9 minutes across chapters), /generate-naskah-panjang and /generate-vidio-panjang use the wide template, tools/voice_long.py for cached per-chapter narration, per-chapter music, and tools/chunks.py for chunked rendering."),
          l("Dua tampilan dunia 3D: gaya lukisan toon dengan garis tinta dan model Kenney (CC0), atau gaya dunia hidup PBR dengan langit HDRI, tekstur/model Poly Haven yang diambil lewat tools/polyhaven.py, serta pohon kelapa, pisang, dan rumah kampung prosedural.", "Two 3D world looks: the painterly toon style with ink lines and Kenney (CC0) models, or the PBR living-world look with an HDRI sky, Poly Haven textures and models fetched through tools/polyhaven.py, plus procedural palms, banana trees, and kampung houses."),
          l("Suara dari ElevenLabs dengan waktu per kata (angka dan tahun ditulis dengan huruf agar dibaca benar). Musik dan 8–15 efek suara diletakkan di kata kuncinya, lalu dicampur ke -14 LUFS. Hasil ElevenLabs di-cache, jadi menjalankan ulang tidak memakan kredit.", "The voice comes from ElevenLabs with per-word timing (numbers and years are spelled out so they are read right). Music and 8–15 sound effects land on their key words, then everything is mixed to -14 LUFS. ElevenLabs output is cached, so a rerun costs no credits."),
          l("Cek still biasanya 3–5 putaran sebelum render. Render panjang dipecah per 400 frame dengan browser baru tiap bagian, dan keluaran disertai upload.txt berisi ide judul, deskripsi, sumber, dan hashtag.", "The still check usually takes 3–5 rounds before rendering. Long renders split into 400-frame chunks with a fresh browser for each, and output includes an upload.txt with title ideas, a description, sources, and hashtags."),
        ],
      },
      {
        title: l("Aturan konten", "Content rules"),
        items: [
          l("Sains selalu nyata dengan minimal dua sumber, dan sumbernya ikut ditulis di deskripsi video.", "The science is always real with at least two sources, and those sources go into the video description."),
          l("Cerita fiksi ditandai fiksi, sains nyata. Tidak ada tanggal, koran, atau kutipan tokoh nyata yang dikarang.", "Fictional stories are labelled fiction, real science. No dates, newspapers, or quotes from real people are invented."),
          l("Tokoh tetap (Mbah Sri dan Dimas di versi Indonesia; Della dan Jojo di versi Inggris), warna, dan desain dibuat sendiri. Model 3D dari Kenney dan Poly Haven (CC0).", "Recurring characters (Mbah Sri and Dimas in Indonesian; Della and Jojo in English), colours, and designs are original. 3D assets come from Kenney and Poly Haven (CC0)."),
        ],
      },
    ],
    gallery: [
      shot("/projects/cartoon/kapal-vasa.jpg", 360, 640,
        l("Frame video: awak kapal berbaris di dek kapal perang yang masih bersandar di pelabuhan", "Video frame: a crew lined up on the deck of a warship still moored in the harbour"),
        l("Kapal Perang yang Kalah oleh Angin", "The Warship Beaten by the Wind")),
      shot("/projects/cartoon/krakatau-suara.jpg", 360, 640,
        l("Frame video: tokoh berteropong dengan gelembung pikiran 2D berisi kapal besar", "Video frame: a character with a spyglass and a 2D thought bubble showing a large ship"),
        l("Suara Paling Keras dalam Sejarah Manusia", "The Loudest Sound in Human History")),
      shot("/projects/cartoon/kendi-keringat.jpg", 360, 640,
        l("Frame video: pori-pori tanah liat dan tetesan air dilihat lewat kaca pembesar", "Video frame: clay pores and water droplets seen through a magnifying glass"),
        l("Kendi Bocor yang Bikin Air Tetap Sejuk", "The Leaky Jar That Keeps Water Cool")),
      shot("/projects/cartoon/smong-simeulue.jpg", 360, 640,
        l("Frame video: desa rumah panggung di tepi pantai Simeulue", "Video frame: a village of stilt houses on the Simeulue shore"),
        l("Pulau yang Selamat Berkat Cerita Nenek", "The Island Saved by Grandma's Story")),
      shot("/projects/cartoon/raja-es.jpg", 360, 640,
        l("Frame video: dua tokoh di dermaga di antara balok-balok es", "Video frame: two characters on a dock among blocks of ice"),
        l("Orang yang Jualan Es ke Negeri Tropis", "The Man Who Sold Ice to the Tropics")),
      shot("/projects/cartoon/subak-wereng.jpg", 360, 640,
        l("Frame video: tokoh wereng membawa piring di depan sawah", "Video frame: a planthopper character holding a plate in front of a rice field"),
        l("Kenapa Petani Bali Menuruti Jadwal Pura", "Why Balinese Farmers Follow the Temple Calendar")),
    ],
  },

  "monday-notch": {
    overview: [
      l(
        "Notch kecil yang hidup di bagian atas layar Windows. Arahkan kursor untuk membukanya: musik dengan lirik tersinkron, kontrol cepat, timer fokus, to-do, dan catatan ada di dalamnya.",
        "A small, living notch at the top of a Windows screen. Hover it to open: music with synced lyrics, quick controls, a focus timer, to-dos, and notes live inside.",
      ),
      l(
        "Satu file .exe tanpa instalasi, karena runtime .NET sudah dibundel. Rilis dengan lisensi MIT.",
        "A single .exe with nothing to install, since the .NET runtime is bundled. Released under the MIT licence.",
      ),
    ],
    sections: [
      {
        title: l("Halaman", "Pages"),
        items: [
          l("Control Center: Wi-Fi, Bluetooth, Hotspot, mode daya, kunci, sleep, restart, snip, serta slider kecerahan dan volume.", "Control Center: Wi-Fi, Bluetooth, Hotspot, power mode, lock, sleep, restart, snip, and brightness and volume sliders."),
          l("Musik: bekerja dengan pemutar apa pun di Windows media controls, dengan lirik tersinkron dari LRCLIB. Warna notch mengikuti sampul album.", "Music: works with any player in the Windows media controls, with synced lyrics from LRCLIB. The notch takes on the album art's colours."),
          l("Fokus: timer Pomodoro 25/5 menit dengan istirahat panjang setiap empat sesi.", "Focus: a 25/5-minute Pomodoro timer with a long break every four sessions."),
          l("To-do, catatan cepat yang tersimpan otomatis, dan pengaturan.", "To-do, a quick note that saves as you type, and settings."),
        ],
      },
      {
        title: l("Notch tertutup", "Closed notch"),
        items: [
          l("Tiga slot widget: baterai, to-do, jam, tanggal, cuaca, ping, atau FPS.", "Three widget slots: battery, to-do, clock, date, weather, ping, or FPS."),
          l("Bentuk menempel di tepi atas atau mengambang, tema gelap, terang, atau mengikuti Windows.", "Anchored to the top edge or floating, in dark, light, or Windows-following theme."),
        ],
      },
      {
        title: l("Privasi", "Privacy"),
        items: [
          l("Tanpa akun dan tanpa analitik. Data hanya keluar saat fiturnya dipakai: judul lagu ke LRCLIB, lokasi kasar ke Open-Meteo, ping ke 1.1.1.1.", "No account and no analytics. Data only leaves the PC while a feature is in use: song details to LRCLIB, a rough location to Open-Meteo, a ping to 1.1.1.1."),
        ],
      },
    ],
    gallery: [
      shot("/projects/notch/music-lyrics.png", 1288, 448, l("Halaman musik dengan lirik", "Music page with lyrics"), l("Musik dengan lirik tersinkron.", "Music with synced lyrics.")),
      shot("/projects/notch/focus.png", 1012, 448, l("Timer fokus", "Focus timer"), l("Timer fokus Pomodoro.", "Pomodoro focus timer.")),
      shot("/projects/notch/todo.png", 1012, 448, l("Daftar to-do", "To-do list"), l("To-do.", "To-do list.")),
      shot("/projects/notch/settings-idle.png", 1012, 680, l("Pengaturan slot widget", "Widget slot settings"), l("Pengaturan slot dengan pratinjau langsung.", "Slot settings with a live preview.")),
    ],
    links: [{ label: l("Unduh rilis", "Download release"), href: "https://github.com/ryanmhildan/monday-notch/releases/latest" }],
  },

  "discord-lyrics": {
    overview: [
      l(
        "Aplikasi kecil yang membaca lagu yang sedang diputar di Spotify desktop dan menampilkan baris liriknya sebagai custom status Discord, bergerak mengikuti lagu.",
        "A small app that reads what is playing in the Spotify desktop app and shows the current lyric line as a Discord custom status, moving with the song.",
      ),
      l(
        "Tidak butuh API key Spotify maupun Premium, karena pemutaran dibaca dari Windows media controls. Berjalan lokal dari terminal.",
        "It needs no Spotify API key or Premium, since playback is read from the Windows media controls. It runs locally from the terminal.",
      ),
    ],
    sections: [
      {
        title: l("Cara kerja", "How it works"),
        items: [
          l("Memeriksa pemutaran Spotify setiap detik lewat Windows SMTC dan PowerShell.", "Checks Spotify playback every second through Windows SMTC and PowerShell."),
          l("Mengambil lirik tersinkron dari LRCLIB saat lagu berganti, lalu menjadwalkan tiap baris sesuai posisi lagu.", "Fetches synced lyrics from LRCLIB when the track changes, then schedules each line against the playback position."),
          l("Seek menyinkronkan ulang penjadwal; pause atau stop menghapus status.", "Seeking resyncs the scheduler; pausing or stopping clears the status."),
          l("Bila lirik tidak tersedia, status menampilkan judul dan artis.", "When lyrics are unavailable, the status shows the title and artist."),
          l("Update status Discord diantrikan dan dicoba ulang saat terkena rate limit.", "Discord status updates are queued and retried when rate-limited."),
        ],
      },
    ],
    note: l(
      "Aplikasi ini memakai token pengguna Discord yang disimpan di komputer sendiri. Otomasi dengan token pengguna bisa melanggar Ketentuan Layanan Discord, jadi risikonya ada pada pemakai.",
      "The app uses a Discord user token stored on the user's own machine. Automating with a user token may break Discord's Terms of Service, so the risk sits with whoever runs it.",
    ),
  },
};
