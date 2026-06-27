/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║           OCEAN BIRTHDAY — SEMUA PENGATURAN DI SINI         ║
 * ║  Kamu HANYA perlu edit file ini. Tidak perlu buka file lain. ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 *  Cara pakai:
 *  1. Baca setiap bagian (1–7)
 *  2. Ganti nilai yang ada tanda  ← GANTI INI
 *  3. Simpan file → refresh browser
 */

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   1. PIN MASUK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   PIN 4–6 angka yang harus diketik tamu untuk membuka website.  */
const WEBSITE_PIN = "2906";              // ← GANTI PIN

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   2. NAMA PENERIMA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nama yang muncul di halaman utama (hero).                      */
const RECIPIENT_NAME = "Ghina gindutt";           // ← GANTI NAMA


/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   3. MUSIK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   FILE MUSIK  → taruh di:  assets/music/song1.mp3
   FOTO COVER  → taruh di:  assets/music/song1.jpeg  (rasio 3:4)
   Lalu ganti judul dan nama artis di bawah ini.                  */
const MUSIC_TRACKS = [
  {
    title:  "Mesra-Mesraannya Kecil-Kecilan Dulu",             // ← GANTI JUDUL LAGU
    artist: "Sal Priadi",                   // ← GANTI NAMA ARTIS
    src:    "assets/music/song1.mp3",    //   (nama file mp3 — jangan diubah kecuali nama filenya beda)
    cover:  "assets/music/song1.jpeg",   //   (nama file cover — jangan diubah kecuali nama filenya beda)
    startTime: 0,                           // ← MULAI DARI DETIK KE BERAPA
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   4. FOTO GALERI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Taruh foto di:  assets/images/
   Nama file harus:  img1.jpeg  img2.jpeg  … img8.jpeg
   Ganti caption (keterangan foto) di setiap baris.               */
const GALLERY_PHOTOS = [
  { file: "img1.jpeg", caption: "Satu senyuman manis dari kamu tuh udah lebih dari cukup buat bikin seluruh hariku jadi jauh lebih berwarna dan penuh semangat." },  // ← GANTI CAPTION
  { file: "img2.jpeg", caption: "Kamu adalah alasan kenapa hatiku selalu ngerasa penuh, tenang, dan bersyukur setiap kali aku buka mata di pagi hari." },
  { file: "img3.jpeg", caption: "Setiap detik yang aku lewatin bareng kamu bener-bener jadi momen favorit yang pengen aku ulang terus menerus tanpa henti." },
  { file: "img4.jpeg", caption: "Beberapa orang sibuk nyari kebahagiaan ke ujung dunia, tapi aku seberuntung itu karena kebahagiaanku ada di kamu." },
  { file: "img5.jpeg", caption: "Kamu berhasil ngubah hidup aku yang tadinya biasa-biasa aja jadi sebuah perjalanan indah yang nggak pernah aku bayangin sebelumnya." },
  { file: "img6.jpeg", caption: "Hatiku ngerasa paling aman, paling nyaman, dan paling kayak 'di rumah' setiap kali aku lagi ada di deket kamu." },
  { file: "img7.jpeg", caption: "Kalau aku dikasih kesempatan buat ngulang satu momen di hidup ini, aku bakal selalu milih buat ngulang semua momen kita." },
  { file: "img8.jpeg", caption: "Sampai kapanpun, di situasi apapun, kamu bakal terus jadi orang favoritku, tempat pulangku yang paling nyaman.🤍" },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   5. ISI SURAT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Setiap string adalah satu paragraf.
   Bisa ditambah atau dikurangi paragrafnya.                       */
const LETTER_PARAGRAPHS = [
  "happy birthday, my favorite person. 🤍",
  "hari ini adalah hari yang paling spesial karena di hari ini seseorang yang paling berarti buat aku lahir ke dunia. aku benar-benar bersyukur karena Allah mempertemukan aku sama kamu. dari sekian banyak orang di dunia, ternyata aku dipertemukan sama seseorang yang bisa bikin hari-hari aku jadi lebih berarti. thank you for coming into my life and making it so much better than before.",
  "di umur kamu yang sekarang, aku cuma berharap semoga Allah selalu menjaga kamu di mana pun kamu berada, memberikan kesehatan, kebahagiaan, umur yang penuh berkah, rezeki yang lancar, dan semoga semua doa serta impian kamu bisa terwujud di waktu yang paling baik. semoga setiap langkah yang kamu ambil selalu dimudahkan dan selalu membawa hal-hal baik buat hidup kamu.",
  "makasih ya karena selama ini selalu sabar sama aku, selalu dengerin cerita aku, selalu ngertiin aku, dan selalu ada buat aku. mungkin aku belum jadi pasangan yang sempurna dan masih banyak kurangnya, tapi percayalah aku selalu berusaha jadi lebih baik setiap harinya. thank you for loving me the way i am.",
  "jujur, sekarang kita lagi ldr memang nggak gampang. ada kalanya aku kangen banget sampai pengen bisa langsung ketemu kamu, ngobrol tanpa harus lewat layar, atau sekadar duduk bareng tanpa ngapa-ngapain. kadang rasanya sedih karena di hari spesial kamu aku belum bisa ada di samping kamu. but i believe this distance is only temporary. one day, all this waiting, all these late night calls, and all the \"i miss you\" will be replaced with real moments together.",
  "meskipun kita dipisahin sama jarak, rasa sayang aku ke kamu nggak pernah berkurang. malah setiap hari aku makin yakin kalau kamu adalah orang yang pengen terus aku perjuangin. thank you for staying, trusting me, understanding me, and choosing me every single day. semoga kita sama-sama kuat menjalani semuanya sampai nanti akhirnya jarak ini cuma jadi cerita yang bisa kita kenang.",
  "once again, happy birthday, sayang. 🤍 semoga hari ini dipenuhi dengan senyuman, kebahagiaan, dan orang-orang yang sayang sama kamu. stay healthy, keep smiling, and never forget that i'm always praying for you, supporting you, and loving you no matter how many kilometers separate us.",
  "i love you today, tomorrow, and every day after that. thank you for existing, thank you for staying, and thank you for being the best part of my life. see you soon, insyaAllah. ❤️",
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   6. KENANGAN (TIMELINE)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   depth  = kedalaman yang ditampilkan (label saja)
   year   = judul bab
   title  = judul kenangan
   text   = isi cerita                                             */
const MEMORIES = [
  {
    depth: "2m",
    year:  "Chapter One",
    title: "Awal Pertemuan yang Nggak Terlupakan",
    text:  "Momen di mana semuanya kerasa pas banget. Waktu pertama kali kita ngobrol, aku nggak pernah nyangka kalau kamu bakal jadi orang yang sepenting ini di hidup aku. Semuanya ngalir gitu aja, dan rasanya kayak alam semesta emang udah ngerencanain kita buat ketemu. It was the best beginning of our story.",
  },
  {
    depth: "8m",
    year:  "Chapter Two",
    title: "Hari-hari Sederhana yang Berarti",
    text:  "Cuma ada kamu, aku, dan obrolan random sampai larut malam. Kita mungkin nggak selalu ngelakuin hal-hal mewah, tapi setiap hal kecil yang kita lewatin bareng selalu kerasa luar biasa. Momen-momen ketawa bareng, cerita ngalor-ngidul, itu semua yang bikin aku sadar kalau aku udah jatuh sejatuh-jatuhnya sama kamu.",
  },
  {
    depth: "16m",
    year:  "Chapter Three",
    title: "Melewati Badai Sama-sama",
    text:  "Kita pasti pernah ngelewatin hari-hari yang berat, ada salah paham, ada ego yang kadang menang. Tapi hebatnya, kita selalu nemuin cara buat balik ke satu sama lain. Setiap cobaan yang datang malah bikin kita makin kuat dan makin ngerti satu sama lain. You always hold my hand when things get hard.",
  },
  {
    depth: "24m",
    year:  "Chapter Four",
    title: "Menemukan Cahaya di Diri Kamu",
    text:  "Dari semua perjalanan ini, kamu adalah hal yang paling terang yang nuntun aku dari kegelapan. Sekalipun sekarang kita terhalang jarak dan harus LDR, cahaya itu nggak pernah redup. Malah kerasa makin hangat. You are literally my safe place, my home, and my favorite person to annoy for the rest of my life.",
  },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   7. UCAPAN ULANG TAHUN
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   icon: wave | shell | star | compass | anchor | heart
   text: isi ucapannya                                            */
const WISHES = [
  { icon: "wave",    text: "Semoga tahun ini bawa lebih banyak ketenangan dan kebahagiaan yang melimpah buat kamu, sama kayak laut yang tenang." },
  { icon: "shell",   text: "Semoga hari-hari kamu selalu cerah, dan semoga setiap malamnya ngasih kamu istirahat yang paling nyaman." },
  { icon: "star",    text: "Aku berdoa semoga semua harapan dan impian kecil kamu bisa pelan-pelan terwujud di waktu yang paling tepat." },
  { icon: "compass", text: "Ke mana pun arah hidup bawa kamu pergi di umur yang baru ini, semoga langkah kamu selalu dimudahin sama Allah." },
  { icon: "anchor",  text: "Tetap jadi Ghina yang baik hati, yang sabar, dan jangan pernah berubah ya. Kamu udah luar biasa banget apa adanya." },
  { icon: "heart",   text: "Happy birthday, sayang! Mari kumpulin lebih banyak cerita lucu, kenangan manis, dan momen bahagia bareng aku." },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   JANGAN EDIT DI BAWAH INI
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
(function (window) {
  window.WEBSITE_PIN = String(WEBSITE_PIN);
  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   8. WHATSAPP REPLY BUTTON
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Nomor WA untuk membalas pesan setelah lilin ditiup.
   Gunakan format internasional tanpa tanda + (contoh: 62812...) */
const WHATSAPP_NUMBER = "6281234567890";   // ← GANTI NOMOR WA YANG ORDER
const WHATSAPP_MESSAGE = "Hey, I just opened the bottle. Thank you for making my day! ✨"; // ← GANTI PESAN OTOMATIS

window.OCEAN_SETTINGS = {
    recipientName:    String(RECIPIENT_NAME),
    galleryPhotos:    GALLERY_PHOTOS,
    musicTracks:      MUSIC_TRACKS,
    letterParagraphs: LETTER_PARAGRAPHS,
    memories:         MEMORIES,
    wishes:           WISHES,
    whatsappNumber:   WHATSAPP_NUMBER,
    whatsappMessage:  WHATSAPP_MESSAGE
  };
})(window);
