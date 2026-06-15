import type {
  BigFiveKey,
  ClassicalTemperamentKey,
  CommunicationStyleKey,
  ConflictStyleKey,
  CoreDesireKey,
  CoreFearKey,
  DecisionStyleKey,
  DefenseKey,
  DISCKey,
  EnneagramType,
  HexacoKey,
  InstinctKey,
  LearningStyleKey,
  MoralStyleKey,
  RelationshipKey,
  RIASECKey,
  StressResponseKey,
  ValueKey,
  WorkStyleKey
} from '../types';

export const label = {
  bigFive: {
    openness: 'Openness (Keterbukaan Ide)',
    conscientiousness: 'Conscientiousness (Keteraturan)',
    extraversion: 'Extraversion (Ekstraversi)',
    agreeableness: 'Agreeableness (Keramahan)',
    neuroticism: 'Neuroticism (Sensitivitas Emosi)'
  } satisfies Record<BigFiveKey, string>,
  hexaco: {
    honestyHumility: 'Honesty-Humility (Ketulusan)',
    emotionality: 'Emotionality (Emosionalitas)',
    extraversion: 'Extraversion (Ekstraversi)',
    agreeableness: 'Agreeableness (Keramahan)',
    conscientiousness: 'Conscientiousness (Keteraturan)',
    openness: 'Openness to Experience (Keterbukaan)'
  } satisfies Record<HexacoKey, string>,
  instinct: {
    sp: 'Self-preservation (Fokus Kenyamanan & Kelangsungan)',
    sx: 'One-to-one intensity (Fokus Keintiman & Getaran Magnetik)',
    so: 'Social belonging (Fokus Peran Kelompok & Harmoni Publik)'
  } satisfies Record<InstinctKey, string>,
  disc: {
    D: 'Dominance (Ketegasan/Hasil)',
    I: 'Influence (Pengaruh/Pesona)',
    S: 'Steadiness (Kestabilan/Dukungan)',
    C: 'Compliance (Kepatuhan/Akurasi)'
  } satisfies Record<DISCKey, string>,
  riasec: {
    realistic: 'Realistic (Praktis/Fisik)',
    investigative: 'Investigative (Analitis/Riset)',
    artistic: 'Artistic (Kreatif/Estetis)',
    social: 'Social (Membantu/Asih)',
    enterprising: 'Enterprising (Mempengaruhi/Memimpin)',
    conventional: 'Conventional (Terorganisir/Detail)'
  } satisfies Record<RIASECKey, string>,
  moral: {
    ruleBased: 'Moral Berbasis Aturan (Deontologis)',
    careBased: 'Moral Berbasis Kepedulian (Relasional)',
    justiceBased: 'Moral Berbasis Keadilan (Fairness)',
    loyaltyBased: 'Moral Berbasis Loyalitas (Kesetiaan)',
    freedomBased: 'Moral Berbasis Kebebasan (Otonom)',
    outcomeBased: 'Moral Berbasis Dampak (Utilitarian)',
    truthBased: 'Moral Berbasis Kebenaran Objektif',
    purityIntegrityBased: 'Moral Berbasis Integritas Batin',
    selfRespectBased: 'Moral Berbasis Harga Diri Terhormat'
  } satisfies Record<MoralStyleKey, string>,
  decision: {
    intuitive: 'Intuitif (Mengikuti Firasat)',
    analytical: 'Analitis (Membedah Logika)',
    pragmatic: 'Pragmatis (Menimbang Manfaat Praktis)',
    relational: 'Relasional (Memperhatikan Manusia)',
    cautious: 'Hati-hati (Mencegah Risiko)',
    decisive: 'Tegas (Memilih Cepat)',
    reflective: 'Reflektif (Mengendapkan Pikiran)',
    adaptive: 'Adaptif (Mengalir Bersama Situasi)'
  } satisfies Record<DecisionStyleKey, string>,
  conflict: {
    avoiding: 'Menghindar Sementara (Mendinginkan Suasana)',
    accommodating: 'Mengalah demi Kerukunan Relasi',
    competing: 'Menghadapi Langsung (Asertif/Berdebat)',
    collaborating: 'Mencari Solusi Win-Win Bersama',
    compromising: 'Mencari Titik Tengah Adil',
    diplomatic: 'Diplomatis (Bicara Hati-hati)'
  } satisfies Record<ConflictStyleKey, string>,
  communication: {
    direct: 'Langsung (To the Point)',
    warm: 'Hangat (Empatik)',
    precise: 'Presisi (Akurat/Subjektif)',
    expressive: 'Ekspresif (Dinamis)',
    reserved: 'Tertahan (Mendengar Lebih Banyak)',
    persuasive: 'Meyakinkan (Mempengaruhi)',
    supportive: 'Mendukung (Konstruktif)',
    probing: 'Menggali (Bertanya Mendalam)'
  } satisfies Record<CommunicationStyleKey, string>,
  relationship: {
    secureLeaning: 'Cenderung Aman & Saling Percaya',
    anxiousLeaning: 'Peka pada Tanda Sembunyi Penolakan',
    avoidantLeaning: 'Menjaga Jarak untuk Melindungi Diri',
    fearfulAvoidantLeaning: 'Ingin Dekat tapi Takut Terluka',
    reassuranceSeeking: 'Kerap Mencari Kepastian Pasangan',
    intimacyFear: 'Takut Kehilangan Kendali Diri',
    abandonmentFear: 'Takut Ditinggalkan Sendiri',
    autonomyProtection: 'Sangat Menjaga Batas Otonomi',
    emotionalTesting: 'Menguji Respons Emosional Pasangan',
    withdrawalWhenHurt: 'Segera Menarik Diri saat Kecewa',
    overExplaining: 'Banyak Menjelaskan agar Tidak Salah Paham',
    silentMonitoring: 'Memantau Sikap Pasangan secara Diam-diam'
  } satisfies Record<RelationshipKey, string>,
  stress: {
    fight: 'Melawan (Konfrontasi Aktif)',
    flight: 'Melarikan Diri ke Distraksi/Aktivitas Baru',
    freeze: 'Membeku (Berdiam & Menarik Diri)',
    fawn: 'Menyenangkan Orang Lain demi Keamanan',
    control: 'Mengendalikan Semua Detail',
    collapse: 'Drop (Kehilangan Tenaga Mental)',
    intellectualize: 'Menganalisis Rasa Menjadi Teori',
    numb: 'Mati Rasa (Detasemen Emosi)',
    perform: 'Tetap Tampil Kompeten walau Rapuh',
    isolate: 'Menyendiri dalam Ruang Pribadi'
  } satisfies Record<StressResponseKey, string>,
  defense: {
    withdrawal: 'Menarik diri dari medan pertikaian',
    peoplePleasing: 'Menyenangkan orang agar tidak diserang',
    intellectualization: 'Mengubah emosi pelik menjadi teori kognitif',
    perfectionism: 'Menekan performa seketat mungkin agar tak salah',
    control: 'Mengendalikan variabel agar tidak terjadi kekacauan',
    humorDeflection: 'Mengalihkan ketegangan dengan humor/lelucon',
    idealization: 'Mengagungkan figur tertentu sebagai pegangan',
    devaluation: 'Menurunkan nilai atau menyepelekan yang mengancam',
    emotionalSuppression: 'Menahan dan memendam histeria perasaan',
    rationalization: 'Mencari-cari alasan logis untuk menenangkan diri',
    projection: 'Melemparkan kelemahan diriku ke orang lain',
    selfBlame: 'Menyalahkan diri sendiri agar cepat selesai',
    avoidance: 'Menghindari pertemuan intim yang krusial',
    overExplaining: 'Menjelaskan berlebihan agar tidak disalahpahami',
    rumination: 'Mengulang kejadian berulang-ulang di kepala',
    monitoring: 'Sangat awas memantau tanda-tanda kecil ancaman',
    suppression: 'Menekan reaksi agar tampak tetap tenang'
  } satisfies Record<DefenseKey, string>,
  values: {
    meaning: 'Makna Hidup mendalam',
    freedom: 'Kebebasan otonomi',
    safety: 'Keamanan yang terjamin',
    love: 'Cinta kasih distributif',
    truth: 'Kebenaran esensial',
    success: 'Keberhasilan pencapaian',
    beauty: 'Keindahan estetika batin',
    control: 'Kendali atas variabel hidup',
    peace: 'Kedamaian batin tenang',
    impact: 'Dampak nyata di dunia',
    excitement: 'Gairah hidup dinamis',
    skill: 'Kemahiran komputasi ilmu',
    understanding: 'Pemahaman jernih atas realita',
    respect: 'Rasa hormat yang tulus',
    connection: 'Koneksi intim terpercaya',
    future: 'Visi masa depan transenden',
    justice: 'Keadilan yang fair',
    comfort: 'Kenyamanan tanpa kecemasan'
  } satisfies Record<ValueKey, string>,
  work: {
    independent: 'Kemandirian kerja tinggi',
    collaborative: 'Kolaboratif interdependen',
    structured: 'Terstruktur patuh regulasi',
    flexible: 'Fleksibel dinamis-kreatif',
    leadership: 'Merintis arah kepemimpinan',
    support: 'Pendukung manusia setia',
    deepFocus: 'Fokus mendalam pada problem',
    fastPaced: 'Tempo kerja gesit-taktis',
    creative: 'Melahirkan solusi orisinal',
    practical: 'Penyelesaian praktis lapangan'
  } satisfies Record<WorkStyleKey, string>,
  learning: {
    visual: 'Visual (Lewat Gambar/Peta)',
    verbal: 'Verbal (Lewat Tulisan/Diskusi)',
    handsOn: 'Praktik Langsung (Eksperimen)',
    reflective: 'Reflektif (Merenungkan Mandiri)',
    social: 'Sosial (Belajar Berkelompok)',
    structured: 'Terstruktur (Urutan Kurikulum)',
    experimental: 'Eksperimental (Uji Coba)',
    conceptual: 'Konseptual (Abstraksi Teori)'
  } satisfies Record<LearningStyleKey, string>,
  classical: {
    melancholic: 'Melankolis (Idealistis, Detail, Mendalam)',
    phlegmatic: 'Flegmatis (Tenang, Damai, Kooperatif)',
    choleric: 'Koleris (Tegas, Penggerak, Bertekad)',
    sanguine: 'Sanguinis (Ekspresif, Ceria, Antusias)'
  } satisfies Record<ClassicalTemperamentKey, string>
};

export const enneagramDescriptions: Record<EnneagramType, { fear: string; desire: string; healthy: string; stress: string; defense: string }> = {
  '1': {
    fear: 'takut salah secara moral, cacat karakter, atau dicap buruk',
    desire: 'ingin bertindak benar, hidup selaras prinsip, dan memiliki integritas total',
    healthy: 'mampu bersikap bijaksana, melonggarkan ekspektasi kaku, serta menerima kekhilafan diri secara penuh asih',
    stress: 'menjadi sangat menghakimi, kaku, diliputi kemarahan terpendam, serta menuntut kesempurnaan sepihak',
    defense: 'Perfeksionisme membatu dan suara batin sensoris yang keras menekan keinginan spontan'
  },
  '2': {
    fear: 'takut tidak diinginkan, dibuang, atau kehilangan cinta orang dekat',
    desire: 'ingin merasa dicintai, dibutuhkan, serta lekat secara emosional',
    healthy: 'memberikan ketulusan asih tanpa menuntut pamrih emosional terselubung',
    stress: 'menjadi manipulatif secara emosional, menagih perhatian, atau terperangkap dalam duka eksklusif',
    defense: 'People pleasing aktif yang menekan kebutuhan dasar diri demi melayani kenyamanan luar'
  },
  '3': {
    fear: 'takut mengalami kegagalan, tidak bernilai secara performa, atau dianggap medioker',
    desire: 'ingin diakui kompeten, berhasil menuai prestasi, serta dikagumi publik',
    healthy: 'mampu berkarya secara autentik tanpa menjadikan prestasi luar sebagai topeng harga diri',
    stress: 'mendorong diri terlalu ekstrem, menipu diri dengan topeng citra positif, serta dingin relasional',
    defense: 'Performing dan image management ketat yang menyesuaikan identitas dengan selera pasar'
  },
  '4': {
    fear: 'takut biasa saja secara identitas, kehilangan signifikansi personal, atau tidak dipahami sejati',
    desire: 'ingin mengekspresikan kedalaman rasa, otentik batin, serta memiliki keunikan ekspresi',
    healthy: 'berkarya secara distributif, terbebas dari jerat sentimental duka lama, serta berani hadir nyata',
    stress: 'menarik diri secara murung, hanyut dalam rumi duka berkepanjangan, atau mendevaluasi realita',
    defense: 'Withdrawal intensional, idealisasi penderitaan lama, serta merawat perasaan kurang'
  },
  '5': {
    fear: 'takut kewalahan menghadapi tuntutan dunia, kehabisan energi batin, atau tidak siap secara pemikiran',
    desire: 'ingin memahami realita secara jernih, menguasai keahlian teori, serta mandiri secara batin',
    healthy: 'membagikan keilmuan secara asertif serta berani melangkah aktif berinteraksi dengan dunia luar',
    stress: 'menarik diri secara ekstrem, menolak komitmen relasional intim, serta beku membedah logika dingin',
    defense: 'Intellectualization total dan proteksi ekstrem atas energi batin dari histeria luar'
  },
  '6': {
    fear: 'takut kehilangan pegangan, salah mempercayai aliansi, atau dilanda badai ketidakpastian',
    desire: 'ingin memiliki kepastian rasa aman, loyalitas relasi, serta sistem yang berintegritas',
    healthy: 'berani melangkah percaya diri, mandiri secara batin, serta tangguh melompati kecemasan',
    stress: 'menjadi sangat curiga, memproyeksikan ancaman fiktif, serta mengetes loyalitas kawan secara tegang',
    defense: 'Doubt loop serta scanning tanda-tanda kecil ancaman secara berkesinambungan'
  },
  '7': {
    fear: 'takut terjebak dalam kepedihan, dibatasi arah pilihannya, atau dilarang mengecap gairah hidup',
    desire: 'ingin bebas merdeka menikmati seluruh kemungkinan, riang, serta selalu terdistraksi ide hidup',
    healthy: 'mampu hadir utuh melompati kepedihan batin tanpa berupaya melarikan diri ke fantasi baru',
    stress: 'bergerak kacau mengejar kepuasan impulsif, menghindar dari komitmen mendalam, serta defensif atas luka',
    defense: 'Reframing instan yang mengubah duka menjadi rencana manis fiktif demi menghindari rasa sulit'
  },
  '8': {
    fear: 'takut dikendalikan sepihak, dibuat lemah rentan, atau diinjak batasan dirinya',
    desire: 'ingin memegang kemandirian penuh, tangguh, serta melindungi pihak-pihak yang dia sayangi',
    healthy: 'tegas melindungi tanpa menuntut dominasi sepihak, lembut merangkul kerapuhan batin sendiri',
    stress: 'menyerang secara agresif, bersikap keras mendikte variabel, serta menaruh curiga pada kelembutan',
    defense: 'Kontrol ketat, agresi verbal langsung, serta memblokir total pintu masuk emosi intim'
  },
  '9': {
    fear: 'takut konflik merusak jalinan hubungan serta memusnahkan stabilitas kedamaian batin',
    desire: 'ingin memelihara ketenangan, harmoni relasi, serta bebas dari gejolak amarah eksternal',
    healthy: 'mampu bertindak tegas memperjuangkan haknya tanpa ketakutan kehilangan koneksi relasional',
    stress: 'menumpuk kemarahan di dalam hingga berubah pasif-agresif, menunda-nunda keputusan, serta tumpul rasa',
    defense: 'Avoidance interaktif, penumpulan emosi (self-numbing), serta mengabaikan ketegangan inti'
  }
};

export const coreFearText: Record<CoreFearKey, string> = {
  fearWrong: 'takut menyimpang dari prinsip batiniah',
  fearUnwanted: 'takut tidak diinginkan atau dibuang',
  fearFailure: 'takut menemui kegagalan performa',
  fearOrdinary: 'takut kehilangan keunikan identitas batin',
  fearIncompetent: 'takut tidak mampu menghadapi tuntutan dunia',
  fearUnsafe: 'takut kehilangan jaminan rasa aman',
  fearTrapped: 'takut terjebak dalam belenggu pilihan kaku',
  fearControlled: 'takut dikendalikan atau ditindas',
  fearConflict: 'takut gejolak konflik merusak keutuhan koneksi',
  fearAbandoned: 'takut ditinggalkan sendirian dalam kesunyian',
  fearExposed: 'takut terlihat rapuh di hadapan publik',
  fearMeaningless: 'takut hidup berjalan hampa tanpa makna sejati'
};

export const coreDesireText: Record<CoreDesireKey, string> = {
  needIntegrity: 'butuh bertindak benar selaras dengan prinsip',
  needNeeded: 'butuh dicintai dan terasa berarti bagi sesama',
  needAchievement: 'butuh diakui kompeten, berhasil, dan bernilai',
  needIdentity: 'butuh mengekspresikan kedalaman rasa autentik',
  needUnderstanding: 'butuh memahami kerangka dunia secara utuh',
  needCertainty: 'butuh kepastian rasa aman dan loyalitas',
  needFreedom: 'butuh ruang gerak bebas tanpa kekangan detail',
  needStrength: 'butuh kemandirian penuh dan ketegasan arah',
  needPeace: 'butuh kedamaian dan harmoni tanpa konflik',
  needLove: 'butuh cinta kasih yang tulus tanpa beban tuntutan',
  needAutonomy: 'butuh kemandirian penuh mengendalikan takdir diri',
  needBelonging: 'butuh memiliki rasa keterikatan yang terpercaya'
};
