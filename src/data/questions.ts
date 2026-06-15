import type { Question } from '../types';

export const questions: Question[] = [
  {
    "id": "q001",
    "kind": "single",
    "context": {
      "theme": "keluarga",
      "place": "kamar pribadi",
      "relationship": "dengan ibu",
      "pressureLevel": "medium",
      "timeOrientation": "mixed",
      "socialExposure": "public",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["cognitiveFunctions", "stackRole", "dominant", "contextSpread"],
    "text": "Kau masuk ke kamar pribadi dalam situasi yang belum jelas. Dengan ibu ada di sana, suasana agak berubah, dan orang-orang seperti menunggu siapa yang akan bergerak dulu. Apa respons pertamamu yang paling dekat?",
    "reliability": 0.82,
    "options": [
      {
        "id": "a",
        "text": "Aku diam beberapa detik, membaca arah kecil di ruangan, lalu baru memilih langkah yang tidak membuat keadaan melebar.",
        "subtleMeaning": "membaca pola, arah situasi, dan dampak tidak langsung sebelum bertindak",
        "weights": {
          "cognitive": { "Ni": 2, "Fe": 1, "Ti": 1 },
          "mbtiAxis": { "I": 1, "N": 2, "F": 1, "J": 1 },
          "enneagram": { "4": 1, "5": 1, "6": 1 },
          "instinct": { "sx": 1, "so": 1 },
          "bigFive": { "openness": 2, "neuroticism": 1, "agreeableness": 1 },
          "hexaco": { "openness": 2, "emotionality": 1, "agreeableness": 1 },
          "attitudinalPsyche": { "L_flexibility": 1, "E_insecurity": 1, "V_indifference": 1 },
          "disc": { "C": 1, "S": 1 },
          "riasec": { "investigative": 1, "artistic": 1 },
          "moral": { "careBased": 1, "truthBased": 1 },
          "decision": { "reflective": 2, "intuitive": 1 },
          "conflict": { "diplomatic": 1, "avoiding": 1 },
          "communication": { "reserved": 1, "probing": 1 },
          "relationship": { "silentMonitoring": 2, "anxiousLeaning": 1 },
          "stress": { "freeze": 1, "intellectualize": 1 },
          "defense": { "monitoring": 2, "emotionalSuppression": 1 },
          "values": { "meaning": 2, "future": 1, "understanding": 1 },
          "work": { "deepFocus": 1, "support": 1 },
          "learning": { "conceptual": 2, "reflective": 1 },
          "coreFear": { "fearUnsafe": 1, "fearMeaningless": 1 },
          "coreDesire": { "needUnderstanding": 1, "needCertainty": 1 },
          "evidence": { "patternReading": 2, "futureProjection": 1, "observeFirst": 2, "socialHarmonyMonitoring": 1, "rejectionSensitivity": 1 },
          "classical": { "melancholic": 2, "phlegmatic": 1 }
        }
      },
      {
        "id": "b",
        "text": "Aku membiarkan pikiranku membuka kemungkinan lain, karena jawaban pertama sering belum tentu yang paling hidup.",
        "subtleMeaning": "mencari alternatif, ruang gerak, dan pembingkaian baru",
        "weights": {
          "cognitive": { "Ne": 2, "Fi": 1, "Ti": 1 },
          "mbtiAxis": { "E": 1, "N": 2, "P": 2 },
          "enneagram": { "7": 2, "4": 1, "5": 1 },
          "instinct": { "sx": 1, "so": 1 },
          "bigFive": { "openness": 2, "extraversion": 1, "conscientiousness": -1 },
          "hexaco": { "openness": 2, "extraversion": 1 },
          "attitudinalPsyche": { "L_flexibility": 1, "E_flexibility": 1, "V_indifference": 1 },
          "disc": { "I": 1 },
          "riasec": { "artistic": 2, "enterprising": 1 },
          "moral": { "freedomBased": 2, "outcomeBased": 1 },
          "decision": { "adaptive": 2, "intuitive": 1 },
          "conflict": { "compromising": 1, "collaborating": 1 },
          "communication": { "expressive": 1, "persuasive": 1 },
          "relationship": { "secureLeaning": 1, "emotionalTesting": 1 },
          "stress": { "flight": 1, "perform": 1 },
          "defense": { "rationalization": 1, "humorDeflection": 1 },
          "values": { "freedom": 2, "excitement": 1, "future": 1 },
          "work": { "creative": 2, "flexible": 2 },
          "learning": { "experimental": 2, "conceptual": 1 },
          "coreFear": { "fearTrapped": 2, "fearMeaningless": 1 },
          "coreDesire": { "needFreedom": 2, "needAutonomy": 1 },
          "evidence": { "possibilitySeeking": 2, "noveltySeeking": 2, "reframing": 1, "meaningSeeking": 1, "riskTaking": 1 },
          "classical": { "sanguine": 2 }
        }
      },
      {
        "id": "c",
        "text": "Aku merapikan keadaan dengan cara yang sudah kukenal, supaya situasi tidak makin liar.",
        "subtleMeaning": "mengandalkan referensi pengalaman, rasa aman, dan kebiasaan yang teruji",
        "weights": {
          "cognitive": { "Si": 2, "Fe": 1, "Fi": 1 },
          "mbtiAxis": { "I": 1, "S": 2, "J": 1 },
          "enneagram": { "6": 2, "1": 1, "9": 1 },
          "instinct": { "sp": 2, "so": 1 },
          "bigFive": { "conscientiousness": 2, "agreeableness": 1, "neuroticism": 1 },
          "hexaco": { "conscientiousness": 2, "emotionality": 1, "honestyHumility": 1 },
          "attitudinalPsyche": { "F_confidence": 1, "V_flexibility": 1, "E_insecurity": 1 },
          "disc": { "S": 2, "C": 1 },
          "riasec": { "conventional": 2, "social": 1 },
          "moral": { "loyaltyBased": 2, "ruleBased": 1, "careBased": 1 },
          "decision": { "cautious": 2, "reflective": 1 },
          "conflict": { "accommodating": 1, "avoiding": 1 },
          "communication": { "supportive": 1, "warm": 1 },
          "relationship": { "secureLeaning": 1, "reassuranceSeeking": 1 },
          "stress": { "control": 1, "freeze": 1 },
          "defense": { "rumination": 1, "selfBlame": 1, "suppression": 1 },
          "values": { "safety": 2, "comfort": 1, "connection": 1 },
          "work": { "structured": 2, "support": 1 },
          "learning": { "structured": 2, "verbal": 1 },
          "coreFear": { "fearUnsafe": 2, "fearWrong": 1 },
          "coreDesire": { "needCertainty": 2, "needBelonging": 1 },
          "evidence": { "memoryReferencing": 2, "pastComparison": 2, "riskAvoidance": 1, "orderSeeking": 1, "dutyFirst": 1 },
          "classical": { "phlegmatic": 2, "melancholic": 1 }
        }
      },
      {
        "id": "d",
        "text": "Aku langsung mencari bagian yang bisa dibereskan sekarang, supaya tekanan tidak cuma berhenti di kepala.",
        "subtleMeaning": "bergerak cepat pada hal konkret dan dampak langsung",
        "weights": {
          "cognitive": { "Se": 2, "Te": 1, "Ti": 1 },
          "mbtiAxis": { "E": 2, "S": 2, "T": 1, "P": 1 },
          "enneagram": { "8": 2, "7": 1, "3": 1 },
          "instinct": { "sp": 1, "sx": 1 },
          "bigFive": { "extraversion": 2, "neuroticism": -1, "agreeableness": -1 },
          "hexaco": { "extraversion": 2, "emotionality": -1 },
          "attitudinalPsyche": { "F_confidence": 1, "V_confidence": 1, "L_indifference": 1 },
          "disc": { "D": 2, "I": 1 },
          "riasec": { "realistic": 2, "enterprising": 1 },
          "moral": { "selfRespectBased": 1, "outcomeBased": 1, "freedomBased": 1 },
          "decision": { "decisive": 2, "pragmatic": 1 },
          "conflict": { "competing": 2 },
          "communication": { "direct": 2 },
          "relationship": { "autonomyProtection": 1, "secureLeaning": 1 },
          "stress": { "fight": 2, "control": 1 },
          "defense": { "control": 1, "devaluation": 1 },
          "values": { "freedom": 1, "impact": 2, "skill": 1 },
          "work": { "fastPaced": 2, "practical": 2, "leadership": 1 },
          "learning": { "handsOn": 2, "experimental": 1 },
          "coreFear": { "fearControlled": 2, "fearTrapped": 1 },
          "coreDesire": { "needStrength": 2, "needAutonomy": 1 },
          "evidence": { "sensoryImmediacy": 2, "actionFirst": 2, "riskTaking": 1, "externalEfficiencySeeking": 1, "confrontation": 1 },
          "classical": { "choleric": 2, "sanguine": 1 }
        }
      }
    ]
  },
  {
    "id": "q002",
    "kind": "twoLayer",
    "context": {
      "theme": "ibu",
      "place": "kafe sepi",
      "relationship": "dengan pasangan",
      "pressureLevel": "medium",
      "timeOrientation": "mixed",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["cognitiveFunctions", "stackRole", "dominant", "contextSpread"],
    "text": "Saat berada di kafe sepi bersama pasangan, suasana mendadak agak canggung karena kesalahpahaman kecil. Bagaimana respons luar dan respons dalam antaramu yang berjalan secara simultan?",
    "reliability": 0.82,
    "options": [
      {
        "id": "a",
        "text": "Aku memilih untuk bersikap tenang secara lahiriah serta memberikan tanggapan yang menjaga keharmonisan, walau di dalam sebenarnya sedang menganalisis detail kesalahan.",
        "subtleMeaning": "menjaga kohesivitas relasi di luar, menguji kenyataan/logika di dalam",
        "weights": {
          "cognitive": { "Fe": 2, "Ti": 1 },
          "mbtiAxis": { "I": 1, "F": 1 },
          "enneagram": { "2": 2, "5": 1 },
          "instinct": { "so": 2 },
          "bigFive": { "agreeableness": 2 },
          "attitudinalPsyche": { "E_flexibility": 2, "L_confidence": 1 }
        }
      },
      {
        "id": "b",
        "text": "Aku menunjukkan reaksi yang ramah dan adaptif, sementara batasan nilaiku di dalam bergerak kaku melindungi otonomi pribadi.",
        "subtleMeaning": "fleksibel di luar, menjaga integritas nilai subyektif di dalam",
        "weights": {
          "cognitive": { "Fe": 1, "Fi": 2 },
          "mbtiAxis": { "F": 2 },
          "enneagram": { "4": 2, "9": 1 },
          "instinct": { "sx": 2 },
          "bigFive": { "openness": 1 },
          "attitudinalPsyche": { "E_flexibility": 1, "E_confidence": 1 }
        }
      },
      {
        "id": "c",
        "text": "Aku menyikapi dengan tindakan efisien dan gesit, namun secara internal batin sedang terikat pada memori-memori peristiwa masa lalu yang kaku.",
        "subtleMeaning": "logis-eksternal di luar, sensorik-subyek internal di dalam",
        "weights": {
          "cognitive": { "Te": 1, "Si": 2 },
          "mbtiAxis": { "S": 1, "T": 1 },
          "enneagram": { "6": 2, "1": 1 },
          "instinct": { "sp": 2 },
          "bigFive": { "conscientiousness": 2 },
          "attitudinalPsyche": { "F_confidence": 1, "V_flexibility": 1 }
        }
      },
      {
        "id": "d",
        "text": "Aku bersikap teguh dan tegas memperjuangkan keputusanku, meskipun batin terdalam sedang dilanda kebingungan dan kecemasan tersembunyi.",
        "subtleMeaning": "percaya diri di luar, peka/insecure di dalam",
        "weights": {
          "cognitive": { "Se": 1, "Fi": 1, "Ni": 1 },
          "mbtiAxis": { "T": 1, "P": 1 },
          "enneagram": { "8": 2, "6": 1 },
          "instinct": { "sp": 1, "sx": 1 },
          "bigFive": { "neuroticism": 1 },
          "attitudinalPsyche": { "V_confidence": 2, "V_insecurity": 1 }
        }
      }
    ]
  },
  {
    "id": "q003",
    "kind": "ranking",
    "context": {
      "theme": "ayah",
      "place": "kantor",
      "relationship": "dengan guru/dosen",
      "pressureLevel": "medium",
      "timeOrientation": "mixed",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["cognitiveFunctions", "stackRole", "auxiliary", "contextSpread"],
    "text": "Dalam iklim kerja atau bimbingan akademik yang penuh tekanan, beberapa pihak mulai menuntut kejelasan yang cepat. Urutkan metode berikut mulai dari yang paling mencerminkan kelaziman kerjamu!",
    "reliability": 0.85,
    "options": [
      {
        "id": "a",
        "text": "Mengisolasi diri sejenak untuk memisahkan emosi dari analisis struktural demi menyusun skema solusi logis yang jernih.",
        "subtleMeaning": "Ti-dominant, pendekatan analitis-reflektif",
        "weights": {
          "cognitive": { "Ti": 2, "Ne": 1 },
          "mbtiAxis": { "I": 2, "T": 2, "P": 1 },
          "enneagram": { "5": 2 },
          "decision": { "analytical": 2 },
          "communication": { "precise": 2 },
          "work": { "deepFocus": 2 }
        }
      },
      {
        "id": "b",
        "text": "Merancang peta prioritas berbasis data konkret, instruksi yang jelas, serta rentang waktu yang terukur dalam sistem.",
        "subtleMeaning": "Te-auxiliary/dominant, pendekatan pragmatis-struktural",
        "weights": {
          "cognitive": { "Te": 2, "Si": 1 },
          "mbtiAxis": { "E": 1, "T": 2, "J": 2 },
          "enneagram": { "3": 2, "1": 1 },
          "decision": { "pragmatic": 2 },
          "communication": { "direct": 2 },
          "work": { "structured": 2 }
        }
      },
      {
        "id": "c",
        "text": "Menghubungkan orang-orang yang berseteru secara empati serta berinteraksi hangat untuk melerai ketegangan interpersonal.",
        "subtleMeaning": "Fe-auxiliary/dominant, pendekatan relasional-kolaboratif",
        "weights": {
          "cognitive": { "Fe": 2, "Ni": 1 },
          "mbtiAxis": { "E": 2, "F": 2, "J": 1 },
          "enneagram": { "2": 2, "9": 1 },
          "decision": { "relational": 2 },
          "communication": { "warm": 2 },
          "work": { "collaborative": 2 }
        }
      },
      {
        "id": "d",
        "text": "Mengeksplorasi berbagai alternatif tak terduga serta skenario acak demi menemukan celah baru yang belum terpikirkan.",
        "subtleMeaning": "Ne-dominant, pendekatan adaptif-kreatif",
        "weights": {
          "cognitive": { "Ne": 2, "Fi": 1 },
          "mbtiAxis": { "N": 2, "P": 2 },
          "enneagram": { "7": 2 },
          "decision": { "adaptive": 2 },
          "communication": { "expressive": 2 },
          "work": { "creative": 2 }
        }
      }
    ]
  },
  {
    "id": "q004",
    "kind": "scale",
    "context": {
      "theme": "organisasi",
      "place": "ruang kelas",
      "relationship": "dengan teman sebaya",
      "pressureLevel": "high",
      "timeOrientation": "present",
      "socialExposure": "public",
      "emotionalCharge": "high"
    },
    "targetSignals": ["attitudinalPsyche", "confidence", "flexibility", "insecurity", "indifference"],
    "text": "Saat argumenmu didebat di depan forum umum oleh teman sebaya secara tajam, seberapa kuat dorongan instingtifmu untuk segera mengoreksi, mempertahankan, serta memenangkan kebenaran argumenmu?",
    "reliability": 0.81,
    "options": [
      {
        "id": "s1",
        "text": "Sangat Rendah. Aku cenderung membiarkannya bersuara demi meredakan badai dan menjaga kelangsungan harmoni kolektif.",
        "subtleMeaning": "tingkat kerentanan pasif, mementingkan perdamaian hubungan",
        "weights": {
          "cognitive": { "Fe": 2 },
          "enneagram": { "9": 2, "2": 1 },
          "attitudinalPsyche": { "L_flexibility": 2, "E_flexibility": 2 },
          "conflict": { "accommodating": 2 },
          "stress": { "fawn": 2 }
        }
      },
      {
        "id": "s2",
        "text": "Rendah. Aku mendengarkan argumennya dengan hati-hati dan mungkin mengalah jika ada poin darinya yang tampak logis.",
        "subtleMeaning": "mendengar secara kooperatif, logis terbuka",
        "weights": {
          "cognitive": { "Ti": 1, "Si": 1 },
          "enneagram": { "6": 1 },
          "attitudinalPsyche": { "L_flexibility": 1, "E_insecurity": 1 },
          "conflict": { "compromising": 1 },
          "stress": { "freeze": 1 }
        }
      },
      {
        "id": "s3",
        "text": "Sedang. Aku akan merespons secukupnya berdasarkan fakta mentah di tempat tanpa melibatkan ego sentimentil.",
        "subtleMeaning": "responsif-pragmatis objektif",
        "weights": {
          "cognitive": { "Se": 1, "Te": 1 },
          "enneagram": { "3": 1 },
          "attitudinalPsyche": { "F_confidence": 1 },
          "conflict": { "diplomatic": 1 },
          "stress": { "control": 1 }
        }
      },
      {
        "id": "s4",
        "text": "Tinggi. Aku akan merinci letak ketidakkonsistenan pemikirannya secara sistematis, terperinci, dan jernih.",
        "subtleMeaning": "logis asertif analisis",
        "weights": {
          "cognitive": { "Ti": 2 },
          "enneagram": { "5": 1, "1": 1 },
          "attitudinalPsyche": { "L_confidence": 2 },
          "conflict": { "competing": 1 },
          "stress": { "intellectualize": 2 }
        }
      },
      {
        "id": "s5",
        "text": "Sangat Tinggi. Aku langsung membantah dengan serangan balik yang faktual, lugas, dan tegas tanpa memberi celah kompromi.",
        "subtleMeaning": "konfrontasional-aktif, sangat dominan",
        "weights": {
          "cognitive": { "Se": 2, "Te": 2 },
          "enneagram": { "8": 2, "3": 1 },
          "attitudinalPsyche": { "V_confidence": 2, "F_confidence": 1 },
          "conflict": { "competing": 2 },
          "stress": { "fight": 2 }
        }
      }
    ]
  },
  {
    "id": "q005",
    "kind": "forcedChoice",
    "context": {
      "theme": "pilihan hidup",
      "place": "kafe sepi",
      "relationship": "dengan pasangan",
      "pressureLevel": "crisis",
      "timeOrientation": "future",
      "socialExposure": "private",
      "emotionalCharge": "high"
    },
    "targetSignals": ["moralStyle", "values", "decisionStyle", "tieBreak"],
    "text": "Saat berada di persimpangan keputusan penting masa depan yang sangat krusial, mana nilai batin yang paling mutlak menguasai pertimbanganmu?",
    "reliability": 0.88,
    "options": [
      {
        "id": "a",
        "text": "Kesetiaan terhadap nilai/prinsip batiniah yang sejati (Integritas, Kejujuran, Otentisitas).",
        "subtleMeaning": "berorientasi Fi-dominant, idealis transenden",
        "weights": {
          "cognitive": { "Fi": 2, "Ni": 1 },
          "mbtiAxis": { "I": 1, "F": 2 },
          "enneagram": { "4": 2, "1": 1 },
          "moral": { "purityIntegrityBased": 2, "selfRespectBased": 2 },
          "values": { "truth": 2, "meaning": 2 }
        }
      },
      {
        "id": "b",
        "text": "Keselamatan, kegunaan konkret, serta harmoni bersama yang terjamin di hidup nyata (Kemanfaatan, Keamanan).",
        "subtleMeaning": "berorientasi Fe/Te/Si, realis-relasional",
        "weights": {
          "cognitive": { "Fe": 1, "Te": 1, "Si": 1 },
          "mbtiAxis": { "E": 1, "S": 1, "J": 1 },
          "enneagram": { "6": 2, "2": 1, "9": 1 },
          "moral": { "careBased": 2, "loyaltyBased": 1 },
          "values": { "safety": 2, "peace": 2 }
        }
      }
    ]
  },
  {
    "id": "q006",
    "kind": "single",
    "context": {
      "theme": "uang",
      "place": "kantor",
      "relationship": "dengan rekan kerja",
      "pressureLevel": "low",
      "timeOrientation": "present",
      "socialExposure": "public",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["RIASEC", "DISC", "workStyle"],
    "text": "Saat merancang proyek kerja kelompok yang santai, bagian peran mana yang paling spontan kau pilih?",
    "reliability": 0.79,
    "options": [
      {
        "id": "a",
        "text": "Menjadi konseptor yang menggambar visi, menyusun ide-ide unik, serta memikirkan arah estetika jangka panjang.",
        "subtleMeaning": "Artistic / Investigative, Kreatif, Visi",
        "weights": {
          "riasec": { "artistic": 2, "investigative": 1 },
          "disc": { "I": 1 },
          "work": { "creative": 2 },
          "learning": { "conceptual": 2 }
        }
      },
      {
        "id": "b",
        "text": "Menjadi koordinator yang memetakan jadwal, detail anggaran, pembagian beban tugas terstruktur, serta compliance.",
        "subtleMeaning": "Conventional, Compliance, Terstruktur",
        "weights": {
          "riasec": { "conventional": 2 },
          "disc": { "C": 2 },
          "work": { "structured": 2 },
          "learning": { "structured": 2 }
        }
      },
      {
        "id": "c",
        "text": "Menjadi motivator yang mencairkan suasana, merekrut keterlibatan orang, serta membawakan presentasi meyakinkan.",
        "subtleMeaning": "Enterprising, Influence, Dinamis",
        "weights": {
          "riasec": { "enterprising": 2, "social": 1 },
          "disc": { "I": 2 },
          "work": { "leadership": 1, "fastPaced": 1 },
          "learning": { "social": 2 }
        }
      },
      {
        "id": "d",
        "text": "Menjadi pelaksana teknis di lapangan yang mengeksekusi langsung hal-hal praktis secara presisi dan andal.",
        "subtleMeaning": "Realistic / Social, Steadiness, Praktis",
        "weights": {
          "riasec": { "realistic": 2, "social": 1 },
          "disc": { "S": 2 },
          "work": { "practical": 2, "support": 1 },
          "learning": { "handsOn": 2 }
        }
      }
    ]
  },
  {
    "id": "q007",
    "kind": "single",
    "context": {
      "theme": "konflik",
      "place": "jalan malam",
      "relationship": "dengan rekan kerja",
      "pressureLevel": "high",
      "timeOrientation": "present",
      "socialExposure": "public",
      "emotionalCharge": "high"
    },
    "targetSignals": ["stressResponse", "defense", "relationship"],
    "text": "Ketika terjadi konflik interpersonal yang memicu ledakan emosi hebat saat di jalan malam, apa pola pertahanan psikologis utamamu?",
    "reliability": 0.83,
    "options": [
      {
        "id": "a",
        "text": "Membeku (Freeze) serta enggan menanggapi apa pun secara langsung, sementara pikiran mengulang kejadian berantai (Rumination).",
        "subtleMeaning": "respons stres freeze dengan rumination intens",
        "weights": {
          "stress": { "freeze": 2, "isolate": 1 },
          "defense": { "rumination": 2, "withdrawal": 1 },
          "relationship": { "silentMonitoring": 2, "withdrawalWhenHurt": 1 }
        }
      },
      {
        "id": "b",
        "text": "Mencoba menenangkan lawan bicara secara berlebihan (Fawn / People-pleasing) demi mengamankan keadaan agar tidak semakin pecah.",
        "subtleMeaning": "respons stres fawn dengan people pleasing",
        "weights": {
          "stress": { "fawn": 2 },
          "defense": { "peoplePleasing": 2 },
          "relationship": { "reassuranceSeeking": 2, "anxiousLeaning": 1 }
        }
      },
      {
        "id": "c",
        "text": "Secara otomatis mereduksikan kemarahan menjadi analisis struktural yang sangat dingin dan tidak terpancing ego (Intellectualization).",
        "subtleMeaning": "respons stres intellectualize dengan detasemen kognitif",
        "weights": {
          "stress": { "intellectualize": 2 },
          "defense": { "intellectualization": 2 },
          "relationship": { "avoidantLeaning": 2 }
        }
      },
      {
        "id": "d",
        "text": "Melawan balik secara langsung (Fight), memasang batas tegas, serta menguasai alur kendali di hadapan mereka (Control).",
        "subtleMeaning": "respons stres fight dengan kontrol otonomi",
        "weights": {
          "stress": { "fight": 2 },
          "defense": { "control": 2 },
          "relationship": { "autonomyProtection": 2 }
        }
      }
    ]
  },
  {
    "id": "q008",
    "kind": "twoLayer",
    "context": {
      "theme": "nostalgia",
      "place": "ruang kelas",
      "relationship": "dengan teman baru",
      "pressureLevel": "low",
      "timeOrientation": "past",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["bigFive", "hexaco", "evidence"],
    "text": "Saat mengenang masa kecil bersama sekelompok kenalan baru, bagaimana caramu menceritakan dirimu yang sebenarnya?",
    "reliability": 0.8,
    "options": [
      {
        "id": "a",
        "text": "Aku bercerita dengan sangat apa adanya, mengekspos kejujuran murni walau rentan, tanpa polesan manipulasi citra.",
        "subtleMeaning": "Honesty-Humility tinggi, keaslian tanpa pretensi",
        "weights": {
          "hexaco": { "honestyHumility": 2 },
          "bigFive": { "agreeableness": 1 },
          "evidence": { "validationSeeking": -1, "personalValueFiltering": 1 }
        }
      },
      {
        "id": "b",
        "text": "Aku membagikan imajinasi kreatif, ide-ide filosofis, dan spekulasi abstrak tentang memori masa kecil.",
        "subtleMeaning": "Openness tinggi, imajinasi konseptual",
        "weights": {
          "bigFive": { "openness": 2 },
          "hexaco": { "openness": 2 },
          "evidence": { "possibilitySeeking": 1, "patternReading": 1 }
        }
      },
      {
        "id": "c",
        "text": "Aku menjadi pusat kehangatan dalam kelompok, memancing tawa, serta sangat bersemangat menceritakan interaksi sosial.",
        "subtleMeaning": "Extraversion tinggi, ekspresif interpersonal",
        "weights": {
          "bigFive": { "extraversion": 2 },
          "hexaco": { "extraversion": 2 },
          "evidence": { "socialHarmonyMonitoring": 1, "emotionalExpression": 1 }
        }
      },
      {
        "id": "d",
        "text": "Aku lebih suka mendengar diam-diam, menyimpan memoriku erat dalam hati untuk menghindari sorotan berlebihan.",
        "subtleMeaning": "Extraversion rendah / introver intim",
        "weights": {
          "bigFive": { "extraversion": -1, "neuroticism": 1 },
          "hexaco": { "extraversion": -1 },
          "evidence": { "observeFirst": 2, "silentMonitoring": 1 }
        }
      }
    ]
  },
  {
    "id": "q009",
    "kind": "ranking",
    "context": {
      "theme": "pilihan hidup",
      "place": "rumah teman",
      "relationship": "dengan orang yang pasif-agresif",
      "pressureLevel": "medium",
      "timeOrientation": "future",
      "socialExposure": "private",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["moralStyle", "values", "decisionStyle"],
    "text": "Ketika menghadapi orang dekat yang bersikap pasif-agresif serta menyindir langkah hidupmu, urutkan fokus respons pertamamu!",
    "reliability": 0.84,
    "options": [
      {
        "id": "a",
        "text": "Menatap motif esensial di balik sindiran tersebut untuk memahami ketidakamanan batin mereka (Memahami / Empati).",
        "subtleMeaning": "Investigative-Relasional",
        "weights": {
          "values": { "understanding": 2, "peace": 1 },
          "decision": { "reflective": 2 },
          "moral": { "careBased": 2 }
        }
      },
      {
        "id": "b",
        "text": "Menegaskan batas tegas secara lugas dan rasional tanpa basa-basi defensif (Harga Diri / Autentisitas).",
        "subtleMeaning": "Asertif-Batas Tegas",
        "weights": {
          "values": { "respect": 2, "truth": 1 },
          "decision": { "decisive": 2 },
          "moral": { "selfRespectBased": 2 }
        }
      },
      {
        "id": "c",
        "text": "Menguji landasan logika argumennya yang tidak konsisten agar dia menyadari kekeliruannya secara objektif (Logika / Kebenaran).",
        "subtleMeaning": "Analitis-Dialektis",
        "weights": {
          "values": { "truth": 2, "understanding": 1 },
          "decision": { "analytical": 2 },
          "moral": { "truthBased": 2 }
        }
      },
      {
        "id": "d",
        "text": "Mengalihkan pokok bahasan secara halus dan humoris demi meredakan gejolak di ruangan (Fleksibilitas / Keharmonisan).",
        "subtleMeaning": "Diplomatis-Adaptif",
        "weights": {
          "values": { "peace": 2, "freedom": 1 },
          "decision": { "adaptive": 2 },
          "moral": { "freedomBased": 2 }
        }
      }
    ]
  },
  {
    "id": "q010",
    "kind": "single",
    "context": {
      "theme": "crush",
      "place": "tempat ibadah",
      "relationship": "dengan crush",
      "pressureLevel": "crisis",
      "timeOrientation": "present",
      "socialExposure": "public",
      "emotionalCharge": "high"
    },
    "targetSignals": ["instinctualStacking", "survival", "intensity"],
    "text": "Saat berdekatan secara intens dengan seseorang yang sangat menarik minat batinmu di lingkungan yang menuntut kepantasan sosial tinggi, apa yang paling otomatis menyita fokus energimu?",
    "reliability": 0.81,
    "options": [
      {
        "id": "a",
        "text": "Koneksi batin, getaran magnetik, serta penyatuan tatap mata murni satu-lawan-satu secara intim (Sexual / Intensity).",
        "subtleMeaning": "sx-dominant, mengabaikan struktur luar demi energi intim",
        "weights": {
          "instinct": { "sx": 4, "sp": -1 },
          "values": { "love": 2, "excitement": 1 },
          "evidence": { "intimacySeeking": 2, "intensitySeeking": 2 }
        }
      },
      {
        "id": "b",
        "text": "Membaca etika sosial, peran kelompok, keserasian bauran kolektif, serta tempatku di mata publik (Social / Belonging).",
        "subtleMeaning": "so-dominant, peka pada signifikansi posisi sosial",
        "weights": {
          "instinct": { "so": 4, "sx": -1 },
          "values": { "connection": 2, "respect": 1 },
          "evidence": { "socialHarmonyMonitoring": 2, "statusAwareness": 2 }
        }
      },
      {
        "id": "c",
        "text": "Menjaga kenyamanan fisikku, mengontrol kecanggungan tubuh, serta memastikan kondisi batasku aman terkendali (Self-preservation).",
        "subtleMeaning": "sp-dominant, mengarahkan energi ke pertahanan fisik & kenyamanan otonom",
        "weights": {
          "instinct": { "sp": 4, "so": -1 },
          "values": { "safety": 2, "comfort": 1 },
          "evidence": { "bodyAwareness": 2, "riskAvoidance": 2 }
        }
      }
    ]
  },
  {
    "id": "q011",
    "kind": "scale",
    "context": {
      "theme": "pilihan hidup",
      "place": "kafe sepi",
      "relationship": "dengan atasan",
      "pressureLevel": "medium",
      "timeOrientation": "future",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["attitudinalPsyche", "confidence", "flexibility", "insecurity", "indifference"],
    "text": "Saat atasan menyarankankan rancangan target yang berbeda jauh dengan kemandirian hidupmu, seberapa tinggi derajat toleransimu untuk menyelaraskan diri dengan arahan eksternalnya?",
    "reliability": 0.77,
    "options": [
      {
        "id": "s1",
        "text": "Hampir nol. Aku sulit mengkhianati arah orisinal batiniahku meskipun harus menghadapi sanksi ketidaknyamanan relasi.",
        "subtleMeaning": "vanguard otonom yang kaku",
        "weights": {
          "cognitive": { "Fi": 2 },
          "enneagram": { "4": 2, "8": 1 },
          "attitudinalPsyche": { "V_confidence": 2, "E_confidence": 1 },
          "decision": { "decisive": 2 }
        }
      },
      {
        "id": "s2",
        "text": "Rendah. Aku akan menyimpan kritikku di dalam serta menolak secara sistematis dengan argumen logis pelan-pelan.",
        "subtleMeaning": "penolakan sistematis-reflektif",
        "weights": {
          "cognitive": { "Ti": 1 },
          "enneagram": { "5": 1 },
          "attitudinalPsyche": { "L_confidence": 1, "V_flexibility": 1 },
          "decision": { "analytical": 1 }
        }
      },
      {
        "id": "s3",
        "text": "Sedang. Aku menimbang untung-rugi secara objektif dan mengikuti jika sebanding dengan keuntungan jangka pendek.",
        "subtleMeaning": "fleksibilitas berdasarkan perhitungan kegunaan",
        "weights": {
          "cognitive": { "Te": 1 },
          "enneagram": { "3": 1 },
          "attitudinalPsyche": { "F_confidence": 1 },
          "decision": { "pragmatic": 1 }
        }
      },
      {
        "id": "s4",
        "text": "Tinggi. Aku mencoba memahami maksudnya serta menyesuaikan targetku agar selaras dengan cita-cita bersama kelompok.",
        "subtleMeaning": "kooperatif interdependen",
        "weights": {
          "cognitive": { "Fe": 1 },
          "enneagram": { "6": 1, "2": 1 },
          "attitudinalPsyche": { "E_flexibility": 1, "V_flexibility": 1 },
          "decision": { "relational": 1 }
        }
      },
      {
        "id": "s5",
        "text": "Sangat Tinggi. Aku secara tulus mempercayakan arah kinerjaku sepenuhnya pada kematangan dan visinya yang lebih tinggi.",
        "subtleMeaning": "interdependensi total eksternal",
        "weights": {
          "cognitive": { "Fe": 2, "Si": 1 },
          "enneagram": { "9": 2, "6": 1 },
          "attitudinalPsyche": { "V_flexibility": 2 },
          "decision": { "adaptive": 2 }
        }
      }
    ]
  },
  {
    "id": "q012",
    "kind": "twoLayer",
    "context": {
      "theme": "keluarga",
      "place": "rumah lama",
      "relationship": "dengan saudara",
      "pressureLevel": "low",
      "timeOrientation": "past",
      "socialExposure": "private",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["cognitiveFunctions", "stackRole", "evidence", "stress"],
    "text": "Saat berada di rumah lama merapikan barang bersejarah bersama saudara, apa respons luar dan batinmu yang mengemuka?",
    "reliability": 0.81,
    "options": [
      {
        "id": "a",
        "text": "Secara luar aku asyik menceritakan analisis masa lalu (Si-Fe), namun di dalam aku terhubung dalam duka cita/idealisasi sentimental (Fi-Ni).",
        "subtleMeaning": "socially warm, inside deeply nostalgic and romanticized",
        "weights": {
          "cognitive": { "Si": 2, "Fe": 1, "Fi": 1 },
          "enneagram": { "4": 2, "6": 1 },
          "evidence": { "memoryReferencing": 2, "personalValueFiltering": 1 }
        }
      },
      {
        "id": "b",
        "text": "Secara luar aku sibuk merancang renovasi praktis fisik barang (Se-Te), sedangkan di batin aku berjarak menganalisis sistem kegunannya (Ti-Ni).",
        "subtleMeaning": "action-focused outside, analytic-detached inside",
        "weights": {
          "cognitive": { "Se": 2, "Te": 1, "Ti": 1 },
          "enneagram": { "8": 1, "5": 1 },
          "evidence": { "sensoryImmediacy": 2, "internalLogicChecking": 1 }
        }
      },
      {
        "id": "c",
        "text": "Secara luar aku asyik menawarkan ide pembetulan dekorasi eksperimental (Ne-Fi), tapi di dalam menumpuk kecemasan atas perubahan ketidakpastian (Si-Fe).",
        "subtleMeaning": "exuberant & non-conformist outside, anxious-compliance inside",
        "weights": {
          "cognitive": { "Ne": 2, "Fi": 1, "Si": 1 },
          "enneagram": { "7": 2, "6": 1 },
          "evidence": { "possibilitySeeking": 2, "memoryReferencing": 1 }
        }
      },
      {
        "id": "d",
        "text": "Secara luar aku diam tenang membaca takdir/makna peninggalan itu (Ni-Fe), tapi di dalam batin berseteru ingin membongkar detail kearsipan teratur (Te-Ti).",
        "subtleMeaning": "insightful outside, strict organizer inside",
        "weights": {
          "cognitive": { "Ni": 2, "Fe": 1, "Te": 1 },
          "enneagram": { "1": 2, "5": 1 },
          "evidence": { "patternReading": 2, "externalEfficiencySeeking": 1 }
        }
      }
    ]
  },
  {
    "id": "q013",
    "kind": "ranking",
    "context": {
      "theme": "sekolah/kampus",
      "place": "ruang kelas",
      "relationship": "dengan orang yang memuji",
      "pressureLevel": "low",
      "timeOrientation": "present",
      "socialExposure": "public",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["RIASEC", "DISC", "values"],
    "text": "Di hadapan sanjungan publik saat memenangkan kompetisi akademik di kampus, urutkan tiga dorongan batin terkuat yang kau rasakan!",
    "reliability": 0.82,
    "options": [
      {
        "id": "a",
        "text": "Keinginan untuk terus menggali esensi ilmu, mempelajari topik baru yang lebih sulit, serta memperdalam keahlian (Investigative / Skill).",
        "subtleMeaning": "gaya motivasi kompetensi batin",
        "weights": {
          "riasec": { "investigative": 2 },
          "values": { "truth": 1, "skill": 2 },
          "disc": { "C": 1 }
        }
      },
      {
        "id": "b",
        "text": "Keinginan untuk memanfaatkan panggung ini demi memprakarsai proyek besar baru, memimpin tim, serta memperluas pengaruh (Enterprising / Impact).",
        "subtleMeaning": "gaya motivasi ekspansif kepemimpinan",
        "weights": {
          "riasec": { "enterprising": 2 },
          "values": { "success": 2, "impact": 1 },
          "disc": { "D": 2 }
        }
      },
      {
        "id": "c",
        "text": "Keinginan untuk merayakan keberhasilan ini dalam kehangatan relasi akrab, mementor orang lain, serta berbagai kegembiraan (Social / Connection).",
        "subtleMeaning": "gaya motivasi relasional distributif",
        "weights": {
          "riasec": { "social": 2 },
          "values": { "connection": 2, "love": 1 },
          "disc": { "I": 2 }
        }
      },
      {
        "id": "d",
        "text": "Keinginan untuk menyimpan apresiasi ini diam-diam serta melindungi ketenangan hidupku dari sorotan publisitas berlebih (Realistic / Peace).",
        "subtleMeaning": "gaya motivasi introspektif protektif",
        "weights": {
          "riasec": { "realistic": 2 },
          "values": { "peace": 2, "safety": 1 },
          "disc": { "S": 1 }
        }
      }
    ]
  },
  {
    "id": "q014",
    "kind": "forcedChoice",
    "context": {
      "theme": "sekolah/kampus",
      "place": "kafe sepi",
      "relationship": "dengan crush",
      "pressureLevel": "medium",
      "timeOrientation": "present",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "high"
    },
    "targetSignals": ["moralStyle", "values", "decisionStyle", "tieBreak"],
    "text": "Saat crush membagikan rahasia pelik yang menunjukkan dia telah berbuat curang di kampus, mana yang paling menggambarkan jalan batinmu?",
    "reliability": 0.89,
    "options": [
      {
        "id": "a",
        "text": "Menerima pengakuannya serta berdiri melindunginya secara mutlak karena jalinan perasaan kami lebih berharga dibanding aturan umum (Moral Kepedulian / Loyalitas).",
        "subtleMeaning": "moral emosional relasional",
        "weights": {
          "cognitive": { "Fe": 1, "Fi": 1 },
          "enneagram": { "2": 2, "9": 1 },
          "moral": { "careBased": 3, "loyaltyBased": 3 },
          "values": { "love": 2, "connection": 2 }
        }
      },
      {
        "id": "b",
        "text": "Menunjukkan bahwa kecurangan itu salah secara prinsip serta berdiskusi jernih agar dia bersedia meralat tindakannya secara terhormat (Moral Kebenaran / Keadilan).",
        "subtleMeaning": "moral kebenaran obyektif",
        "weights": {
          "cognitive": { "Te": 1, "Fi": 1 },
          "enneagram": { "1": 3, "5": 1 },
          "moral": { "truthBased": 3, "justiceBased": 3, "purityIntegrityBased": 2 },
          "values": { "truth": 3, "respect": 1 }
        }
      }
    ]
  },
  {
    "id": "q015",
    "kind": "single",
    "context": {
      "theme": "konflik",
      "place": "kantor",
      "relationship": "dengan orang yang pasif-agresif",
      "pressureLevel": "crisis",
      "timeOrientation": "present",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "high"
    },
    "targetSignals": ["stressResponse", "defense", "relationship"],
    "text": "Dalam perang dingin pasif-agresif di kantor tempat kau harus bertahan seharian, apa strategi adaptif yang paling menunjukkan kepribadianmu?",
    "reliability": 0.84,
    "options": [
      {
        "id": "a",
        "text": "Secara mental memisahkan diri sepenuhnya dari situasi kafe/kantor tersebut (Withdrawal / Isolate), tenggelam dalam konsentrasi kerja mendalam.",
        "subtleMeaning": "detasemen mental isolatif",
        "weights": {
          "stress": { "isolate": 3 },
          "defense": { "withdrawal": 2, "intellectualization": 1 },
          "relationship": { "avoidantLeaning": 2, "withdrawalWhenHurt": 2 }
        }
      },
      {
        "id": "b",
        "text": "Membangun pertahanan lewat ketelitian kerja yang sangat sempurna (Perfectionism / Control) agar tidak ada celah sekecil pun bagi mereka untuk mengkritik.",
        "subtleMeaning": "pertahanan asertif-kompoten",
        "weights": {
          "stress": { "control": 2 },
          "defense": { "perfectionism": 3, "control": 2 },
          "relationship": { "autonomyProtection": 2 }
        }
      },
      {
        "id": "c",
        "text": "Menguji kelicikan mereka lewat sindiran intelektual yang tajam dan tak terbantahkan (Humor Deflection), menggunakan senyuman sinis.",
        "subtleMeaning": "ekspresi agresi rasional-komparatif",
        "weights": {
          "stress": { "fight": 2 },
          "defense": { "humorDeflection": 2, "devaluation": 1 },
          "relationship": { "emotionalTesting": 2 }
        }
      },
      {
        "id": "d",
        "text": "Berusha keras bersikap ekstra manis dan membantu kebutuhan mereka (People-pleasing) demi mengikis permusuhannya perlahan.",
        "subtleMeaning": "pembasmi konflik lewat penundukan ego",
        "weights": {
          "stress": { "fawn": 3 },
          "defense": { "peoplePleasing": 2, "suppression": 2 },
          "relationship": { "reassuranceSeeking": 2, "overExplaining": 2 }
        }
      }
    ]
  },
  {
    "id": "q016",
    "kind": "twoLayer",
    "context": {
      "theme": "pilihan hidup",
      "place": "kafe sepi",
      "relationship": "dengan orang yang memuji",
      "pressureLevel": "medium",
      "timeOrientation": "future",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["cognitiveFunctions", "stackRole", "evidence", "contextSpread"],
    "text": "Saat seseorang yang kau hormati memuji habis-habisan visi masa depanmu dalam percakapan intim, apa dualitas batin yang berjalan?",
    "reliability": 0.81,
    "options": [
      {
        "id": "a",
        "text": "Aku tersenyum ramah dan berbagi kemungkinan visioner (Ne-Fe), namun di batin bimbang apakah aku sungguh bernilai atau hanya larping (Fi-Insecurity).",
        "subtleMeaning": "eksternal adaptif, internal insecure identitas",
        "weights": {
          "cognitive": { "Ne": 2, "Fe": 1, "Fi": 1 },
          "enneagram": { "4": 2, "2": 1 },
          "evidence": { "possibilitySeeking": 2, "validationSeeking": 2 }
        }
      },
      {
        "id": "b",
        "text": "Aku memaparkan rencana aksi terarah berbasis bukti andal (Te-Si), tetapi batin terdalam menganalisis orisinalitas argumen (Ti-Confidence).",
        "subtleMeaning": "eksternal struktural, internal analitis mandiri",
        "weights": {
          "cognitive": { "Te": 2, "Si": 1, "Ti": 1 },
          "enneagram": { "1": 1, "5": 1 },
          "evidence": { "externalEfficiencySeeking": 2, "internalLogicChecking": 1 }
        }
      },
      {
        "id": "c",
        "text": "Aku terdiam membaca kedalaman makna di balik kata-katanya (Ni-Fe), batin bersiap melindungi ruang intimku dari sorotan berlebih (Fi-Protection).",
        "subtleMeaning": "eksternal empatik-tenang, internal otonom protektif",
        "weights": {
          "cognitive": { "Ni": 2, "Fe": 1, "Fi": 1 },
          "enneagram": { "9": 1, "5": 1 },
          "evidence": { "patternReading": 2, "autonomyProtection": 2 }
        }
      },
      {
        "id": "d",
        "text": "Aku menanggapi dengan energi dinamis yang menguasai ruang saat itu (Se-Te), sementara di dalam mendaftarkan detail kegagalan masa lalu (Si-Insecurity).",
        "subtleMeaning": "eksternal berani, internal peka memori membandingkan",
        "weights": {
          "cognitive": { "Se": 2, "Te": 1, "Si": 1 },
          "enneagram": { "8": 1, "6": 1 },
          "evidence": { "sensoryImmediacy": 2, "pastComparison": 1 }
        }
      }
    ]
  },
  {
    "id": "q017",
    "kind": "ranking",
    "context": {
      "theme": "identitas diri",
      "place": "kamar pribadi",
      "relationship": "dengan saudara",
      "pressureLevel": "crisis",
      "timeOrientation": "present",
      "socialExposure": "private",
      "emotionalCharge": "high"
    },
    "targetSignals": ["moralStyle", "values", "decisionStyle"],
    "text": "Di kamar pribadi saat menghadapi keretakan identitas/krisis hidup yang parah, urutkan pilar sandaran utama batinmu!",
    "reliability": 0.86,
    "options": [
      {
        "id": "a",
        "text": "Keharusan untuk jujur murni pada nurani pribadiku, tak peduli dunia runtuh (Intepretasi Fi / Kebenaran Batin).",
        "subtleMeaning": "Fi-dominant, etika subyektif murni",
        "weights": {
          "moral": { "purityIntegrityBased": 3, "selfRespectBased": 2 },
          "values": { "truth": 2, "meaning": 2 },
          "decision": { "intuitive": 2 }
        }
      },
      {
        "id": "b",
        "text": "Keharusan untuk memetakan arah aksi konkret demi memulihkan kestabilan fisik dan finansial (Interpretasi Te / Kendali Nyata).",
        "subtleMeaning": "Te-driven, fungsionalitas bertahan hidup",
        "weights": {
          "moral": { "outcomeBased": 3 },
          "values": { "safety": 2, "control": 2 },
          "decision": { "pragmatic": 2 }
        }
      },
      {
        "id": "c",
        "text": "Keharusan untuk menganalisis kerangka sebab-akibat krisis ini secara logis tanpa distorsi bias emosi (Interpretasi Ti / Pemahaman Jernih).",
        "subtleMeaning": "Ti-driven, detasemen kognitif analisis",
        "weights": {
          "moral": { "truthBased": 3 },
          "values": { "understanding": 3, "truth": 1 },
          "decision": { "analytical": 2 }
        }
      },
      {
        "id": "d",
        "text": "Keharusan untuk tetap terhubung erat dengan sistem sosial, meminta dukungan intim, atau merawat orang lain (Interpretasi Fe / Cinta Kasih).",
        "subtleMeaning": "Fe-driven, keterikatan relasional protektif",
        "weights": {
          "moral": { "careBased": 3, "loyaltyBased": 1 },
          "values": { "love": 2, "connection": 2 },
          "decision": { "relational": 2 }
        }
      }
    ]
  },
  {
    "id": "q018",
    "kind": "scale",
    "context": {
      "theme": "pilihan hidup",
      "place": "kafe sepi",
      "relationship": "dengan orang yang dominan",
      "pressureLevel": "medium",
      "timeOrientation": "future",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["attitudinalPsyche", "confidence", "flexibility", "insecurity", "indifference"],
    "text": "Saat dengan orang yang dominan menyentuh soal keinginan pribadimu di kafe sepi, seberapa kuat kau merasa perlu merespons, menjelaskan, atau melindungi posisimu?",
    "reliability": 0.76,
    "options": [
      {
        "id": "s1",
        "text": "Hampir tidak menggambarkan aku; biasanya ini bukan pusat perhatianku.",
        "subtleMeaning": "Sangat rendah, pasrah pada keadaan atau apatis",
        "weights": {
          "cognitive": { "Si": 1, "Fe": 1 },
          "mbtiAxis": { "I": 1, "F": 1 },
          "enneagram": { "9": 2 },
          "attitudinalPsyche": { "V_insecurity": 1, "V_flexibility": 1, "F_indifference": 1 },
          "conflict": { "accommodating": 2 }
        }
      },
      {
        "id": "s2",
        "text": "Sedikit menggambarkan aku, terutama kalau situasinya dekat dan penting.",
        "subtleMeaning": "Responsif jika menyentuh integritas keamanan pribadi",
        "weights": {
          "cognitive": { "Ti": 1, "Fi": 1 },
          "enneagram": { "6": 1 },
          "attitudinalPsyche": { "V_insecurity": 1, "L_flexibility": 1 },
          "conflict": { "compromising": 1 }
        }
      },
      {
        "id": "s3",
        "text": "Kadang iya, kadang tidak; tergantung siapa yang terlibat dan tekanannya seberapa besar.",
        "subtleMeaning": "Toleransi kondisional relasional",
        "weights": {
          "cognitive": { "Te": 1, "Fe": 1 },
          "enneagram": { "3": 1 },
          "attitudinalPsyche": { "F_flexibility": 1, "E_flexibility": 1 },
          "conflict": { "diplomatic": 1 }
        }
      },
      {
        "id": "s4",
        "text": "Cukup sering menggambarkan aku, walau tidak selalu terlihat dari luar.",
        "subtleMeaning": "Proteksi internal asertif",
        "weights": {
          "cognitive": { "Fi": 2 },
          "enneagram": { "4": 2 },
          "attitudinalPsyche": { "E_confidence": 2, "L_confidence": 1 },
          "conflict": { "competing": 1 }
        }
      },
      {
        "id": "s5",
        "text": "Sangat menggambarkan aku; ini sering terasa otomatis bahkan sebelum kupikirkan.",
        "subtleMeaning": "Asertif dominan defensif konfrontasional",
        "weights": {
          "cognitive": { "Se": 2, "Te": 2 },
          "enneagram": { "8": 2 },
          "attitudinalPsyche": { "V_confidence": 2, "F_confidence": 1 },
          "conflict": { "competing": 2 }
        }
      }
    ]
  },
  {
    "id": "q019",
    "kind": "twoLayer",
    "context": {
      "theme": "rasa bersalah",
      "place": "tempat ibadah",
      "relationship": "dengan orang yang membuat insecure",
      "pressureLevel": "crisis",
      "timeOrientation": "past",
      "socialExposure": "public",
      "emotionalCharge": "high"
    },
    "targetSignals": ["relationship", "stress", "defense", "primaryHiddenContradiction"],
    "text": "Saat dilanda rasa bersalah yang dipicu oleh teguran orang yang membuatmu insecure di depan umum, apa respons ganda yang terjadi?",
    "reliability": 0.8,
    "options": [
      {
        "id": "a",
        "text": "Di luar aku membela diri secara logis agar terlihat tegar (Te/Ti), tetapi di dalam aku hancur meragukan seluruh kelayakanku (Fi-Insecurity/Self-Blame).",
        "subtleMeaning": "pola kontradiksi primer - topeng logis, internal hancur",
        "weights": {
          "cognitive": { "Te": 2, "Fi": 1 },
          "stress": { "collapse": 2, "perform": 1 },
          "defense": { "rationalization": 2, "selfBlame": 2 },
          "relationship": { "silentMonitoring": 2, "anxiousLeaning": 2 }
        }
      },
      {
        "id": "b",
        "text": "Di luar aku meminta maaf seolah menerima kesalahanku (Fe-Fawn), namun di dalam aku memendam amarah ingin membalas mereka (Fi/Se-Anger).",
        "subtleMeaning": "pola kontradiksi primer - topeng penurut, batin menolak",
        "weights": {
          "cognitive": { "Fe": 2, "Fi": 1, "Se": 1 },
          "stress": { "fawn": 2, "fight": 1 },
          "defense": { "peoplePleasing": 2, "suppression": 2 },
          "relationship": { "emotionalTesting": 2, "withdrawalWhenHurt": 2 }
        }
      },
      {
        "id": "c",
        "text": "Di luar aku bersikap dingin tak peduli seakan itu bukan masalah (Indifference), but di dalam pikiranku panik memikirkan skenario bahaya (Six-Monitoring).",
        "subtleMeaning": "pola kontradiksi primer - topeng cuek, batin cemas",
        "weights": {
          "cognitive": { "Ti": 1, "Ni": 1, "Si": 1 },
          "stress": { "freeze": 2, "control": 1 },
          "defense": { "monitoring": 2, "rumination": 2 },
          "relationship": { "silentMonitoring": 2, "anxiousLeaning": 1 }
        }
      },
      {
        "id": "d",
        "text": "Di luar aku mengalihkan pembicaraan dengan humor riang (Sanguine), tapi di dalam menimbun luka karena tidak merasa dipahami sejati (Four-Withdrawal).",
        "subtleMeaning": "pola kontradiksi primer - topeng ceria, batin terluka",
        "weights": {
          "cognitive": { "Ne": 2, "Fi": 1 },
          "stress": { "flight": 2, "numb": 1 },
          "defense": { "humorDeflection": 2, "withdrawal": 2 },
          "relationship": { "withdrawalWhenHurt": 2 }
        }
      }
    ]
  },
  {
    "id": "q020",
    "kind": "forcedChoice",
    "context": {
      "theme": "pilihan hidup",
      "place": "ruang kelas",
      "relationship": "dengan orang yang lebih muda",
      "pressureLevel": "medium",
      "timeOrientation": "future",
      "socialExposure": "public",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["moralStyle", "values", "decisionStyle", "tieBreak"],
    "text": "Ketika kau harus mewariskan prinsip kepemimpinan kepada generasi yang lebih muda, mana filosofi yang paling mendesak kau tekankan?",
    "reliability": 0.88,
    "options": [
      {
        "id": "a",
        "text": "Menjaga kejujuran logika, pemisahan bias subyektif, serta kebenaran absolut yang kokoh (Kebenaran / Keadilan).",
        "subtleMeaning": "Ti / Te / 1 / 5 style",
        "weights": {
          "cognitive": { "Ti": 2, "Te": 1 },
          "moral": { "truthBased": 3, "justiceBased": 3 },
          "values": { "truth": 3, "understanding": 2 },
          "decision": { "analytical": 2 }
        }
      },
      {
        "id": "b",
        "text": "Menjaga hubungan erat, saling asuh, kedamaian hati, serta kebahagiaan sesama (Kepedulian / Kedamaian).",
        "subtleMeaning": "Fe / Fi / 9 / 2 style",
        "weights": {
          "cognitive": { "Fi": 1, "Fe": 2 },
          "moral": { "careBased": 3, "ruleBased": -1 },
          "values": { "peace": 3, "love": 2, "connection": 2 },
          "decision": { "relational": 2 }
        }
      }
    ]
  },
  {
    "id": "q021",
    "kind": "single",
    "context": {
      "theme": "keluarga",
      "place": "kamar pribadi",
      "relationship": "dengan ayah",
      "pressureLevel": "low",
      "timeOrientation": "present",
      "socialExposure": "private",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["RIASEC", "DISC", "workStyle"],
    "text": "Dalam ketenangan kamar pribadi di hari libur, apa cara terbaik bagi batinmu untuk memulihkan energi (recharge)?",
    "reliability": 0.8,
    "options": [
      {
        "id": "a",
        "text": "Membaca teori konseptual, artikel teoretis, atau menonton sains/analisis mendalam yang menantang pemikiran (Investigative / Deep Focus).",
        "subtleMeaning": "pemulihan kognitif dalam",
        "weights": {
          "riasec": { "investigative": 2 },
          "disc": { "C": 2 },
          "work": { "deepFocus": 2 },
          "learning": { "conceptual": 2 }
        }
      },
      {
        "id": "b",
        "text": "Menulis jurnal, menggambar, mengaransemen musik, atau merancang ekspresi artistik bebas (Artistic / Creative).",
        "subtleMeaning": "pemulihan emosional ekspresif",
        "weights": {
          "riasec": { "artistic": 2 },
          "disc": { "I": 1 },
          "work": { "creative": 2 },
          "learning": { "reflective": 1 }
        }
      },
      {
        "id": "c",
        "text": "Melakukan hobi rakitan fisik, berkebun, merapikan perkakas, atau olahraga taktis langsung (Realistic / Hands-On).",
        "subtleMeaning": "pemulihan sensorik motorik",
        "weights": {
          "riasec": { "realistic": 2 },
          "disc": { "S": 1 },
          "work": { "practical": 2 },
          "learning": { "handsOn": 2 }
        }
      },
      {
        "id": "d",
        "text": "Berkomunikasi akrab secara virtual dengan sahabat dekat untuk saling menumpahkan curhat hati (Social / Support).",
        "subtleMeaning": "pemulihan relasional emosional",
        "weights": {
          "riasec": { "social": 2 },
          "disc": { "I": 2 },
          "work": { "support": 2, "collaborative": 1 },
          "learning": { "social": 2 }
        }
      }
    ]
  },
  {
    "id": "q022",
    "kind": "scale",
    "context": {
      "theme": "pilihan hidup",
      "place": "kafe sepi",
      "relationship": "dengan teman baru",
      "pressureLevel": "medium",
      "timeOrientation": "present",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["attitudinalPsyche", "confidence", "flexibility", "insecurity", "indifference"],
    "text": "Saat dengan teman baru menyentuh soal kegagalan masa lalu atau masa depan di kafe sepi, seberapa kuat kau merasa perlu merespons, menjelaskan, atau melindungi posisimu?",
    "reliability": 0.76,
    "options": [
      {
        "id": "s1",
        "text": "Hampir tidak menggambarkan aku; biasanya ini bukan pusat perhatianku.",
        "subtleMeaning": "Sangat rendah, acuh tak acuh pada kegagalan",
        "weights": {
          "cognitive": { "Ne": 1, "Si": -1 },
          "enneagram": { "7": 2 },
          "attitudinalPsyche": { "E_indifference": 1, "L_indifference": 1, "V_indifference": 1 },
          "defense": { "avoidance": 2 }
        }
      },
      {
        "id": "s2",
        "text": "Sedikit menggambarkan aku, terutama kalau situasinya dekat dan penting.",
        "subtleMeaning": "Toleransi yang tenang asal tidak mengecilkan harga diri",
        "weights": {
          "cognitive": { "Ti": 1 },
          "enneagram": { "9": 1 },
          "attitudinalPsyche": { "E_flexibility": 1, "L_flexibility": 1 },
          "defense": { "rationalization": 1 }
        }
      },
      {
        "id": "s3",
        "text": "Kadang iya, kadang tidak; tergantung siapa yang terlibat dan tekanannya seberapa besar.",
        "subtleMeaning": "Respons bersyarat fluktuatif",
        "weights": {
          "cognitive": { "Te": 1, "Fe": 1 },
          "enneagram": { "3": 1 },
          "attitudinalPsyche": { "F_flexibility": 1, "E_flexibility": 1 },
          "defense": { "monitoring": 1 }
        }
      },
      {
        "id": "s4",
        "text": "Cukup sering menggambarkan aku, walau tidak selalu terlihat dari luar.",
        "subtleMeaning": "Sensitif secara internal, menjaga kedalaman rasa bersalah",
        "weights": {
          "cognitive": { "Fi": 2 },
          "enneagram": { "4": 2 },
          "attitudinalPsyche": { "E_insecurity": 2, "L_insecurity": 1 },
          "defense": { "withdrawal": 1 }
        }
      },
      {
        "id": "s5",
        "text": "Sangat menggambarkan aku; ini sering terasa otomatis bahkan sebelum kupikirkan.",
        "subtleMeaning": "Sangat defensif dan sensitif terhadap reputasi",
        "weights": {
          "cognitive": { "Te": 2, "Se": 1 },
          "enneagram": { "3": 2, "1": 1 },
          "attitudinalPsyche": { "V_confidence": 1, "E_insecurity": 2 },
          "defense": { "perfectionism": 2, "control": 1 }
        }
      }
    ]
  },
  {
    "id": "q023",
    "kind": "twoLayer",
    "context": {
      "theme": "organisasi",
      "place": "jalan malam",
      "relationship": "dengan orang yang tidak bisa ditinggalkan",
      "pressureLevel": "high",
      "timeOrientation": "future",
      "socialExposure": "public",
      "emotionalCharge": "high"
    },
    "targetSignals": ["relationship", "stress", "defense", "primaryHiddenContradiction"],
    "text": "Ketika kau merasa lelah secara fisik di tengah malam dalam tugas kepemimpinan organisasi, namun orang yang tidak bisa ditinggalkan bergantung padamu, apa yang terjadi?",
    "reliability": 0.8,
    "options": [
      {
        "id": "a",
        "text": "Aku bersikap kuat mementor dan membimbing mereka tanpa menunjukkan keluhan (Fe-Fawn), walau batin diam-diam menangis lelah menolak ketergantungan ini (Fi-Insecurity/Suppression).",
        "subtleMeaning": "topeng kuat mendampingi, dalam menolak rentan",
        "weights": {
          "cognitive": { "Fe": 2, "Fi": 1 },
          "stress": { "fawn": 2, "collapse": 1 },
          "defense": { "emotionalSuppression": 2, "peoplePleasing": 2 },
          "relationship": { "overExplaining": 1, "reassuranceSeeking": 1 }
        }
      },
      {
        "id": "b",
        "text": "Aku memotong kebutuhan relasi mereka secara dingin dan fokus pada instruksi taktis (Te-Control), walau batin merasa sangat bersalah atas sikap bekuku (Fi-SelfBlame).",
        "subtleMeaning": "topeng dingin instruktif, dalam diliputi rasa bersalah",
        "weights": {
          "cognitive": { "Te": 2, "Fi": 1 },
          "stress": { "control": 2, "numb": 1 },
          "defense": { "control": 2, "selfBlame": 2 },
          "relationship": { "autonomyProtection": 2, "withdrawalWhenHurt": 1 }
        }
      },
      {
        "id": "c",
        "text": "Aku menjauh seketika untuk merenung di tengah kegelapan malam (Ni-Withdrawal), sementara batin merancang teori sebab-akibat sistematis atas krisis ini (Ti-analysisLoop).",
        "subtleMeaning": "topeng menghilang, dalam asyik menganalisis",
        "weights": {
          "cognitive": { "Ni": 2, "Ti": 1 },
          "stress": { "isolate": 2, "intellectualize": 2 },
          "defense": { "withdrawal": 2, "intellectualization": 2 },
          "relationship": { "silentMonitoring": 2, "avoidantLeaning": 2 }
        }
      },
      {
        "id": "d",
        "text": "Aku bersikap masa bodoh dan bercanda melontarkan saran alternatif yang acak (Ne-Flight), namun di dalam sangat panik takut dituduh tidak bertanggung jawab (Six-Fear).",
        "subtleMeaning": "topeng ceria alternatif, dalam diliputi kecemasan sanksi",
        "weights": {
          "cognitive": { "Ne": 2, "Si": 1 },
          "stress": { "flight": 2, "perform": 1 },
          "defense": { "humorDeflection": 2, "monitoring": 2 },
          "relationship": { "emotionalTesting": 1, "anxiousLeaning": 2 }
        }
      }
    ]
  },
  {
    "id": "q024",
    "kind": "ranking",
    "context": {
      "theme": "nostalgia",
      "place": "kafe sepi",
      "relationship": "dengan orang yang membuat insecure",
      "pressureLevel": "medium",
      "timeOrientation": "past",
      "socialExposure": "semiPrivate",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["moralStyle", "values", "decisionStyle"],
    "text": "Ketika dipaksa bernostalgia mengenai masa lalumu oleh orang lama yang dahulu pernah membuatmu merasa insecure, urutkan tiga refleks batin utamamu!",
    "reliability": 0.85,
    "options": [
      {
        "id": "a",
        "text": "Menjaga otonomi, membatasi porsi pengungkapan informasi, serta menolak membagikan detail kerentanan emosiku (Respect / Autonomy).",
        "subtleMeaning": "Fi/Se style otonom protektif",
        "weights": {
          "moral": { "selfRespectBased": 3 },
          "values": { "respect": 3, "freedom": 1 },
          "decision": { "cautious": 2 }
        }
      },
      {
        "id": "b",
        "text": "Menganalisis motif mereka bertanya demi menguji apakah ada maksud pasif-agresif tersembunyi (Truth / investigative).",
        "subtleMeaning": "Ti/Ni style analitis awas",
        "weights": {
          "moral": { "truthBased": 3 },
          "values": { "truth": 2, "understanding": 2 },
          "decision": { "reflective": 2 }
        }
      },
      {
        "id": "c",
        "text": "Menguji kelayakan masa kiniku dengan menceritakan pencapaian nyata secara halus namun meyakinkan (Success / Enterprising).",
        "subtleMeaning": "Te/Te style image management",
        "weights": {
          "moral": { "outcomeBased": 3 },
          "values": { "success": 3, "impact": 1 },
          "decision": { "decisive": 2 }
        }
      },
      {
        "id": "d",
        "text": "Membelokkan arah obrolan ke tema eksternal yang riang, tertawa ramah, serta mengabaikan perasaan kaku di forum (Peace / Adaptive).",
        "subtleMeaning": "Ne/Fe style penjinak ketegangan",
        "weights": {
          "moral": { "freedomBased": 3, "careBased": 1 },
          "values": { "peace": 3, "freedom": 1 },
          "decision": { "adaptive": 2 }
        }
      }
    ]
  },
  {
    "id": "q025",
    "kind": "single",
    "context": {
      "theme": "kerja",
      "place": "ruang kelas",
      "relationship": "dengan orang yang lebih tua",
      "pressureLevel": "low",
      "timeOrientation": "present",
      "socialExposure": "public",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["RIASEC", "DISC", "workStyle"],
    "text": "Saat menghadiri seminar bimbingan karir yang diisi oleh mentor senior yang menuntut etos kerja tinggi, metode kerja mana yang paling menarik tekadmu?",
    "reliability": 0.8,
    "options": [
      {
        "id": "a",
        "text": "Bekerja mandiri dalam fokus mendalam (Deep Focus) untuk melahirkan riset inovatif yang matang secara teoretis.",
        "subtleMeaning": "Investigative, Deep Focus",
        "weights": {
          "riasec": { "investigative": 2 },
          "disc": { "C": 2 },
          "work": { "deepFocus": 2, "independent": 1 }
        }
      },
      {
        "id": "b",
        "text": "Bekerja secara terstruktur (Structured) dalam sistem operasional yang transparan, presisi, serta patuh regulasi.",
        "subtleMeaning": "Conventional, Structured",
        "weights": {
          "riasec": { "conventional": 2 },
          "disc": { "C": 1, "S": 1 },
          "work": { "structured": 2, "practical": 1 }
        }
      },
      {
        "id": "c",
        "text": "Bekerja dalam ritme cepat (Fast Paced) untuk merintis pangsa aksi baru, merekrut orang, serta memimpin tim.",
        "subtleMeaning": "Enterprising, Leadership",
        "weights": {
          "riasec": { "enterprising": 2 },
          "disc": { "D": 2, "I": 1 },
          "work": { "leadership": 2, "fastPaced": 2 }
        }
      },
      {
        "id": "d",
        "text": "Bekerja secara kolaboratif (Collaborative) yang memberikan ruang asih-asuh, jaminan kenyamanan, serta kebersamaan erat.",
        "subtleMeaning": "Social, Support",
        "weights": {
          "riasec": { "social": 2 },
          "disc": { "S": 2, "I": 1 },
          "work": { "collaborative": 2, "support": 2 }
        }
      }
    ]
  },
  {
    "id": "q026",
    "kind": "scale",
    "context": {
      "theme": "pilihan hidup",
      "place": "ruang kelas",
      "relationship": "dengan orang yang lebih muda",
      "pressureLevel": "crisis",
      "timeOrientation": "future",
      "socialExposure": "public",
      "emotionalCharge": "high"
    },
    "targetSignals": ["attitudinalPsyche", "confidence", "flexibility", "insecurity", "indifference"],
    "text": "Saat berada di hadapan publik muda yang menuntutmu mengambil keputusan etis yang sangat menakutkan, seberapa jauh derajat kesiapan batinmu menghadapi ketatnya sorotan penghakiman mereka?",
    "reliability": 0.8,
    "options": [
      {
        "id": "s1",
        "text": "Sangat Lemah. Aku langsung dilanda kepanikan batin yang beku, memilih menghindar dari posisiku saat itu demi perlindungan diri.",
        "subtleMeaning": "kelemahan ekstrem stres, collapse pasif",
        "weights": {
          "cognitive": { "Si": 2, "Fe": -1 },
          "enneagram": { "6": 2, "3": -1 },
          "attitudinalPsyche": { "V_insecurity": 2, "E_insecurity": 2 },
          "stress": { "collapse": 2, "freeze": 2 }
        }
      },
      {
        "id": "s2",
        "text": "Lemah. Aku memilih bersepakat dengan tuntutan forum umum secara pura-pura untuk menenangkan gelombang kemarahan mereka.",
        "subtleMeaning": "fawn taktis",
        "weights": {
          "cognitive": { "Fe": 1, "Si": 1 },
          "enneagram": { "9": 1, "2": 1 },
          "attitudinalPsyche": { "E_flexibility": 1, "V_flexibility": 1 },
          "stress": { "fawn": 2 }
        }
      },
      {
        "id": "s3",
        "text": "Sedang. Aku menyikapinya secara pragmatis; mendahulukan aksi penyelamatan teknis yang fungsional tanpa banyak bicara sentimental.",
        "subtleMeaning": "pragmatis logis teknis",
        "weights": {
          "cognitive": { "Te": 1, "Se": 1 },
          "enneagram": { "3": 1 },
          "attitudinalPsyche": { "F_confidence": 1 },
          "stress": { "control": 1 }
        }
      },
      {
        "id": "s4",
        "text": "Kuat. Aku berdiri tegak menjabarkan nalar etisku secara terperinci, objektif, dan dingin meskipun bertentangan dengan selera forum.",
        "subtleMeaning": "isolasional asertif kognitif",
        "weights": {
          "cognitive": { "Ti": 2, "Ni": 1 },
          "enneagram": { "5": 2 },
          "attitudinalPsyche": { "L_confidence": 2 },
          "stress": { "intellectualize": 2 }
        }
      },
      {
        "id": "s5",
        "text": "Sangat Kuat. Aku mengambil alih komando forum sepenuhnya dengan otoritas mandiriku yang tak tergoyahkan oleh ancaman mereka.",
        "subtleMeaning": "otoritatif dominan transenden",
        "weights": {
          "cognitive": { "Fi": 2, "Se": 1, "Te": 1 },
          "enneagram": { "8": 2, "1": 1 },
          "attitudinalPsyche": { "V_confidence": 2, "F_confidence": 1 },
          "stress": { "fight": 2 }
        }
      }
    ]
  },
  {
    "id": "q027",
    "kind": "twoLayer",
    "context": {
      "theme": "moral",
      "place": "kantor",
      "relationship": "dengan rekan kerja",
      "pressureLevel": "high",
      "timeOrientation": "present",
      "socialExposure": "public",
      "emotionalCharge": "high"
    },
    "targetSignals": ["relationship", "stress", "defense", "primaryHiddenContradiction"],
    "text": "Ketika kau harus memihak di tengah tuduhan moral yang menimpa rekan kerja dekatmu di hadapan forum manajemen kantor yang panas, apa respons galamu?",
    "reliability": 0.81,
    "options": [
      {
        "id": "a",
        "text": "Di luar aku ikut meminta mereka berhati-hati melanggar aturan etis tertulis (Si-Te), sedangkan di batin benci sekali pada kekejaman sistem korporasinya (Fi-Duality).",
        "subtleMeaning": "pola topeng etis formal, batin pembangkang",
        "weights": {
          "cognitive": { "Si": 2, "Te": 1, "Fi": 1 },
          "stress": { "control": 1 },
          "defense": { "suppression": 2, "rationalization": 2 },
          "relationship": { "withdrawalWhenHurt": 2 }
        }
      },
      {
        "id": "b",
        "text": "Di luar aku membela rekan kerja itu secara lantang (Fe-Fawn), tapi di dalam dihantui kecemasan reputasiku ikut hancur karenanya (Six-Fear).",
        "subtleMeaning": "pola topeng asertif empatik, batin cemas keamanan",
        "weights": {
          "cognitive": { "Fe": 2 },
          "stress": { "fawn": 2 },
          "defense": { "peoplePleasing": 2, "monitoring": 2 },
          "relationship": { "reassuranceSeeking": 2, "anxiousLeaning": 2 }
        }
      },
      {
        "id": "c",
        "text": "Di luar aku tetap diam menunggu detail bukti paling jernih keluar (Ti-Detachment), namun di dalam sangat marah melihat ketidakadilan ini (Eight-Anger).",
        "subtleMeaning": "pola topeng netral objektif, batin diliputi amarah",
        "weights": {
          "cognitive": { "Ti": 2, "Se": 1 },
          "stress": { "freeze": 1, "fight": 1 },
          "defense": { "intellectualization": 2, "control": 1 },
          "relationship": { "silentMonitoring": 2, "autonomyProtection": 1 }
        }
      },
      {
        "id": "d",
        "text": "Di luar aku bersikap ceria mendinginkan suasana lewat humor ringan (Sanguine-Flight), batin bersedih tidak berani merangkul duka kepedihan ini (Four-Withdrawal).",
        "subtleMeaning": "pola topeng ceria penghindar, batin murung duka",
        "weights": {
          "cognitive": { "Ne": 2, "Fi": 1 },
          "stress": { "flight": 2 },
          "defense": { "humorDeflection": 2, "withdrawal": 2 },
          "relationship": { "withdrawalWhenHurt": 2 }
        }
      }
    ]
  },
  {
    "id": "q028",
    "kind": "ranking",
    "context": {
      "theme": "pilihan hidup",
      "place": "kamar pribadi",
      "relationship": "dengan orang yang memuji",
      "pressureLevel": "low",
      "timeOrientation": "future",
      "socialExposure": "private",
      "emotionalCharge": "medium"
    },
    "targetSignals": ["moralStyle", "values", "decisionStyle"],
    "text": "Saat merancang mimpi hidup jangka panjang dalam kebebasan mutlak di kamar pribadimu, urutkan tiga prioritas ideal batinmu!",
    "reliability": 0.85,
    "options": [
      {
        "id": "a",
        "text": "Mewujudkan gagasan orisinal, mahakarya bernilai tinggi, serta kontribusi unik yang tidak sama dengan siapa pun (Keunikan / Makna).",
        "subtleMeaning": "Fi/Ne/Four style",
        "weights": {
          "moral": { "purityIntegrityBased": 2 },
          "values": { "meaning": 3, "beauty": 2 },
          "decision": { "intuitive": 2 }
        }
      },
      {
        "id": "b",
        "text": "Merintis jaring pengaruh, korporasi andal, kemandirian finansial kokoh, serta kepemimpinan arah (Kekuasaan / Dampak).",
        "subtleMeaning": "Te/Se/Three/Eight style",
        "weights": {
          "moral": { "selfRespectBased": 2 },
          "values": { "success": 3, "impact": 2 },
          "decision": { "decisive": 2 }
        }
      },
      {
        "id": "c",
        "text": "Menyusun peta keilmuan yang luas, memecahkan misteri fisika/teori murni yang belum terungkap (Ilmu / Pemahaman).",
        "subtleMeaning": "Ti/Ne/Five style",
        "weights": {
          "moral": { "truthBased": 2 },
          "values": { "understanding": 3, "truth": 2 },
          "decision": { "analytical": 2 }
        }
      },
      {
        "id": "d",
        "text": "Menyebarkan cinta, membangun komunitas asuh, mengabdikan diriku untuk kedamaian sesama yang menderita (Kepedulian / Cinta).",
        "subtleMeaning": "Fe/Si/Two/Nine style",
        "weights": {
          "moral": { "careBased": 3 },
          "values": { "love": 3, "connection": 2 },
          "decision": { "relational": 2 }
        }
      }
    ]
  },
  {
    "id": "q029",
    "kind": "single",
    "context": {
      "theme": "sekolah/kampus",
      "place": "kamar pribadi",
      "relationship": "dengan orang yang pasif-agresif",
      "pressureLevel": "crisis",
      "timeOrientation": "future",
      "socialExposure": "private",
      "emotionalCharge": "high"
    },
    "targetSignals": ["RIASEC", "DISC", "workStyle"],
    "text": "Saat menghadapi intimidasi akademik pasif-agresif yang mengancam kelulusanmu, apa pola tindakan kerja penyelamatan yang paling otomatis kau pilih?",
    "reliability": 0.81,
    "options": [
      {
        "id": "a",
        "text": "Mengunci diri di kamar pribadi (Isolate / Deep Focus) untuk menuntaskan bukti risetku secara sangat sempurna dan tidak terbantahkan secara keilmuan.",
        "subtleMeaning": "keahlian analitis defensif mendalam",
        "weights": {
          "riasec": { "investigative": 2 },
          "disc": { "C": 2 },
          "work": { "deepFocus": 2, "independent": 1 }
        }
      },
      {
        "id": "b",
        "text": "Memobilisasi dukungan aliansi teman, berkonsultasi dekat secara kooperatif, serta meminta perlindungan birokrasi kampus (Social / Support).",
        "subtleMeaning": "kooperasi defensif perlindungan relasi",
        "weights": {
          "riasec": { "social": 2 },
          "disc": { "S": 2, "I": 1 },
          "work": { "support": 2, "collaborative": 1 }
        }
      },
      {
        "id": "c",
        "text": "Menyusun gugatan balik yang taktis, cepat, serta menyerang legalitas klaim mereka secara berani dan terang-terangan (Enterprising / Leadership).",
        "subtleMeaning": "konfrontasi taktis eksplosif",
        "weights": {
          "riasec": { "enterprising": 2 },
          "disc": { "D": 2 },
          "work": { "leadership": 2, "fastPaced": 2 }
        }
      },
      {
        "id": "d",
        "text": "Menata kembali seluruh dokumentasi, mengarsip memo, serta merapikan bukti administrasi secara super-teliti (Conventional / Structured).",
        "subtleMeaning": "kepatuhan administratif protektif",
        "weights": {
          "riasec": { "conventional": 2 },
          "disc": { "C": 1, "S": 1 },
          "work": { "structured": 2, "practical": 1 }
        }
      }
    ]
  },
  {
    "id": "q030",
    "kind": "scale",
    "context": {
      "theme": "pilihan hidup",
      "place": " kafe sepi",
      "relationship": "dengan orang yang pasif-agresif",
      "pressureLevel": "crisis",
      "timeOrientation": "future",
      "socialExposure": "private",
      "emotionalCharge": "high"
    },
    "targetSignals": ["attitudinalPsyche", "confidence", "flexibility", "insecurity", "indifference"],
    "text": "Ketika integritas prinsip hidupmu dituduh 'palsu' secara manipulatif oleh orang dekat yang pasif-agresif di ruang tertutup, seberapa kuat derajat penolakan batinmu untuk mengalah pada fitnahnya?",
    "reliability": 0.81,
    "options": [
      {
        "id": "s1",
        "text": "Hampir nol. Aku rela terlindas dalam duka, mendiamkannya saja karena merasa tidak ada gunanya bertarung di dunia yang fana ini.",
        "subtleMeaning": "pasif melarikan diri dari realita",
        "weights": {
          "cognitive": { "Ni": 1, "Fi": -1 },
          "enneagram": { "4": 1, "9": 1 },
          "attitudinalPsyche": { "E_insecurity": 2, "L_indifference": 1 },
          "stress": { "collapse": 2 }
        }
      },
      {
        "id": "s2",
        "text": "Rendah. Aku akan mengalah agar ketegangan di ruangan lekas redup, meskipun di batin meratapi kekalahanku.",
        "subtleMeaning": "mengalah kompromis demi kedamaian",
        "weights": {
          "cognitive": { "Fe": 1 },
          "enneagram": { "9": 2 },
          "attitudinalPsyche": { "E_flexibility": 1, "V_flexibility": 1 },
          "stress": { "fawn": 1 }
        }
      },
      {
        "id": "s3",
        "text": "Sedang. Aku menyikapinya dengan dingin, menawarkan solusi rasional praktis di tempat tanpa melibatkan pertarungan ego.",
        "subtleMeaning": "pragmatis diplomatis taktis",
        "weights": {
          "cognitive": { "Te": 1 },
          "enneagram": { "3": 1 },
          "attitudinalPsyche": { "F_flexibility": 1 },
          "stress": { "control": 1 }
        }
      },
      {
        "id": "s4",
        "text": "Kuat. Aku akan membongkar klaim palsunya secara analitis, menuntut pertanggungjawaban faktis, serta mendebatnya hingga tuntas.",
        "subtleMeaning": "asertif logis defensif murni",
        "weights": {
          "cognitive": { "Ti": 2 },
          "enneagram": { "5": 2 },
          "attitudinalPsyche": { "L_confidence": 2 },
          "stress": { "intellectualize": 2 }
        }
      },
      {
        "id": "s5",
        "text": "Sangat Kuat. Aku langsung mendampratnya secara tajam, mengusirnya dari ruang pribatiku, serta memutuskan hubungan seketika tanpa kompromi.",
        "subtleMeaning": "konfrontasi tegas otonomi mutlak",
        "weights": {
          "cognitive": { "Fi": 2, "Se": 1, "Te": 1 },
          "enneagram": { "8": 2 },
          "attitudinalPsyche": { "V_confidence": 2, "E_confidence": 1 },
          "stress": { "fight": 2 }
        }
      }
    ]
  }
];
