// ============================================================================
// 1. KONFIGURASI WEBSITE & IDENTITAS (BISA DIISI / DIUBAH SENDIRI)
// ============================================================================
const SITE_CONFIG = {
  logoText: "DQ",
  logoAssetBase: "assets/loogo",
  siteName: "DigiQuest",
  tagline: "Portal Pembelajaran • SMA Santa Maria Surabaya",
  defaultDob: "01122026",
  minNisn: 16000,
  maxNisn: 16999,
  teacherAccountName: "SMA Santa Maria Surabaya",
  teacherPassword: "sanmar"
};

// ============================================================================
// 2. DATA KELAS, MAPEL, & BAB (LENGKAP KELAS 10, 11, & 12)
// ============================================================================
function makeQuiz10(label, randAnswers) {
  return randAnswers.map((ansIdx, idx) => {
    const n = idx + 1; // ✅ Ditambahkan tanda '='
    return {
      q: `Soal ${n} (${label}) - Ganti soal ini sesuai kebutuhanmu.`, // ✅ Diperbaiki format backtick-nya
      options: [
        `Pilihan A soal ${n}`,
        `Pilihan B soal ${n}`,
        `Pilihan C soal ${n}`,
        `Pilihan D soal ${n}`
      ],
      answerIndex: ansIdx
    };
  });
}

function makeChapterObj(id, title, desc, pdfPath, simUrl, simDesc, randAnswers) {
  return {
    id,
    title,
    desc,
    pdfUrl: pdfPath || "",
    simUrl: simUrl || "",
    simDesc: simDesc || "",
    questions: makeQuiz10(title, randAnswers),
    sharedItems: []
  };
}

const INITIAL_CURRICULUM = {
  10: {
    label: "Kelas 10",
    subjects: [
      {
        id: "10-mat",
        name: "Matematika",
        desc: "Persamaan Kuadrat",
        chapters: [
          {
            ...makeChapterObj(
              "ch-10-mat-pk",
              "Bab Persamaan Kuadrat",
              "Akar persamaan kuadrat dan diskriminan.",
              "assets/kelas10/matematikax.pdf",
              "https://digiquest-digital-learning.ai.studio/",
              "",
              [1, 3, 0, 2, 1, 3, 2, 0, 1, 3]
            ),
            questions: [
              {
                q: "x²-4x-1=0, tentukan x",
                options: [
                  "x= 7+√5 V x= 7- √5",
                  "x= 2+√5 V x= 2- √5",
                  "x= 3+3 V x=3-3",
                  "x= 2+2 V 2-2"
                ],
                answerIndex: 2
              },
              {
                q: "x²-8x-20=0, tentukan x",
                options: [
                  "x=2 V x=-10",
                  "x=-2 V x=10",
                  "x=-3 V x=7",
                  "x=3 V x=-7"
                ],
                answerIndex: 4
              },
              {
                q: "2x²+10x-8=0, tentukan x",
                options: [
                  "x= -17/9 +√3/50 V -17/9 - √3/50",
                  "x= -9/17+ √50/3 V -9/17 - √50/3",
                  "x= -2/5 + √2/41 V -2/5 - √2/41",
                  "x= -5/2 + √41/2 V -5/2 - √41/2"
                ],
                answerIndex: 4
              },
              {
                q: "3x²-30x=0, tentukan x",
                options: [
                  "x= -10 V x=0",
                  "x= 10 V x= 0",
                  "x= 15 V x=5",
                  "x= -15 V x=5"
                ],
                answerIndex: 2
              },
              {
                q: "5x²-50x=0, tentukan x",
                options: [
                  "x= 0 V x= 10",
                  "x= 0 V x=-10",
                  "x= 5 V x= 20",
                  "x=-5 V x=20"
                ],
                answerIndex: 1
              },
              {
                q: "4x²-16x=0, tentukan x",
                options: [
                  "x=-10 V x=5",
                  "x=10 V x=5",
                  "x=0 V x=-4",
                  "x=0 V x=4"
                ],
                answerIndex: 4
              },
              {
                q: "7x² -25x=0, tentukan x",
                options: [
                  "x=5 V x=8",
                  "x=0 V x=-25/7",
                  "x=0 V x=25/7",
                  "x=-8 V x=5"
                ],
                answerIndex: 3
              },
              {
                q: "10x²-45x =0, tentukan x",
                options: [
                  "x=0 V x=-4,5",
                  "x=0 V x=4,5",
                  "x=5 V x= 25",
                  "x=-5 V x=-25"
                ],
                answerIndex: 2
              },
              {
                q: "47x²-25x=0, tentukan x",
                options: [
                  "x=0 V x=25/47",
                  "x=8 V x=19",
                  "x=0 V x=-47/25",
                  "x=19 V x=-8"
                ],
                answerIndex: 1
              },
              {
                q: "35x²-15x=0, tentukan x",
                options: [
                  "x= -7 V x=25",
                  "x= 7 V x=-25",
                  "x=0 V x=3/7",
                  "x=0 V x=-3/7"
                ],
                answerIndex: 3
              }
            ]
          }
        ]
      },
      {
        id: "10-fis",
        name: "Fisika",
        desc: "GLB dan GLBB",
        chapters: [
          {
            ...makeChapterObj(
              "ch-10-fis-gl",
              "Bab GLB dan GLBB",
              "Gerak lurus beraturan dan gerak lurus berubah beraturan.",
              "assets/kelas10/fisikax.pdf",
              "https://digiquest-digital-learning.ai.studio/",
              "",
              [0, 2, 1, 3, 0, 2, 3, 1, 2, 0]
            ),
            questions: [
              {
                q: "Sebuah mobil bergerak dengan data kecepatan seperti pada tabel berikut:\nWaktu (s): 0, 2, 4, 6\nKecepatan (m/s): 5, 9, 13, 17\nBerapakah percepatan mobil tersebut?",
                options: ["1 m/s²", "2 m/s²", "3 m/s²", "4 m/s²"],
                answerIndex: 2
              },
              {
                q: "Sebuah kereta menempuh jarak 1.500 m dalam waktu 5 menit. Kecepatan rata-rata kereta tersebut adalah...",
                options: ["3 m/s", "5 m/s", "6 m/s", "8 m/s"],
                answerIndex: 2
              },
              {
                q: "Perhatikan data berikut:\nKecepatan Awal = 2 m/s, Percepatan = 2 m/s², Waktu = 4 s.\nBerapa jarak yang ditempuh mobil selama 4 detik?",
                options: ["16 m", "20 m", "24 m", "28 m"],
                answerIndex: 2
              },
              {
                q: "Sebuah benda bergerak dengan kecepatan awal 5 m/s dan mengalami percepatan tetap sebesar 3 m/s² selama 4 sekon. Jarak yang ditempuh benda tersebut adalah...",
                options: ["32 m", "36 m", "40 m", "44 m"],
                answerIndex: 4
              },
              {
                q: "Sebuah kereta bergerak dengan kecepatan 25 m/s. Kereta kemudian mengalami perlambatan tetap sebesar 5 m/s² hingga berhenti. Jarak yang ditempuh kereta saat mulai mengerem hingga berhenti adalah...",
                options: ["50,1 m", "55,5 m", "62,5 m", "75,9 m"],
                answerIndex: 3
              },
              {
                q: "Sebuah kendaraan bergerak dengan kecepatan awal 10 m/s dan mengalami percepatan tetap sebesar 2 m/s². Jika kendaraan menempuh jarak 96 meter, kecepatan akhirnya adalah...",
                options: ["18 m/s", "22 m/s", "20 m/s", "24 m/s"],
                answerIndex: 2
              },
              {
                q: "Seorang anak bergerak 30 m ke Timur kemudian 40 m ke utara. Hitunglah perpindahan anak itu!",
                options: ["40 m", "300 m", "50 m", "1600 m"],
                answerIndex: 3
              },
              {
                q: "Seorang anak bergerak ke barat sejauh 180 meter kemudian ke utara sejauh 80 meter. Kemudian ia bergerak kembali sejauh 120 meter ke arah timur. Hitung perpindahan anak itu!",
                options: ["100 m", "300 m", "1.000 m", "10.000 m"],
                answerIndex: 1
              },
              {
                q: "Seorang anak bergerak ke barat sejauh 200 meter kemudian ke utara sejauh 120 meter. Kemudian ia bergerak kembali ke timur sejauh 195 meter. Hitunglah perpindahan anak tersebut!",
                options: ["120,1 m", "122,5 m", "120,5 m", "129,9 m"],
                answerIndex: 1
              },
              {
                q: "Sebuah pesawat awalnya diam di landasan pacu. Pesawat dipercepat hingga mencapai kecepatan 70 m/s setelah menempuh jarak 2.000 meter. Berapakah percepatan pesawat saat take-off?",
                options: ["0,82 m/s²", "1,02 m/s²", "1,23 m/s²", "1,45 m/s²"],
                answerIndex: 3
              }
            ]
          }
        ]
      },
      {
        id: "10-kim",
        name: "Kimia",
        desc: "Struktur Atom",
        chapters: [
          {
            ...makeChapterObj(
              "ch-10-kim-atom",
              "Bab Struktur Atom",
              "Partikel penyusun atom, konfigurasi elektron, dan sistem periodik.",
              "assets/kelas10/kimiax.pdf",
              "https://digiquest-digital-learning.ai.studio/",
              "",
              [3, 1, 2, 0, 3, 1, 0, 2, 3, 1]
            ),
            questions: [
              {
                q: "Unsur yang cenderung melepaskan elektron untuk mencapai kestabilan adalah ...",
                options: ["Nonlogam", "Gas mulia", "Logam", "Halogen"],
                answerIndex: 3
              },
              {
                q: "Unsur natrium (Na) memiliki nomor atom 11. Konfigurasi elektronnya adalah ...",
                options: ["2, 8, 1", "2, 7, 2", "2, 8, 2", "2, 6, 3"],
                answerIndex: 1
              },
              {
                q: "Dalam satu golongan dari atas ke bawah, jari-jari atom secara umum akan ...",
                options: ["Semakin kecil", "Semakin besar", "Tetap", "Hilang"],
                answerIndex: 2
              },
              {
                q: "Unsur kalsium (Ca) memiliki nomor atom 20. Jumlah elektron valensi unsur tersebut adalah ...",
                options: ["1", "2", "3", "6"],
                answerIndex: 2
              },
              {
                q: "Jika suatu atom memiliki konfigurasi elektron 2, 8, 7, maka unsur tersebut terletak pada ...",
                options: [
                  "Golongan IA, periode 3",
                  "Golongan VIIA, periode 3",
                  "Golongan VIIIA, periode 2",
                  "Golongan IIA, periode 3"
                ],
                answerIndex: 2
              },
              {
                q: "Dalam tabel periodik, unsur-unsur golongan IA disebut ...",
                options: ["Halogen", "Gas mulia", "Logam alkali", "Logam alkali tanah"],
                answerIndex: 3
              },
              {
                q: "Unsur dengan nomor atom 13 memiliki konfigurasi elektron ...",
                options: ["2, 8, 3", "2, 7, 4", "2, 8, 2", "2, 6, 5"],
                answerIndex: 1
              },
              {
                q: "Senyawa yang terbentuk dari ikatan antara ion Ca²⁺ dan Cl⁻ adalah ...",
                options: ["CaCl", "CaCl₂", "Ca₂Cl", "Ca₂Cl₂"],
                answerIndex: 2
              },
              {
                q: "Aturan oktet menyatakan bahwa atom cenderung mencapai kestabilan dengan memiliki ... elektron pada kulit terluarnya.",
                options: ["4", "6", "8", "10"],
                answerIndex: 3
              },
              {
                q: "Di antara senyawa berikut, manakah yang atom pusatnya memenuhi aturan oktet?",
                options: ["BeCl₂", "BF₃", "CH₄", "H₂"],
                answerIndex: 3
              }
            ]
          }
        ]
      },
      {
        id: "10-bio",
        name: "Biologi",
        desc: "Fungi",
        chapters: [
          {
            ...makeChapterObj(
              "ch-10-bio-fungi",
              "Bab Fungi",
              "Ciri umum, klasifikasi, dan peran fungi.",
              "assets/kelas10/biox.pdf",
              "https://digiquest-digital-learning.ai.studio/",
              "",
              [1, 2, 3, 0, 1, 2, 0, 3, 1, 2]
            ),
            questions: [
              {
                q: "Kumpulan benang-benang halus yang membentuk tubuh jamur disebut ...",
                options: ["Spora", "Hifa", "Miselium", "Rizoid"],
                answerIndex: 2
              },
              {
                q: "Jamur yang berkembang biak dengan cara membentuk tunas (budding) adalah ...",
                options: ["Rhizopus", "Saccharomyces cerevisiae", "Penicillium", "Aspergillus"],
                answerIndex: 2
              },
              {
                q: "Jamur Rhizopus stolonifer termasuk ke dalam kelompok ...",
                options: ["Zygomycota", "Ascomycota", "Basidiomycota", "Deuteromycota"],
                answerIndex: 1
              },
              {
                q: "Jamur yang hidup dengan mengambil nutrisi dari organisme mati disebut ...",
                options: ["Parasit", "Autotrof", "Saprofit", "Mutualisme"],
                answerIndex: 3
              },
              {
                q: "Hubungan simbiosis antara jamur dan akar tumbuhan yang saling menguntungkan disebut ...",
                options: ["Lichen", "Mikoriza", "Parasitisme", "Fermentasi"],
                answerIndex: 2
              },
              {
                q: "Bagian tubuh jamur yang berfungsi menyerap nutrisi dari substrat adalah ...",
                options: ["Spora", "Hifa", "Tudung", "Lamela"],
                answerIndex: 2
              },
              {
                q: "Jamur yang dimanfaatkan dalam pembuatan oncom merah adalah ...",
                options: ["Neurospora crassa", "Rhizopus stolonifer", "Saccharomyces cerevisiae", "Amanita phalloides"],
                answerIndex: 1
              },
              {
                q: "Alat reproduksi seksual pada jamur Ascomycota yang menghasilkan askospora disebut ...",
                options: ["Basidium", "Sporangium", "Askus", "Konidium"],
                answerIndex: 3
              },
              {
                q: "Jamur yang tidak diketahui reproduksi seksualnya dalam klasifikasi lama dimasukkan ke dalam kelompok ...",
                options: ["Zygomycota", "Ascomycota", "Basidiomycota", "Deuteromycota"],
                answerIndex: 4
              },
              {
                q: "Jamur tidak dapat digolongkan sebagai tumbuhan karena ...",
                options: ["Memiliki dinding sel", "Berkembang biak dengan spora", "Tidak memiliki klorofil", "Memiliki membran sel"],
                answerIndex: 3
              }
            ]
          }
        ]
      },
      {
        id: "10-inf",
        name: "Informatika",
        desc: "Proses IPO, Sistem & Aritmatika Bilangan Biner",
        chapters: [
          {
            ...makeChapterObj(
              "ch-10-inf-biner",
              "Bab Proses IPO, Sistem & Aritmatika Bilangan Biner",
              "Alur Input-Proses-Output, sistem komputer, dan aritmatika bilangan biner.",
              "assets/kelas10/informatikax.pdf",
              "https://digiquest-digital-learning.ai.studio/",
              "",
              [2, 3, 1, 0, 2, 1, 3, 0, 2, 1]
            ),
            questions: [
              {
                q: "Apa kepanjangan dari IPO?",
                options: ["Input, Process, Output", "Internet, Program, Online", "Input, Program, Operation", "Information, Process, Output"],
                answerIndex: 1
              },
              {
                q: "Apa fungsi perangkat input?",
                options: ["Menampilkan hasil pengolahan data", "Memasukkan data atau perintah ke komputer", "Menyimpan data secara permanen", "Mengolah data menjadi informasi"],
                answerIndex: 2
              },
              {
                q: "Ubahlah 15₁₀ menjadi bilangan biner!",
                options: ["1010₂", "1100₂", "1111₂", "1001₂"],
                answerIndex: 3
              },
              {
                q: "Ubahlah 20₁₀ menjadi bilangan biner!",
                options: ["10100₂", "11000₂", "10010₂", "11100₂"],
                answerIndex: 1
              },
              {
                q: "Hasil dari 101₂ − 011₂ adalah ....",
                options: ["001₂", "010₂", "011₂", "100₂"],
                answerIndex: 2
              },
              {
                q: "Hasil dari 10₂ × 10₂ adalah ....",
                options: ["10₂", "11₂", "100₂", "110₂"],
                answerIndex: 3
              },
              {
                q: "Apa fungsi RAM pada komputer?",
                options: ["Menyimpan data sementara saat komputer bekerja", "Menampilkan gambar pada layar", "Mencetak dokumen", "Memasukkan suara ke komputer"],
                answerIndex: 1
              },
              {
                q: "Ubahlah 1010₂ menjadi bilangan desimal!",
                options: ["8₁₀", "9₁₀", "10₁₀", "12₁₀"],
                answerIndex: 3
              },
              {
                q: "Hasil dari 110₂ + 010₂ adalah ....",
                options: ["100₂", "101₂", "110₂", "1000₂"],
                answerIndex: 4
              },
              {
                q: "Hasil dari 110₂ ÷ 10₂ adalah ....",
                options: ["10₂", "11₂", "100₂", "101₂"],
                answerIndex: 2
              }
            ]
          }
        ]
      }
    ]
  },

  11: {
    label: "Kelas 11",
    subjects: [
      {
        id: "11-bing",
        name: "Bahasa Inggris TL",
        desc: "Narrative Text",
        chapters: [
          {
            ...makeChapterObj(
              "ch-11-bing-narrative",
              "Bab Narrative Text",
              "Struktur dan kaidah narrative text.",
              "assets/kelas11/bingtlxi.pdf",
              "",
              "",
              [1, 2, 2, 1, 2, 2, 1, 2, 1, 1]
            ),
            questions: [
              {
                q: "In the context of writing a project-based scientific article, what is the main function of a non-fiction narrative text?",
                options: [
                  "Telling fictional stories or past legends",
                  "Explaining the background of creation or the reasons why an interactive digital product was made",
                  "Reporting basic statistical calculation results using Microsoft Excel",
                  "Systematically outlining a bibliography using Mendeley"
                ],
                answerIndex: 1
              },
              {
                q: "Which section of a scientific article structure is usually where the non-fiction narrative text regarding the background of product creation is placed?",
                options: ["Conclusion", "References", "Introduction", "Appendix"],
                answerIndex: 2
              },
              {
                q: "Even though it is a scientific non-fiction text, this narrative writing flow still follows the standard structure of a narrative text, which is:",
                options: [
                  "Abstract - Orientation - Crisis - Coda",
                  "General Statement - Sequence of Explanations - Interpretation",
                  "Orientation - Complication - Resolution",
                  "Thesis - Arguments - Reiteration"
                ],
                answerIndex: 2
              },
              {
                q: "The part of the narrative text structure that contains an initial introduction to the situation, real conditions in the field, or problems underlying the need to create a digital product is called...",
                options: ["Complication", "Orientation", "Resolution", "Abstraction"],
                answerIndex: 1
              },
              {
                q: "The section that explains the peak of the problem or urgent challenges faced by society/the environment, requiring a real solution in the form of a digital product, is called...",
                options: ["Resolution", "Orientation", "Complication", "Evaluation"],
                answerIndex: 2
              },
              {
                q: "Which part of the narrative text structure explains the solution or how the interactive digital product works in overcoming the problem being faced?",
                options: ["Orientation", "Complication", "Resolution", "Reorientation"],
                answerIndex: 2
              },
              {
                q: "Which tense rule is most appropriate to use when telling the background of the problem or the product creation process in the past?",
                options: ["Simple Present Tense", "Simple Past Tense", "Present Continuous Tense", "Future Tense"],
                answerIndex: 1
              },
              {
                q: "Which tense is used to state facts or explain the current functions of the digital product?",
                options: ["Simple Past Tense", "Simple Future Tense", "Simple Present Tense", "Past Perfect Tense"],
                answerIndex: 2
              },
              {
                q: "Examples of appropriate time and logical conjunctions to maintain cohesion between sentences in an English scientific article are...",
                options: [
                  "Once upon a time, long time ago",
                  "Therefore, consequently, however",
                  "And then, suddenly, happily ever after",
                  "First, second, boom!"
                ],
                answerIndex: 1
              },
              {
                q: "In addition to presenting problems and solutions, the narrative background of product creation in a scientific article must also include...",
                options: [
                  "A fictional storyline that entertains the reader",
                  "Relevant messages or values such as environmental awareness and social responsibility",
                  "Complicated mathematical statistical formulas",
                  "A list of application programming codes"
                ],
                answerIndex: 1
              }
            ]
          }
        ]
      },
      {
        id: "11-mattl",
        name: "Matematika TL",
        desc: "Trigonometri",
        chapters: [
          {
            ...makeChapterObj(
              "ch-11-mattl-trigono",
              "Bab Trigonometri",
              "Perbandingan, identitas, dan aturan trigonometri.",
              "assets/kelas11/mattlxi.pdf",
              "https://serviora-labb.netlify.app/",
              "",
              [1, 2, 2, 2, 2, 2, 1, 1, 3, 3]
            ),
            questions: [
              {
                q: "Sebuah tim survei ingin mengukur lebar sebuah danau buatan dari titik A ke titik B. Karena tidak memungkinkan membentangkan meteran melintasi air, tim berdiri di titik C di tepi daratan yang berjarak 50meter dari A dan 80meter dari B. Jika sudut yang terbentuk di titik C (∠ACB) adalah 60, maka lebar danau tersebut adalah",
                options: ["60meter", "70meter", "75meter", "10\\sqrt{39}meter", "10\\sqrt{89}meter"],
                answerIndex: 1
              },
              {
                q: "Dalam projek perancangan taman sekolah berbentuk segitiga PQR, diketahui panjang sisi PQ=12meter dan besar sudut ∠QPR=45^{\circ}. Jika besar sudut ∠PRQ=30^{\circ}, maka panjang sisi QR yang harus dipasangi pagar pembatas adalah",
                options: ["6\\sqrt{2}meter", "6\\sqrt{6}meter", "12\\sqrt{2}meter", "12\\sqrt{3}meter", "24\\sqrt{2}meter"],
                answerIndex: 2
              },
              {
                q: "Dua buah kapal layar berangkat dari pelabuhan yang sama (titik O) pada waktu bersamaan. Kapal A berlayar ke arah timur laut dengan kecepatan 20km/jam, sedangkan kapal B berlayar ke arah tenggara dengan kecepatan 30km/jam. Jika lintasan kedua kapal membentuk sudut 120^{\circ} di titik O, berapakah jarak kedua kapal setelah berlayar selama 2 jam?",
                options: ["20\\sqrt{7}km", "20\\sqrt{13}km", "20\\sqrt{19}km", "50km", "100km"],
                answerIndex: 2
              },
              {
                q: "Seorang siswa berdiri di titik A dan mengamati puncak menara pemancar dengan sudut elevasi 30^{\circ}. Ia kemudian berjalan maju mendekati menara sejauh 40meter ke titik B yang segaris dengan kaki menara, lalu mengukur kembali sudut elevasi ke puncak menara dan memperoleh sudut 60^{\circ}. Tinggi menara pemancar tersebut adalah",
                options: ["20meter", "20/2meter", "20\\sqrt{3}meter", "40meter", "40\\sqrt{3}meter"],
                answerIndex: 2
              },
              {
                q: "Rangka atap sebuah gazebo dirancang membentuk segitiga sembarang ABC dengan panjang sisi AB = 5meter, BC = 7meter, dan AC = 8meter. Besar sudut yang dibentuk oleh pertemuan sisi AB dan AC (∠BAC) adalah",
                options: ["30^{\circ}", "45^{\circ}", "60^{\circ}", "90^{\circ}", "120°"],
                answerIndex: 2
              },
              {
                q: "Sebuah drone pemetaan terbang pada ketinggian tertentu dan terpantau dari dua stasiun pengamat di darat (titik X dan titik Y) yang berjarak 100meter. Dari titik X, sudut pandang antara drone dan titik Y adalah 75^{\circ}. Dari titik Y, sudut pandang antara drone dan titik X adalah 60^{\circ}. Jarak antara stasiun X ke posisi drone saat itu adalah",
                options: ["50\\sqrt{2}meter", "50\\sqrt{3}meter", "50\\sqrt{6}meter", "100\\sqrt{2}meter", "100\\sqrt{3}meter"],
                answerIndex: 2
              },
              {
                q: "Dalam sebuah projek pembuatan jembatan penyeberangan kecil di atas sungai, diketahui titik P dan Q berada di satu sisi sungai dengan jarak 30meter, sedangkan titik R berada di seberang sungai. Hasil pengukuran sudut menunjukkan ∠RPQ=60^{\circ} dan ∠RQP=75^{\circ}. Jarak dari titik P ke titik R di seberang sungai adalah ....",
                options: ["15\\sqrt{2}meter", "15\\sqrt{6}meter", "30\\sqrt{2}meter", "30\\sqrt{6}meter", "60\\sqrt{2}meter"],
                answerIndex: 1
              },
              {
                q: "Sebuah bidang tanah kosong di sudut jalan berbentuk segitiga KLM. Diketahui panjang sisi KL=10meter, panjang sisi LM=10\\sqrt{3}meter, dan besar sudut ∠KML=30^{\circ}. Jika sudut ∠MKL merupakan sudut tumpul, maka besar ∠MKL adalah",
                options: ["105°", "120°", "135°", "150°", "165°"],
                answerIndex: 1
              },
              {
                q: "Tim teknis memasang kawat penyangga dari puncak tiang vertikal menuju dua patok di tanah datar yang berada pada satu garis lurus di sebelah kiri tiang. Panjang kawat pertama (ke patok terdekat) adalah 12meter dengan sudut kemiringan 60 terhadap tanah. Jika sudut kemiringan kawat kedua (ke patok terjauh) adalah 30 terhadap tanah, maka panjang kawat penyangga kedua adalah",
                options: ["6\\sqrt{3}meter", "12meter", "12\\sqrt{2}meter", "12\\sqrt{3}meter", "24meter"],
                answerIndex: 3
              },
              {
                q: "Seorang petugas kehutanan memantau dua menara api (Menara 1 dan Menara 2) dari pos pantau utama. Jarak pos pantau ke Menara 1 adalah 6km dan jarak pos pantau ke Menara 2 adalah 10km. Jika jarak lurus antara Menara 1 dan Menara 2 adalah 14km, maka besar sudut yang dibentuk oleh arah pandang kedua menara dari pos pantau utama adalah",
                options: ["30^{\circ}", "45^{\circ}", "60^{\circ}", "120^{\circ}", "150^{\circ}"],
                answerIndex: 3
              }
            ]
          }
        ]
      },
      {
        id: "11-inf",
        name: "Informatika",
        desc: "Penggunaan Microsoft Excel dan Word",
        chapters: [
          {
          ...makeChapterObj(
            "ch-11-inf-office",
            "Bab Penggunaan Microsoft Excel dan Word",
            "Pengolahan dokumen dan data menggunakan Microsoft Word dan Excel.",
            "assets/kelas11/informatikaxi.pdf",
            "",
            "",
            [0, 3, 1, 2, 0, 3, 1, 2, 0, 3]
          ),
        questions: [
              {
                q: "Sebelum melakukan perhitungan otomatis di Microsoft Excel, langkah pertama yang harus dilakukan dalam menyusun struktur data hasil penelitian adalah ....",
                options: [
                  "Langsung membuat grafik batang tanpa judul kolom",
                  "Membuat judul kolom yang jelas, konsisten, dan menyeragamkan format angka serta satuan pengukuran",
                  "Menggabungkan seluruh sel data ke dalam satu kolom agar ringkas",
                  "Menuliskan kesimpulan penelitian pada baris paling atas tabel",
                  "Menghapus satuan pengukuran dan keterangan metode pengumpulan data"
                ],
                answerIndex: 1
              },
              {
                q: "Seorang siswa ingin mengetahui tingkat penyebaran atau variasi data hasil uji coba produk pada sel C2 hingga C15 di Microsoft Excel. Rumus fungsi statistika yang paling tepat digunakan adalah ....",
                options: [
                  "=AVERAGE(C2:C15)",
                  "=COUNTA(C2:C15)",
                  "=STDEV.S(C2:C15)",
                  "=SUM(C2:C15)",
                  "=MAX(C2:C15)"
                ],
                answerIndex: 2
              },
              {
                q: "Dalam sebuah tabel hasil pengukuran di Excel pada rentang B2:B20, terdapat beberapa sel yang berisi teks keterangan seperti \"Gagal Uji\" dan sebagian lainnya berisi angka. Jika peneliti ingin menghitung seluruh jumlah sampel yang terisi data (baik angka maupun teks) pada rentang tersebut, fungsi yang tepat adalah ....",
                options: [
                  "=COUNT(B2:B20)",
                  "=COUNTA(B2:B20)",
                  "=SUM(B2:B20)",
                  "=VAR.S(B2:B20)",
                  "=MIN(B2:B20)"
                ],
                answerIndex: 2
              },
              {
                q: "Prinsip utama yang wajib diperhatikan peneliti saat melakukan interpretasi hasil data setelah angka statistik muncul adalah ....",
                options: [
                  "Menambahkan opini pribadi agar hasil penelitian terlihat lebih meyakinkan pembaca",
                  "Menarik kesimpulan secara objektif berdasarkan angka yang ada tanpa melampaui batas data yang diuji",
                  "Mengubah angka statistik yang terlalu rendah agar sesuai dengan harapan awal peneliti",
                  "Membuat kesimpulan umum untuk populasi luas meskipun sampel yang diuji hanya sedikit",
                  "Mengabaikan nilai standar deviasi dan hanya menampilkan nilai tertinggi saja"
                ],
                answerIndex: 1
              },
              {
                q: "Dalam struktur umum artikel ilmiah, bagian yang memuat penjelasan mengenai alat, bahan, cara pengumpulan data, serta tahapan uji coba produk adalah ....",
                options: [
                  "Judul Penelitian",
                  "Pendahuluan",
                  "Metode Penelitian",
                  "Hasil dan Pembahasan",
                  "Kesimpulan"
                ],
                answerIndex: 2
              },
              {
                q: "Seorang siswa sedang menyusun artikel ilmiah menggunakan Microsoft Word. Agar penomoran bab dan sub-bab tetap konsisten serta memudahkan pembuatan daftar isi secara otomatis, fitur yang sebaiknya digunakan adalah ....",
                options: [
                  "Header & Footer",
                  "Heading (Heading 1, Heading 2, dst.)",
                  "Drop Cap",
                  "Track Changes",
                  "Page Borders"
                ],
                answerIndex: 1
              },
              {
                q: "Penyajian data berupa tabel atau grafik yang rapi beserta analisis untuk menjawab rumusan masalah dalam artikel ilmiah ditempatkan pada bagian ....",
                options: [
                  "Judul Penelitian",
                  "Pendahuluan",
                  "Metode Penelitian",
                  "Hasil dan Pembahasan",
                  "Daftar Pustaka"
                ],
                answerIndex: 3
              },
              {
                q: "Tujuan utama diwajibkannya pencantuman sitasi (kutipan) dan daftar pustaka dalam penulisan artikel ilmiah adalah ....",
                options: [
                  "Memperbanyak jumlah halaman agar artikel terlihat tebal",
                  "Menghindari tindakan plagiasi dan menghargai karya penulis sumber referensi",
                  "Menggantikan bagian kesimpulan pada akhir artikel ilmiah",
                  "Mempermudah aplikasi Microsoft Word dalam menghitung jumlah kata",
                  "Menampilkan daftar buku yang pernah dibaca penulis selama sekolah"
                ],
                answerIndex: 1
              },
              {
                q: "Ketika menggunakan fitur Mendeley Cite di Microsoft Word, urutan langkah yang benar untuk menyisipkan kutipan pada kalimat yang dikutip adalah ....",
                options: [
                  "Buka menu Insert -> pilih Bibliography -> klik Add Entry Manually",
                  "Letakkan kursor di akhir kalimat yang dikutip -> buka menu References -> pilih Mendeley Cite -> pilih sumber referensi -> klik Insert Citation",
                  "Blok seluruh paragraf -> buka menu Review -> pilih Mendeley Desktop -> klik Insert Bibliography",
                  "Letakkan kursor di halaman Daftar Pustaka -> buka menu Home -> pilih Mendeley Cite -> klik Drag-and-Drop",
                  "Buka menu Layout -> pilih Citation Style -> klik Export PDF"
                ],
                answerIndex: 1
              },
              {
                q: "Keunggulan utama menggunakan fitur Insert Bibliography pada Mendeley dibandingkan mengetik daftar pustaka secara manual adalah ....",
                options: [
                  "Mendeley otomatis mencarikan file PDF jurnal dari internet tanpa perlu diunduh",
                  "Mendeley secara otomatis menerjemahkan seluruh isi artikel ilmiah ke bahasa Inggris",
                  "Mendeley menyusun daftar pustaka secara otomatis dan konsisten sesuai gaya penulisan yang dipilih (seperti APA, IEEE, atau Harvard) berdasarkan sitasi dalam teks",
                  "Mendeley dapat memperbaiki kesalahan rumus statistika pada tabel Microsoft Excel",
                  "Mendeley otomatis membuatkan judul penelitian dan rumusan masalah di Microsoft Word"
                ],
                answerIndex: 2
              }
            ]
          }
        ]
      },
      {
        id: "11-bio",
        name: "Biologi",
        desc: "SISTEM KOORDINASI",
        chapters: [
          {
          ...makeChapterObj(
            "ch-11-bio-koordinasi",
            "Bab SISTEM KOORDINASI",
            "Sistem saraf, indra, dan endokrin.",
            "assets/kelas11/biologixi.pdf",
            "https://serviora-labb.netlify.app/",
            "",
            [2, 1, 0, 3, 2, 1, 0, 3, 2, 1]
          ),
            questions: [
              {
                q: "Apa fungsi utama dari sistem koordinasi dalam tubuh manusia?",
                options: [
                  "Mengedarkan oksigen dan sari-sari makanan ke seluruh sel tubuh",
                  "Mengatur, mengendalikan, dan mengoordinasikan aktivitas organ tubuh agar bekerja selaras dan harmonis",
                  "Melindungi tubuh dari serangan kuman, virus, dan zat asing",
                  "Memecah makanan secara mekanik dan kimiawi agar mudah diserap"
                ],
                answerIndex: 1
              },
              {
                q: "Bagian dari sel saraf (neuron) yang berfungsi menerima rangsangan dari luar dan meneruskannya ke badan sel adalah...",
                options: [
                  "Akson (neurit)",
                  "Sinapsis",
                  "Dendrit",
                  "Sel Schwann"
                ],
                answerIndex: 2
              },
              {
                q: "Pusat pengendali utama tubuh, pikiran, dan kesadaran manusia terletak pada salah satu organ Sistem Saraf Pusat, yaitu...",
                options: [
                  "Sumsum tulang belakang",
                  "Saraf otonom",
                  "Otak",
                  "Saraf somatik"
                ],
                answerIndex: 2
              },
              {
                q: "Pada sistem indra, organ mata dan telinga secara berturut-turut berperan sebagai jenis reseptor...",
                options: [
                  "Kemoreseptor dan mekanoreseptor",
                  "Fotoreseptor dan fonoreseptor",
                  "Fonoreseptor dan kemoreseptor",
                  "Taktil dan fotoreseptor"
                ],
                answerIndex: 1
              },
              {
                q: "Indra yang berfungsi sebagai kemoreseptor (penerima rangsangan zat kimia) pada manusia adalah...",
                options: [
                  "Mata dan kulit",
                  "Telinga dan hidung",
                  "Hidung dan lidah",
                  "Kulit dan lidah"
                ],
                answerIndex: 2
              },
              {
                q: "Manakah pernyataan yang tepat mengenai perbedaan cara kerja sistem hormon dibandingkan dengan sistem saraf?",
                options: [
                  "Sistem hormon bekerja sangat cepat, tetapi efeknya cepat hilang",
                  "Sistem hormon bekerja secara lambat, namun efeknya bertahan lebih lama",
                  "Sistem hormon menghantarkan sinyal melalui impuls listrik di neuron",
                  "Sistem hormon hanya bekerja saat tubuh sedang tertidur"
                ],
                answerIndex: 1
              },
              {
                q: "Kelenjar endokrin yang dijuluki sebagai Master of Glands dan menghasilkan hormon pertumbuhan adalah...",
                options: [
                  "Kelenjar Tiroid",
                  "Kelenjar Adrenal",
                  "Kelenjar Hipofisis",
                  "Kelenjar Pankreas"
                ],
                answerIndex: 2
              },
              {
                q: "Saat seseorang menghadapi situasi darurat, ketakutan, atau stres, kelenjar adrenal akan merespons dengan menghasilkan hormon...",
                options: [
                  "Tiroksin",
                  "Insulin",
                  "Adrenalin",
                  "Estrogen"
                ],
                answerIndex: 2
              },
              {
                q: "Kelenjar pankreas berperan penting dalam menjaga keseimbangan kadar gula darah dengan cara menghasilkan hormon...",
                options: [
                  "Insulin dan glukagon",
                  "Tiroksin dan adrenalin",
                  "Progesteron dan testosteron",
                  "Hormon pertumbuhan dan tiroksin"
                ],
                answerIndex: 0
              },
              {
                q: "Penyakit diabetes mellitus (kencing manis) merupakan salah satu contoh gangguan pada sistem koordinasi, tepatnya pada bagian...",
                options: [
                  "Sistem saraf akibat kerusakan sel otak",
                  "Sistem indra akibat kelainan lensa mata",
                  "Sistem hormon akibat tubuh kekurangan hormon insulin",
                  "Sistem saraf tepi akibat infeksi bakteri"
                ],
                answerIndex: 2
              }
            ]
        }
      ]
    },

        
      {
        id: "11-fis",
        name: "Fisika",
        desc: "Fluida",
        chapters: [
          {
          ...makeChapterObj(
            "ch-11-fis-fluida",
            "Bab Fluida",
            "Fluida statis dan fluida dinamis.",
            "assets/kelas11/fisikaxi.pdf",
            "https://serviora-labb.netlify.app/",
            "",
            [1, 3, 2, 0, 1, 3, 2, 0, 1, 3]
          ),
        questions: [
              {
                q: "Seorang penyelam berada pada kedalaman 20 meter di bawah permukaan air danau yang memiliki massa jenis 1.000 kg/m³. Jika percepatan gravitasi g = 10 m/s², maka besar tekanan hidrostatis yang dialami penyelam tersebut adalah ....",
                options: [
                  "2.000 Pa",
                  "20.000 Pa",
                  "100.000 Pa",
                  "200.000 Pa"
                ],
                answerIndex: 3
              },
              {
                q: "Sebuah dongkrak hidrolik memiliki luas penampang pengisap kecil A₁ = 10 cm² dan luas penampang pengisap besar A₂ = 500 cm². Jika pada pengisap kecil diberikan gaya sebesar 40 N, maka beban maksimal yang dapat diangkat pada pengisap besar adalah ....",
                options: [
                  "200 N",
                  "500 N",
                  "1.000 N",
                  "2.000 N"
                ],
                answerIndex: 3
              },
              {
                q: "Peristiwa naiknya air tanah dari akar menuju daun melalui pembuluh xilem pada tumbuhan serta meresapnya minyak tanah melalui sumbu kompor merupakan contoh penerapan gejala permukaan fluida yang disebut ....",
                options: [
                  "Viskositas",
                  "Tegangan permukaan",
                  "Kapilaritas",
                  "Tekanan mutlak"
                ],
                answerIndex: 2
              },
              {
                q: "Dalam rancangan percobaan Hukum Archimedes menggunakan 3 gelas berisi telur, telur yang dimasukkan ke dalam gelas berisi air yang telah dicampur banyak garam dapur dapat mengapung di permukaan. Penjelasan ilmiah yang paling tepat untuk peristiwa tersebut adalah ....",
                options: [
                  "Massa telur berkurang drastis setelah terkena larutan garam",
                  "Penambahan garam meningkatkan massa jenis air sehingga menjadi lebih besar daripada massa jenis telur (benda < fluida)",
                  "Garam dapur menghilangkan gaya gravitasi yang bekerja pada telur di dasar gelas",
                  "Garam menurunkan viskositas air sehingga telur terdorong ke atas oleh aliran turbulen"
                ],
                answerIndex: 1
              },
              {
                q: "Berikut ini yang bukan merupakan karakteristik dari aliran fluida ideal dalam kajian fluida dinamis adalah ....",
                options: [
                  "Alirannya tunak (stasioner) dengan kecepatan konstan di setiap titik terhadap waktu",
                  "Alirannya berlapis-lapis dan tidak bergolak (laminer)",
                  "Tidak mampat (inkompresibel), yaitu massa jenisnya tidak berubah terhadap tekanan",
                  "Memiliki kekentalan tinggi sehingga kecepatan aliran di tengah pipa jauh lebih lambat dari tepi pipa"
                ],
                answerIndex: 3
              },
              {
                q: "Air mengalir melalui sebuah pipa horizontal yang memiliki dua ukuran penampang berbeda. Luas penampang besar adalah A₁ = 20 cm² dengan kecepatan aliran air v₁ = 2 m/s. Jika air mengalir menuju bagian pipa yang menyempit dengan luas penampang A₂ = 5 cm², maka kecepatan aliran air pada penampang kecil tersebut adalah ....",
                options: [
                  "0,5 m/s",
                  "2 m/s",
                  "4 m/s",
                  "8 m/s"
                ],
                answerIndex: 3
              },
              {
                q: "Sebuah bak penampungan air berkapasitas 600 liter (0,6 m³) diisi air melalui keran hingga penuh dalam waktu 2 menit. Besar debit aliran air yang keluar dari keran tersebut adalah ....",
                options: [
                  "0,005 m³/s",
                  "0,05 m³/s",
                  "0,3 m³/s",
                  "5 m³/s"
                ],
                answerIndex: 0
              },
              {
                q: "Pesawat terbang dapat terangkat ke udara dengan memanfaatkan bentuk sayap (airfoil) yang menerapkan prinsip Hukum Bernoulli. Syarat agar gaya angkat pesawat dapat bekerja secara optimal adalah ....",
                options: [
                  "Kecepatan aliran udara di bagian atas sayap lebih kecil daripada di bagian bawah sayap",
                  "Tekanan udara di bagian atas sayap lebih besar daripada tekanan udara di bagian bawah sayap",
                  "Kecepatan aliran udara di bagian atas sayap lebih besar sehingga tekanan udara di atas sayap menjadi lebih kecil daripada bagian bawah sayap",
                  "Massa jenis udara di atas sayap dibuat jauh lebih besar dibandingkan di bawah sayap"
                ],
                answerIndex: 2
              },
              {
                q: "Alat ukur fluida dinamis yang bekerja berdasarkan Hukum Bernoulli untuk mengukur kecepatan aliran zat cair di dalam sebuah pipa adalah ....",
                options: [
                  "Barometer",
                  "Hidrometer",
                  "Venturimeter",
                  "Termometer"
                ],
                answerIndex: 2
              },
              {
                q: "Seorang siswa membuat projek jembatan hidrolik mini menggunakan dua buah suntikan (spuit) berukuran kecil dan besar yang dihubungkan dengan selang berisi air penuh tanpa gelembung udara. Prinsip fisika utama yang dibuktikan melalui alat peraga projek tersebut adalah ....",
                options: [
                  "Hukum Archimedes",
                  "Hukum Bernoulli",
                  "Persamaan Kontinuitas",
                  "Hukum Pascal"
                ],
                answerIndex: 3
              }
            ]
          }
        ]
      },

      {
        id: "11-kim",
        name: "Kimia",
        desc: "KESETIMBANGAN KIMIA",
        chapters: [
          {
          ...makeChapterObj(
            "ch-11-kim-kesetimbangan",
            "Bab KESETIMBANGAN KIMIA",
            "Kesetimbangan dinamis dan pergeseran kesetimbangan kimia.",
            "assets/kelas11/kimiaxi.pdf",
            "",
            "",
            [0, 2, 3, 1, 0, 2, 3, 1, 0, 2]
          ),
        questions: [
              {
                q: "Reaksi kimia di mana produk tidak dapat bereaksi kembali membentuk reaktan disebut...",
                options: [
                  "Reaksi bolak-balik (reversible)",
                  "Reaksi searah (irreversible)",
                  "Reaksi kesetimbangan dinamis",
                  "Reaksi homogen"
                ],
                answerIndex: 1
              },
              {
                q: "Kapan suatu keadaan kesetimbangan kimia tercapai di dalam sistem tertutup?",
                options: [
                  "Ketika konsentrasi reaktan dan produk habis",
                  "Ketika laju reaksi maju sama dengan laju reaksi balik",
                  "Ketika suhu sistem diturunkan secara drastis",
                  "Ketika tidak ada lagi zat yang bereaksi secara mikroskopis"
                ],
                answerIndex: 1
              },
              {
                q: "Manakah zat yang tidak dimasukkan ke dalam rumus tetapan kesetimbangan konsentrasi (Kc)?",
                options: [
                  "Gas (g) dan larutan (aq)",
                  "Gas (g) dan padat (s)",
                  "Padat (s) dan cairan murni (l)",
                  "Larutan (aq) dan cairan murni (l)"
                ],
                answerIndex: 2
              },
              {
                q: "Tetapan kesetimbangan tekanan parsial (Kp) hanya dipengaruhi oleh zat yang berfase...",
                options: [
                  "Padat (s)",
                  "Cair (l)",
                  "Larutan (aq)",
                  "Gas (g)"
                ],
                answerIndex: 3
              },
              {
                q: "Berdasarkan Asas Le Chatelier, jika konsentrasi reaktan ditambah, maka arah pergeseran kesetimbangan akan bergeser ke arah...",
                options: [
                  "Produk (kanan)",
                  "Reaktan (kiri)",
                  "Tetap tidak bergeser",
                  "Seimbang tanpa arah"
                ],
                answerIndex: 0
              },
              {
                q: "Jika tekanan pada sistem kesetimbangan gas diperbesar (volume diperkecil), maka kesetimbangan akan bergeser ke arah...",
                options: [
                  "Jumlah koefisien gas yang lebih besar",
                  "Jumlah koefisien gas yang lebih kecil",
                  "Reaksi endoterm",
                  "Reaksi eksoterm"
                ],
                answerIndex: 1
              },
              {
                q: "Jika suhu pada suatu sistem kesetimbangan dinaikkan, maka kesetimbangan akan bergeser ke arah...",
                options: [
                  "Reaksi eksoterm (ΔH=-)",
                  "Reaksi endoterm (ΔH=+)",
                  "Koefisien gas besar",
                  "Koefisien gas kecil"
                ],
                answerIndex: 1
              },
              {
                q: "Apa peran dari katalis di dalam suatu sistem kesetimbangan kimia?",
                options: [
                  "Menggeser kesetimbangan ke arah produk",
                  "Mengubah nilai tetapan kesetimbangan (Kc)",
                  "Mempercepat tercapainya keadaan setimbang tanpa menggeser arah kesetimbangan",
                  "Mengurangi konsentrasi reaktan"
                ],
                answerIndex: 2
              },
              {
                q: "Fenomena pengasaman laut (ocean acidification) akibat peningkatan gas CO2 di atmosfer menyebabkan penurunan pH air laut karena pembentukan...",
                options: [
                  "Asam karbonat (H2CO3)",
                  "Amonia (NH3)",
                  "Hidroksiapatit",
                  "Hemoglobin"
                ],
                answerIndex: 0
              },
              {
                q: "Dalam industri, pembuatan amonia (NH3) melalui Proses Haber-Bosch mengoptimalkan kondisi reaksi dengan menggunakan...",
                options: [
                  "Suhu sangat tinggi dan tanpa katalis",
                  "Tekanan tinggi, suhu sedang, dan katalis besi",
                  "Tekanan rendah dan suhu sangat rendah",
                  "Pendinginan ekstrem tanpa tekanan"
                ],
                answerIndex: 1
              }
            ]
        }
      ]
      },
      {
        id: "11-eko",
        name: "Ekonomi",
        desc: "Indeks Harga",
        chapters: [
          {
            ...makeChapterObj(
              "ch-11-eko-indeks",
              "Bab Indeks Harga",
              "Konsep dan perhitungan indeks harga.",
              "assets/kelas11/ekonomixi.pdf",
              "https://serviora-labb.netlify.app/",
              "",
              [2, 4, 1, 2, 2, 2, 1, 2, 2, 2]
            ),
            questions: [
              {
                q: "Dalam penghitungan angka indeks harga dari waktu ke waktu, tahun yang dijadikan sebagai referensi atau titik acuan pembanding dengan nilai indeks ditetapkan sebesar 100 disebut ....",
                options: ["Tahun berjalan", "Tahun anggaran", "Tahun dasar", "Tahun fiskal", "Tahun proyeksi"],
                answerIndex: 2
              },
              {
                q: "Berikut ini yang bukan merupakan tujuan maupun fungsi utama penghitungan indeks harga dalam perekonomian suatu negara adalah ....",
                options: [
                  "Sebagai indikator untuk mengetahui perkembangan perekonomian secara umum",
                  "Sebagai pedoman pemerintah dalam menentukan kebijakan penyesuaian upah minimum dan gaji",
                  "As dasar penghitungan tingkat inflasi dari satu periode ke periode lainnya",
                  "Membantu pengusaha dalam merencanakan harga jual dan pembelian bahan baku",
                  "Menentukan secara mutlak jumlah pajak penghasilan pribadi setiap warga negara"
                ],
                answerIndex: 4
              },
              {
                q: "Perbedaan mendasar antara metode penghitungan indeks harga Laspeyres dan Paasche terletak pada faktor penimbangnya, yaitu ....",
                options: [
                  "Laspeyres menggunakan harga tahun dasar, sedangkan Paasche menggunakan harga tahun tertentu",
                  "Laspeyres menggunakan kuantitas tahun dasar (Q₀) sedangkan Paasche menggunakan kuantitas tahun tertentu (Qₙ)",
                  "Laspeyres menggunakan kuantitas tahun tertentu (Qₙ), sedangkan Paasche menggunakan kuantitas tahun dasar (Q₀)",
                  "Laspeyres tidak memperhitungkan kuantitas barang, sedangkan Paasche memperhitungkan kuantitas barang",
                  "Laspeyres hanya digunakan saat terjadi deflasi, sedangkan Paasche hanya digunakan saat terjadi inflasi"
                ],
                answerIndex: 1
              },
              {
                q: "Diketahui harga rata-rata tiga komoditas pangan pada tahun dasar 2024 adalah: beras Rp12.000/kg, gula pasir Rp15.000/kg, dan telur ayam Rp23.000/kg. Pada tahun 2025, harga komoditas tersebut berubah menjadi: beras Rp14.000/kg, gula pasir Rp17.000/kg, dan telur ayam Rp29.000/kg. Angka indeks harga sederhana (tidak tertimbang) pada tahun 2025 adalah...",
                options: ["110", "115", "120", "125", "130"],
                answerIndex: 2
              },
              {
                q: "Perhatikan data harga dan kuantitas konsumsi dua jenis bahan pokok:\n- Beras (2024: P₀=Rp10.000, Q₀=20 kg | 2025: Pₙ=Rp12.000, Qₙ=18 kg)\n- Minyak Goreng (2024: P₀=Rp15.000, Q₀=10 liter | 2025: Pₙ=Rp18.000, Qₙ=12 liter)\nBerdasarkan data di atas, besar angka indeks harga tertimbang dengan menggunakan Metode Laspeyres adalah ....",
                options: ["115", "118", "120", "122", "125"],
                answerIndex: 2
              },
              {
                q: "Berdasarkan data pada tabel soal nomor 5 di atas, berapakah angka indeks harga tertimbang jika dihitung menggunakan Metode Paasche?",
                options: ["110", "115", "120", "125", "130"],
                answerIndex: 2
              },
              {
                q: "Hasil penghitungan indeks harga konsumen (IHK) suatu daerah pada tahun 2026 menunjukkan angka sebesar 114,5 dibandingkan tahun dasar 2025. Interpretasi yang paling tepat mengenai kondisi ekonomi dan daya beli masyarakat daerah tersebut adalah...",
                options: [
                  "Terjadi deflasi sebesar 14,5% sehingga daya beli masyarakat meningkat tajam",
                  "Terjadi inflasi sebesar 14,5% sehingga daya beli masyarakat menurun karena jumlah uang yang sama memperoleh barang lebih sedikit",
                  "Harga barang mengalami kenaikan sebesar 114,5% sehingga daya beli masyarakat tetap stabil",
                  "Terjadi inflasi sebesar 14,5% yang menyebabkan nilai mata uang meningkat terhadap barang",
                  "Perekonomian berada pada titik keseimbangan sempurna tanpa perubahan daya beli"
                ],
                answerIndex: 1
              },
              {
                q: "Sebaliknya, apabila angka indeks harga suatu kelompok komoditas pada bulan tertentu tercatat sebesar 94, maka fenomena ekonomi yang sedang berlangsung adalah...",
                options: [
                  "Terjadi inflasi sebesar 6% dan daya beli konsumen menurun",
                  "Terjadi inflasi sebesar 94% dan daya beli konsumen meningkat",
                  "Terjadi deflasi sebesar 6% sehingga daya beli masyarakat meningkat karena uang bernilai lebih tinggi",
                  "Terjadi deflasi sebesar 94% sehingga produsen memperoleh keuntungan berlipat",
                  "Tidak terjadi perubahan harga maupun daya beli dibandingkan tahun dasar"
                ],
                answerIndex: 2
              },
              {
                q: "Dalam menyusun proyek digital pemantauan harga pangan, sebuah kelompok siswa memperoleh data kenaikan indeks harga cabai dan beras yang cukup tinggi. Rekomendasi tindakan ekonomi yang paling bijaksana bagi masyarakat (konsumen) dalam menghadapi kondisi tersebut adalah...",
                options: [
                  "Memborong seluruh stok bahan pokok di pasar agar tidak kehabisan",
                  "Menghentikan seluruh konsumsi kebutuhan pokok sampai harga kembali turun",
                  "Menyusun anggaran belanja bulanan yang ketat, memprioritaskan kebutuhan pokok dibanding keinginan, serta mencari barang substitusi",
                  "Menaikkan harga jual seluruh barang pribadi secara sepihak",
                  "Mengajukan pinjaman konsumtif untuk membeli barang-barang mewah sebelum harga naik lagi"
                ],
                answerIndex: 2
              },
              {
                q: "Sementara itu, apabila indeks harga bahan pokok terus melonjak dan membebani pengeluaran rumah tangga, langkah intervensi ekonomi yang paling tepat dilakukan oleh pemerintah untuk menstabilkan harga adalah...",
                options: [
                  "Menaikkan tarif pajak pertambahan nilai (PPN) pada seluruh bahan pangan",
                  "Mengurangi pasokan distribusi logistik ke pasar-pasar tradisional",
                  "Melakukan operasi pasar murah, memberikan subsidi, serta menjaga kelancaran distribusi logistik",
                  "Larangan masyarakat membeli bahan pokok di pasar tradisional",
                  "Menetapkan nilai tahun dasar baru menjadi 200 agar angka inflasi terlihat kecil"
                ],
                answerIndex: 2
              }
            ]
          }
        ]
      }
    ]
  },

  12: {
    label: "Kelas 12",
    subjects: [
      {
        id: "12-inf",
        name: "Informatika",
        desc: "Pemrograman Lazarus",
        chapters: [
          {
            ...makeChapterObj(
              "ch-12-inf-lazarus",
              "Bab Pemrograman Lazarus",
              "Dasar-dasar pemrograman visual dengan Lazarus.",
              "assets/kelas12/informatikaxii.pdf",
              "",
              "",
              [2, 1, 2, 3, 2, 1, 1, 2, 1, 2]
            ),
            questions: [
              {
                q: "Lazarus merupakan Integrated Development Environment (IDE) yang menggunakan bahasa pemrograman...",
                options: ["Python", "Java", "Object Pascal", "JavaScript", "C++"],
                answerIndex: 2
              },
              {
                q: "Dalam IDE Lazarus, bagian yang digunakan untuk merancang tampilan antarmuka aplikasi dengan metode drag-and-drop adalah ...",
                options: ["Source Editor", "Form Designer", "Object Inspector", "Component Palette", "Implementation"],
                answerIndex: 1
              },
              {
                q: "Fungsi utama Object Inspector dalam Lazarus adalah ...",
                options: ["Menjalankan program", "Menulis kode program", "Mengatur properti dan event komponen", "Menghapus seluruh kode", "Menyimpan hasil program"],
                answerIndex: 2
              },
              {
                q: "Perhatikan deklarasi variabel:\nvar\nnama: string;\numur: integer;\ntinggi: real;\nstatus: boolean;\nTipe data yang digunakan untuk menyimpan nilai True atau False adalah",
                options: ["String", "Integer", "Real", "Boolean", "Char"],
                answerIndex: 3
              },
              {
                q: "Dalam Object Pascal, simbol yang digunakan sebagai operator penugasan nilai ke variabel adalah",
                options: ["=", "==", ":=", "=>", "!="],
                answerIndex: 2
              },
              {
                q: "Perhatikan kode berikut:\nvar nilai: Integer;\nbegin\nnilai := 80;\nif nilai >= 75 then\n  Label1.Caption := 'Lulus'\nelse\n  Label1.Caption := 'Remedial';\nend;\nOutput yang ditampilkan pada Label1 adalah ...",
                options: ["Remedial", "Lulus", "75", "80", "True"],
                answerIndex: 1
              },
              {
                q: "Perhatikan kode berikut:\nvar i: Integer;\nbegin\nfor i := 1 to 5 do\n  Memo1.Lines.Add(IntToStr(i));\nend;\nBerapa kali perulangan tersebut dilakukan?",
                options: ["4 kali", "5 kali", "6 kali", "10 kali", "1 kali"],
                answerIndex: 1
              },
              {
                q: "Dalam Object Pascal, operator mod digunakan untuk",
                options: ["Melakukan pembagian biasa", "Menghitung hasil perkalian", "Menghasilkan sisa pembagian", "Mengubah angka menjadi teks", "Membandingkan dua nilai"],
                answerIndex: 2
              },
              {
                q: "Perhatikan kode berikut:\nvar angka: Integer;\nbegin\n  angka := StrToInt(Edit1.Text);\nend;\nJika pengguna memasukkan teks '25' ke dalam Edit1, hasil konversinya adalah ...",
                options: ["String '25'", "Integer 25", "Real 25,0", "Boolean True", "Char '2'"],
                answerIndex: 1
              },
              {
                q: "Seorang programmer ingin mengubah angka Integer menjadi String agar dapat ditampilkan pada Label. Fungsi yang tepat digunakan adalah ...",
                options: ["StrToInt", "TryStrToInt", "IntToStr", "RealToStr", "BooleanToStr"],
                answerIndex: 2
              }
            ]
          }
        ]
      },
      {
        id: "12-bing",
        name: "Bahasa Inggris TL",
        desc: "Narrative Text",
        chapters: [
          {
            ...makeChapterObj(
              "ch-12-bing-narrative",
              "Bab Narrative Text",
              "Analisis dan penulisan narrative text.",
              "assets/kelas12/bingtlxii.pdf",
              "",
              "",
              [1, 2, 1, 2, 1, 0, 1, 1, 1, 1]
            ),
            questions: [
              {
                q: "What is the main purpose of a narrative text?",
                options: [
                  "To explain how to operate a machine step by step",
                  "To tell a story or sequence of events to entertain readers and often deliver a moral lesson",
                  "To argue for one side of a controversial issue using statistics",
                  "To describe a person's daily work schedule in a formal report",
                  "To list ingredients and measurements for a recipe"
                ],
                answerIndex: 1
              },
              {
                q: "Which part of the generic structure introduces the characters, setting (time and place), and the beginning of the story?",
                options: ["Complication", "Resolution", "Orientation", "Reorientation", "Argumentation"],
                answerIndex: 2
              },
              {
                q: "In the generic structure of a narrative text, what does the complication describe?",
                options: [
                  "The final moral value written at the very top of the text",
                  "The problem, conflict, or challenge faced by the characters",
                  "The list of references used to write the story",
                  "The closing summary of how the author felt while writing",
                  "The dictionary definitions of difficult words"
                ],
                answerIndex: 1
              },
              {
                q: "Which part of a narrative text explains how the problem is solved or how the story ends?",
                options: ["Orientation", "Complication", "Resolution", "Thesis statement", "Introduction"],
                answerIndex: 2
              },
              {
                q: "Which tense is most commonly used in narrative texts to describe events that happened in the past?",
                options: ["Simple Present Tense", "Simple Past Tense", "Present Continuous Tense", "Future Perfect Tense", "Simple Future Tense"],
                answerIndex: 1
              },
              {
                q: "Which group of words consists of time connectives commonly used to show the sequence of events in a story?",
                options: [
                  "Once upon a time, then, after that, finally",
                  "Quickly, loudly, carefully, happily",
                  "Lion, mouse, forest, hunter",
                  "Happy, sad, angry, brave",
                  "Is, am, are, were"
                ],
                answerIndex: 0
              },
              {
                q: "Read the following sentence: 'The boy found a mysterious box in the old attic.' Which word in the sentence is an action verb?",
                options: ["boy", "found", "mysterious", "old", "attic"],
                answerIndex: 1
              },
              {
                q: "Which type of narrative text is a traditional story often connected to the origin of a place or a historical event, such as 'Malin Kundang' or 'Tangkuban Perahu'?",
                options: ["Fable", "Legend", "Adventure story", "Science report", "Procedure text"],
                answerIndex: 1
              },
              {
                q: "In 'The Lion and the Mouse', what happens during the complication?",
                options: [
                  "The lion and the mouse open a bakery together in the forest",
                  "The lion catches the sleeping mouse, lets it go after begging, and later gets trapped in a hunter's net",
                  "The mouse becomes the king of all animals in the jungle",
                  "A hunter teaches the lion how to read a map",
                  "The story ends with the mouse moving to a big city"
                ],
                answerIndex: 1
              },
              {
                q: "What is the moral value of 'The Lion and the Mouse'?",
                options: [
                  "Always sleep during the day to avoid hunters",
                  "Never underestimate others because everyone has their own strengths",
                  "Only large animals can solve difficult problems",
                  "Never make promises to smaller creatures",
                  "Forests are unsafe places for every animal"
                ],
                answerIndex: 1
              }
            ]
          }
        ]
      },
      {
        id: "12-eko",
        name: "Ekonomi",
        desc: "Siklus Akuntansi Perusahaan Jasa dan Jurnal Umum",
        chapters: [
          {
            ...makeChapterObj(
              "ch-12-eko-akuntansi",
              "Bab Siklus Akuntansi Perusahaan Jasa dan Jurnal Umum",
              "Tahapan siklus akuntansi perusahaan jasa dan pencatatan jurnal umum.",
              "assets/kelas12/ekonomixii.pdf",
              "",
              "",
              [1, 1, 2, 2, 2, 1, 2, 0, 1, 2]
            ),
            questions: [
              {
                q: "Dalam siklus akuntansi perusahaan jasa, kegiatan memindahkan catatan transaksi dari jurnal umum ke masing-masing akun sejenis disebut tahap...",
                options: [
                  "Analisis transaksi",
                  "Posting ke buku besar",
                  "Penyusunan neraca saldo",
                  "Pembuatan jurnal penutup",
                  "Pelaporan arus kas"
                ],
                answerIndex: 1
              },
              {
                q: "Tahap pengikhtisaran dalam siklus akuntansi perusahaan jasa mencakup kegiatan...",
                options: [
                  "Analisis transaksi, jurnal umum, dan buku besar",
                  "Neraca saldo, jurnal penyesuaian, dan kertas kerja",
                  "Laporan laba rugi, laporan perubahan modal, dan neraca",
                  "Identifikasi bukti transaksi, kuitansi, dan faktur",
                  "Jurnal penutup dan neraca saldo setelah penutupan"
                ],
                answerIndex: 1
              },
              {
                q: "Laporan keuangan perusahaan jasa yang disusun untuk mengetahui jumlah aset (harta), liabilitas (utang), dan ekuitas (modal) pada akhir periode adalah...",
                options: [
                  "Laporan laba rugi",
                  "Laporan perubahan modal",
                  "Laporan posisi keuangan (neraca)",
                  "Laporan arus kas",
                  "Neraca saldo sebelum penyesuaian"
                ],
                answerIndex: 2
              },
              {
                q: "Berdasarkan aturan debit dan kredit, kelompok akun yang dicatat disisi DEBIT apabila mengalami penambahan adalah...",
                options: [
                  "Utang, Modal, dan Pendapatan",
                  "Harta, Utang, dan Modal",
                  "Harta, Beban, dan Prive",
                  "Pendapatan, Beban, dan Prive",
                  "Modal, Pendapatan, dan Prive"
                ],
                answerIndex: 2
              },
              {
                q: "Pemilik usaha jasa laundry menyetorkan uang tunai sebesar Rp15.000.000 sebagai modal awal perusahaan. Pencatatan yang tepat dalam jurnal umum adalah...",
                options: [
                  "Modal (Debit) Rp15.000.000; Kas (Kredit) Rp15.000.000",
                  "Kas (Debit) Rp15.000.000; Pendapatan jasa (Kredit) Rp15.000.000",
                  "Kas (Debit) Rp15.000.000; Modal (Kredit) Rp15.000.000",
                  "Piutang usaha (Debit) Rp15.000.000; Modal (Kredit) Rp15.000.000",
                  "Kas (Debit) Rp15.000.000; Utang usaha (Kredit) Rp15.000.000"
                ],
                answerIndex: 2
              },
              {
                q: "Sebuah bengkel membeli perlengkapan habis pakai seperti oli, amplas, dan kain lap secara tunai seharga Rp750.000. Analisis transaksi yang benar untuk dicatat di jurnal umum adalah...",
                options: [
                  "Peralatan bertambah (Debit) Rp750.000 dan Kas berkurang (Kredit) Rp750.000",
                  "Perlengkapan bertambah (Debit) Rp750.000 dan Kas berkurang (Kredit) Rp750.000",
                  "Beban perlengkapan berkurang (Debit) Rp750.000 dan Kas bertambah (Kredit) Rp750.000",
                  "Perlengkapan bertambah (Debit) Rp750.000 dan Utang bertambah (Kredit) Rp750.000",
                  "Kas bertambah (Debit) Rp750.000 dan Perlengkapan berkurang (Kredit) Rp750.000"
                ],
                answerIndex: 1
              },
              {
                q: "Perusahaan jasa konsultan telah menyelesaikan pekerjaan untuk klien dan langsung menerima pembayaran tunai sebesar Rp2.400.000. Pencatatan jurnal umum yang tepat adalah...",
                options: [
                  "Kas (Debit) Rp2.400.000; Modal (Kredit) Rp2.400.000",
                  "Pendapatan jasa (Debit) Rp2.400.000; Kas (Kredit) Rp2.400.000",
                  "Kas (Debit) Rp2.400.000; Pendapatan jasa (Kredit) Rp2.400.000",
                  "Piutang usaha (Debit) Rp2.400.000; Pendapatan jasa (Kredit) Rp2.400.000",
                  "Kas (Debit) Rp2.400.000; Utang usaha (Kredit) Rp2.400.000"
                ],
                answerIndex: 2
              },
              {
                q: "Salon Cantik membayar beban listrik dan air bulan berjalan sebesar Rp350.000 secara tunai. Pengaruh transaksi tersebut terhadap akun di jurnal umum adalah...",
                options: [
                  "Beban listrik dan air bertambah di Debit Rp350.000; Kas berkurang di Kredit Rp350.000",
                  "Utang usaha berkurang di Debit Rp350.000; Kas berkurang di Kredit Rp350.000",
                  "Kas bertambah di Debit Rp350.000; Beban listrik dan air bertambah di Kredit Rp350.000",
                  "Beban listrik dan air berkurang di Debit Rp350.000; Modal berkurang di Kredit Rp350.000",
                  "Modal bertambah di Debit Rp350.000; Kas berkurang di Kredit Rp350.000"
                ],
                answerIndex: 0
              },
              {
                q: "Perbedaan mendasar antara akun Perlengkapan dan Peralatan dalam akuntansi perusahaan jasa adalah...",
                options: [
                  "Perlengkapan dicatat di sisi kredit saat bertambah, sedangkan peralatan dicatat di sisi debit",
                  "Perlengkapan merupakan barang habis pakai jangka pendek, sedangkan peralatan merupakan aset yang digunakan dalam jangka panjang",
                  "Perlengkapan termasuk kelompok utang, sedangkan peralatan termasuk kelompok modal",
                  "Perlengkapan hanya dimiliki perusahaan dagang, sedangkan peralatan hanya dimiliki perusahaan jasa",
                  "Perlengkapan tidak memengaruhi aset perusahaan, sedangkan peralatan selalu mengurangi pendapatan"
                ],
                answerIndex: 1
              },
              {
                q: "Manakah pernyataan berikut yang paling tepat membedakan antara Jurnal Umum dan Buku Besar?",
                options: [
                  "Jurnal umum disusun pada akhir periode pelaporan, sedangkan buku besar dibuat sebelum ada bukti transaksi",
                  "Jurnal umum mengelompokkan transaksi per jenis akun, sedangkan buku besar mencatat transaksi secara acak",
                  "Jurnal umum mencatat seluruh transaksi secara kronologis berdasarkan urutan tanggal, sedangkan buku besar mengelompokkan transaksi berdasarkan jenis akun",
                  "Jurnal umum hanya mencatat transaksi tunai, sedangkan buku besar hanya mencatat transaksi kredit",
                  "Jurnal umum tidak memerlukan keseimbangan debit dan kredit, sedangkan buku besar wajib seimbang"
                ],
                answerIndex: 2
              }
            ]
          }
        ]
      },
      {
        id: "12-mattl",
        name: "Matematika TL",
        desc: "Turunan",
        chapters: [
          {
            ...makeChapterObj(
              "ch-12-mattl-turunan",
              "Bab Turunan",
              "Konsep dan penerapan turunan fungsi.",
              "assets/kelas12/mattlxii.pdf",
              "https://www.desmos.com/calculator",
              "",
              [1, 2, 2, 1, 2, 0, 1, 1, 2, 3]
            ),
            questions: [
              {
                q: "Optimisasi dalam matematika merupakan proses untuk ...",
                options: [
                  "Menentukan nilai rata-rata suatu fungsi",
                  "Mencari nilai maksimum atau minimum suatu fungsi",
                  "Menghitung luas di bawah kurva saja",
                  "Menentukan akar-akar persamaan kuadrat"
                ],
                answerIndex: 1
              },
              {
                q: "Diketahui fungsi f(x) = 3x² - 6x + 4. Turunan pertama dari fungsi tersebut adalah",
                options: ["3x - 6", "6x + 4", "6x - 6", "6x - 6x²"],
                answerIndex: 2
              },
              {
                q: "Diketahui f(x) = x² - 8x + 12. Nilai x pada titik stasioner adalah",
                options: ["2", "3", "4", "8"],
                answerIndex: 2
              },
              {
                q: "Suatu fungsi memiliki turunan kedua f''(x) = 8. Jika fungsi tersebut memiliki titik stasioner pada x = 2 maka titik tersebut merupakan",
                options: ["Maksimum lokal", "Minimum lokal", "Titik belok", "Tidak dapat ditentukan"],
                answerIndex: 1
              },
              {
                q: "Diketahui fungsi f(x) = -2x² + 12x - 7. Nilai maksimum fungsi tersebut adalah ...",
                options: ["7", "9", "11", "15"],
                answerIndex: 2
              },
              {
                q: "Diketahui fungsi f(x) = x³ - 3x². Turunan pertamanya adalah",
                options: ["3x² - 6x", "3x² - 3x", "x² - 6x", "3x - 6"],
                answerIndex: 0
              },
              {
                q: "Diketahui f(x) = x² - 4x + 1 pada interval 0 ≤ x ≤ 5. Nilai minimum global fungsi tersebut adalah ...",
                options: ["-4", "-3", "-2", "1"],
                answerIndex: 1
              },
              {
                q: "Jika turunan pertama suatu fungsi adalah f'(x) = 4x - 20 maka nilai x pada titik stasioner adalah ...",
                options: ["4", "5", "10", "20"],
                answerIndex: 1
              },
              {
                q: "Sebuah perusahaan memiliki fungsi keuntungan K(x) = -x² + 10x - 16, dengan x merupakan jumlah produk yang dihasilkan. Agar keuntungan maksimum, jumlah produk yang harus dihasilkan adalah",
                options: ["2 unit", "4 unit", "5 unit", "10 unit"],
                answerIndex: 2
              },
              {
                q: "Diketahui fungsi f(x) = x² - 6x + 8 pada interval 0 ≤ x ≤ 6. Nilai maksimum global fungsi tersebut adalah ...",
                options: ["-1", "0", "5", "8"],
                answerIndex: 3
              }
            ]
          }
        ]
      },
      {
        id: "12-fis",
        name: "Fisika",
        desc: "Medan Magnet dan Induksi Elektromagnetik",
        chapters: [
          {
            ...makeChapterObj(
              "ch-12-fis-induksi",
              "Bab Medan Magnet dan Induksi Elektromagnetik",
              "Medan magnetik dan induksi elektromagnetik.",
              "assets/kelas12/fisikaxii.pdf",
              "https://phet.colorado.edu/sims/html/fluid-pressure-and-flow/latest/fluid-pressure-and-flow_en.html",
              "",
              [1, 2, 1, 1, 1, 2, 1, 1, 1, 1]
            ),
            questions: [
              {
                q: "Sebuah kawat lurus panjang 0,5 m dialiri arus listrik 4 A dan berada dalam medan magnet homogen 0,2 T. Jika arah arus membentuk sudut 30° terhadap arah medan magnet, besar gaya Lorentz yang dialami kawat tersebut adalah...",
                options: ["0,1 N", "0,2 N", "0,4 N", "0,8 N", "1,6 N"],
                answerIndex: 1
              },
              {
                q: "Suatu kawat lurus berarus listrik diletakkan sejajar (θ = 0°) dengan arah garis-garis gaya medan magnet homogen. Besar gaya magnetik yang bekerja pada kawat tersebut adalah...",
                options: [
                  "Maksimum sebesar B · I · ℓ",
                  "Setengah dari nilai maksimum",
                  "Nol",
                  "Berbanding terbalik dengan kuat arus",
                  "Selalu bernilai negatif"
                ],
                answerIndex: 2
              },
              {
                q: "Dua kawat konduktor lurus sejajar dialiri arus listrik searah dengan kuat arus yang sama. Interaksi magnetik yang terjadi di antara kedua kawat tersebut adalah...",
                options: [
                  "Saling tolak-menolak",
                  "Saling tarik-menarik",
                  "Tidak terjadi gaya apa pun di antara keduanya",
                  "Berputar di tempat tanpa gaya tarik maupun tolak",
                  "Saling menjauh dengan percepatan tak hingga"
                ],
                answerIndex: 1
              },
              {
                q: "Sebuah kawat lurus panjang dialiri arus listrik 6 A. Besar induksi magnetik pada titik yang berjarak tegak lurus 3 cm (3 × 10⁻² m) dari kawat tersebut adalah... (μ₀ = 4π × 10⁻⁷ T·m/A)",
                options: ["2 × 10⁻⁵ T", "4 × 10⁻⁵ T", "6 × 10⁻⁵ T", "8 × 10⁻⁵ T", "1,2 × 10⁻⁴ T"],
                answerIndex: 1
              },
              {
                q: "Sebuah solenoida panjang 0,4 m memiliki 800 lilitan dan dialiri arus 2 A. Besar induksi magnetik di pusat solenoida tersebut adalah... (μ₀ = 4π × 10⁻⁷ T·m/A)",
                options: ["0,4π × 10⁻³ T", "0,8π × 10⁻³ T", "1,6π × 10⁻³ T", "2,0π × 10⁻³ T", "3,2π × 10⁻³ T"],
                answerIndex: 1
              },
              {
                q: "Menurut Hukum Faraday, suatu kumparan dengan 200 lilitan mengalami perubahan fluks magnetik sebesar 0,04 Wb dalam selang waktu 0,5 s. Besar GGL induksi yang timbul pada kumparan tersebut adalah...",
                options: ["4 V", "8 V", "16 V", "32 V", "80 V"],
                answerIndex: 2
              },
              {
                q: "Arah arus induksi yang muncul akibat perubahan fluks magnetik selalu sedemikian rupa sehingga melawan perubahan fluks yang menyebabkannya. Pernyataan ini merupakan inti dari...",
                options: ["Hukum Biot-Savart", "Hukum Lenz", "Hukum Coulomb", "Hukum Hooke", "Hukum Snellius"],
                answerIndex: 1
              },
              {
                q: "Dalam pengelolaan daya listrik pada jaringan transmisi jarak jauh, tegangan listrik dinaikkan menggunakan transformator step-up sebelum ditransmisikan. Alasan utama penggunaan tegangan tinggi pada transmisi jarak jauh adalah...",
                options: [
                  "Menghilangkan hambatan kawat transmisi hingga bernilai nol",
                  "Menekan arus listrik untuk daya yang sama sehingga rugi daya panas (I²R) pada kabel transmisi berkurang",
                  "Mengubah arus bolak-balik (AC) menjadi arus searah (DC) tanpa komponen elektronik",
                  "Menghentikan perubahan fluks magnetik pada generator",
                  "Membuat ukuran inti besi transformator menjadi tidak terbatas"
                ],
                answerIndex: 1
              },
              {
                q: "Penggunaan inti besi berlaminasi (tersusun atas lapisan-lapisan tipis yang terisolasi) pada transformator dalam sistem pengelolaan daya bertujuan untuk...",
                options: [
                  "Memperbesar rugi arus pusar (Eddy current) agar trafo cepat panas",
                  "Mengurangi rugi energi akibat arus pusar (Eddy current) pada inti magnetik",
                  "Menghilangkan kebutuhan akan kumparan primer dan sekunder",
                  "Mengubah frekuensi listrik menjadi nol",
                  "Mencegah terjadinya induksi elektromagnetik"
                ],
                answerIndex: 1
              },
              {
                q: "Dalam pengukuran arus listrik yang sangat besar pada saluran daya, alat ukur seperti Current Transformer (CT) bekerja dengan prinsip induksi elektromagnetik untuk...",
                options: [
                  "Memutus aliran listrik utama secara permanen sebelum pengukuran dilakukan",
                  "Menghasilkan arus sekunder terukur yang proporsional dan terisolasi secara aman dari arus primer yang besar",
                  "Mengukur suhu permukaan kawat tanpa memanfaatkan medan magnet",
                  "Mengubah energi magnetik menjadi energi kimia di dalam baterai",
                  "Mengukur panjang kawat penghantar secara langsung"
                ],
                answerIndex: 1
              }
            ]
          }
        ]
      },
      {
        id: "12-bio",
        name: "Biologi",
        desc: "Mutasi dan Evolusi",
        chapters: [
          {
            ...makeChapterObj(
              "ch-12-bio-evolusi",
              "Bab Mutasi dan Evolusi",
              "Mekanisme mutasi dan teori evolusi.",
              "assets/kelas12/biologixii.pdf",
              "https://phet.colorado.edu/sims/html/natural-selection/latest/natural-selection_en.html",
              "",
              [2, 2, 0, 1, 3, 0, 2, 4, 2, 1]
            ),
            questions: [
              {
                q: "Dalam suatu populasi bakteri pengurai limbah, terjadi perubahan DNA akibat kesalahan saat replikasi. Peristiwa tersebut disebut",
                options: ["Adaptasi", "Seleksi alam", "Mutasi spontan", "Migrasi", "Rekombinasi"],
                answerIndex: 2
              },
              {
                q: "Mutasi pada gen penyandi enzim selulase menghasilkan bakteri yang mampu menguraikan selulosa lebih efektif pada suhu tinggi. Pernyataan yang paling tepat adalah",
                options: [
                  "Semua mutasi pasti menguntungkan organisme.",
                  "Mutasi selalu terjadi karena kebutuhan organisme.",
                  "Mutasi dapat menghasilkan variasi yang menguntungkan dalam kondisi tertentu.",
                  "Mutasi tidak dapat diwariskan kepada keturunan.",
                  "Mutasi selalu menyebabkan kematian organisme."
                ],
                answerIndex: 2
              },
              {
                q: "Sebuah tempat pengolahan limbah mengalami perubahan pH. Sebagian mikroorganisme tidak mampu bertahan, sedangkan mikroorganisme yang toleran terhadap perubahan pH tetap hidup dan berkembang biak. Peristiwa tersebut merupakan contoh",
                options: ["Seleksi alam", "Evolusi buatan", "Fotosintesis", "Adaptasi individu secara langsung", "Kesetimbangan genetik"],
                answerIndex: 0
              },
              {
                q: "Mengapa evolusi dikatakan terjadi pada tingkat populasi, bukan individu?",
                options: [
                  "Karena setiap individu memiliki DNA yang sama.",
                  "Karena evolusi melibatkan perubahan frekuensi alel antargenerasi.",
                  "Karena individu tidak memiliki materi genetik.",
                  "Karena mutasi hanya terjadi pada populasi besar.",
                  "Karena lingkungan tidak mempengaruhi individu."
                ],
                answerIndex: 1
              },
              {
                q: "Dalam suatu populasi bakteri, diketahui frekuensi alel dominan (p) sebesar 0,6 dan alel resesif (q) sebesar 0,4. Berdasarkan hukum Hardy-Weinberg, frekuensi individu heterozigot adalah",
                options: ["0,16", "0,24", "0,36", "0,48", "0,64"],
                answerIndex: 3
              },
              {
                q: "Suatu populasi mikroorganisme memiliki frekuensi alel resesif (q) sebesar 0,3. Berapakah frekuensi individu homozigot resesif?",
                options: ["0,09", "0,18", "0,30", "0,49", "0,70"],
                answerIndex: 0
              },
              {
                q: "Jika frekuensi individu homozigot resesif (q²) adalah 0,16, maka frekuensi alel dominan (p) adalah ...",
                options: ["0,2", "0,4", "0,6", "0,8", "0,84"],
                answerIndex: 2
              },
              {
                q: "Hukum Hardy-Weinberg menyatakan bahwa frekuensi alel dalam populasi akan tetap konstan apabila ...",
                options: [
                  "Terjadi mutasi secara terus-menerus.",
                  "Terjadi seleksi alam yang kuat.",
                  "Terjadi migrasi secara besar-besaran.",
                  "Populasi mengalami perkawinan tidak acak.",
                  "Tidak terdapat mutasi, migrasi, seleksi, dan faktor pengganggu lainnya."
                ],
                answerIndex: 4
              },
              {
                q: "Populasi mikroorganisme memiliki variasi genetik yang tinggi. Ketika lingkungan pengolahan limbah mengalami perubahan suhu, sebagian mikroorganisme tetap mampu bertahan. Hal ini menunjukkan bahwa keanekaragaman genetik ...",
                options: [
                  "Menghilangkan seluruh kemungkinan mutasi.",
                  "Menyebabkan semua individu memiliki sifat identik.",
                  "Meningkatkan peluang populasi bertahan terhadap perubahan lingkungan.",
                  "Menghentikan proses seleksi alam.",
                  "Menghambat reproduksi mikroorganisme."
                ],
                answerIndex: 2
              },
              {
                q: "Pada awal pengolahan limbah, frekuensi alel A dalam populasi adalah 0,4. Setelah beberapa generasi mengalami tekanan seleksi, frekuensinya meningkat menjadi 0,7. Kesimpulan yang tepat adalah",
                options: [
                  "Populasi tidak mengalami perubahan genetik.",
                  "Terjadi perubahan frekuensi alel yang menunjukkan evolusi populasi.",
                  "Semua individu mengalami mutasi yang sama.",
                  "Hukum Hardy-Weinberg selalu terpenuhi.",
                  "Seleksi alam tidak memengaruhi populasi."
                ],
                answerIndex: 1
              }
            ]
          }
        ]
      },
      {
        id: "12-kim",
        name: "Kimia",
        desc: "Polimer",
        chapters: [
          {
            ...makeChapterObj(
              "ch-12-kim-polimer",
              "Bab Polimer",
              "Jenis, pembentukan, dan kegunaan polimer.",
              "assets/kelas12/kimiaxii.pdf",
              "",
              "",
              [1, 2, 1, 2, 1, 1, 1, 3, 1, 2]
            ),
            questions: [
              {
                q: "Dalam proses pembengkakan matriks polimer, NaOH berperan melepaskan ion yang dapat berinteraksi dengan gugus hidroksil pada rantai polimer. Ion tersebut adalah ...",
                options: ["Na⁺", "OH⁻", "H⁺", "Cl⁻", "Ca²⁺"],
                answerIndex: 1
              },
              {
                q: "Reaksi antara EDTA dan ion logam M²⁺ menghasilkan kompleks [M(EDTA)]²⁻. Fungsi utama EDTA dalam proses pemurnian polimer adalah",
                options: [
                  "Mempercepat pembakaran polimer",
                  "Memutus rantai polisakarida",
                  "Mengikat ion logam agar tidak mengendap",
                  "Meningkatkan kadar nitrogen",
                  "Mengubah polimer menjadi monomer"
                ],
                answerIndex: 2
              },
              {
                q: "Hidrogen peroksida (H₂O₂) digunakan dalam proses pemutihan karena dapat ...",
                options: [
                  "Menambahkan pigmen pada polimer",
                  "Menghilangkan warna melalui oksidasi gugus kromofor",
                  "Mengubah selulosa menjadi logam",
                  "Meningkatkan kandungan klorin",
                  "Membentuk rantai polimer baru"
                ],
                answerIndex: 1
              },
              {
                q: "Perekat pati dapat menempel pada permukaan selulosa karena adanya",
                options: ["Ikatan ion", "Ikatan logam", "Ikatan hidrogen", "Ikatan kovalen logam", "Ikatan nuklir"],
                answerIndex: 2
              },
              {
                q: "Salah satu kelemahan utama perekat berbahan dasar pati dibandingkan perekat sintetis PVAc adalah",
                options: [
                  "Tidak dapat terurai secara alami",
                  "Rentan terhadap air",
                  "Mengandung ion logam berat",
                  "Tidak memiliki gugus hidroksil",
                  "Tidak dapat membentuk ikatan hidrogen"
                ],
                answerIndex: 1
              },
              {
                q: "Proses hornification pada daur ulang polimer alami menyebabkan",
                options: [
                  "Serat semakin mudah menyerap air",
                  "Struktur serat menjadi lebih kaku dan kemampuan menyerap air menurun",
                  "Jumlah nitrogen meningkat drastis",
                  "Polimer berubah menjadi logam",
                  "Seluruh rantai polimer menjadi lebih panjang"
                ],
                answerIndex: 1
              },
              {
                q: "Dalam proses pengomposan, enzim selulase berfungsi untuk ...",
                options: [
                  "Mengubah karbon dioksida menjadi oksigen",
                  "Menghidrolisis ikatan glikosidik pada selulosa",
                  "Menghasilkan ion logam",
                  "Menghambat pertumbuhan mikroorganisme",
                  "Mengubah nitrogen menjadi karbon"
                ],
                answerIndex: 1
              },
              {
                q: "Perhatikan persamaan reaksi berikut:\nC₆H₁₀O₅ + 6O₂ → 6CO₂ + 5H₂O + Energi\nProses tersebut merupakan",
                options: ["Pembakaran tidak sempurna", "Pirolisis", "Pengomposan anaerob", "Oksidasi aerobik", "Polimerisasi"],
                answerIndex: 3
              },
              {
                q: "Jika pembakaran limbah organik berlangsung dengan jumlah oksigen terbatas, salah satu zat berbahaya yang dapat terbentuk adalah",
                options: ["O₂", "CO", "H₂O", "NaOH", "Ca²⁺"],
                answerIndex: 1
              },
              {
                q: "Penerapan prinsip Green Chemistry dalam pengolahan limbah bertujuan untuk",
                options: [
                  "Memperbanyak penggunaan bahan kimia berbahaya",
                  "Meningkatkan jumlah limbah industri",
                  "Mengurangi penggunaan bahan berbahaya dan mencegah pencemaran",
                  "Mempercepat pembakaran tanpa memperhatikan emisi",
                  "Menghilangkan seluruh proses daur ulang"
                ],
                answerIndex: 2
              }
            ]
          }
        ]
      }
    ]
  }
};

// ============================================================================
// 3. STATE PERSISTENCE PER AKUN SISWA & GURU + HAK AKSES ROLE
// ============================================================================
const DB_KEY = "digiquest_v3_db";

function isTeacherSession() {
  return Boolean(db.session && db.session.role === "teacher");
}

function isStudentSession() {
  return Boolean(db.session && db.session.role === "student");
}

function hideTeacherButtonsForStudent() {
  if (isTeacherSession()) return;
  ["btnToggleAddSubjectModal", "btnToggleAddChapterBox", "btnTeacherPlusInCourse"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn && btn.parentNode) {
      btn.parentNode.removeChild(btn);
    }
  });
}

function setElementVisibility(el, visible, displayStyle = "inline-flex") {
  if (!el) return;
  el.hidden = !visible;
  el.style.display = visible ? displayStyle : "none";
}

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

function createStudentAccount(nisn) {
  return {
    nisn,
    gender: "boy",
    outfit: "serviam",
    streak: 1,
    lastActiveDay: getTodayKey(),
    todayKey: getTodayKey(),
    todayStudySeconds: 0,
    completedQuizzes: {}
  };
}

function ensureStudentRoom(nisn) {
  const roomId = `room-anak-${nisn}`;
  let room = db.rooms.find((r) => r.id === roomId);
  if (!room) {
    room = {
      id: roomId,
      nisn,
      title: `Konseling Privat • Siswa ${nisn}`,
      badge: `Anonim • NISN ${nisn}`,
      messages: [
        {
          sender: "SMA Santa Maria Surabaya",
          isTeacher: true,
          text: `Ruang konseling privat khusus untuk akun siswa ${nisn} (tidak tercampur dengan siswa lain).`
        }
      ]
    };
    db.rooms.push(room);
  }
  return room;
}

function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Gagal memuat data:", e);
  }
  return {
    session: null,
    curriculum: INITIAL_CURRICULUM,
    students: {},
    gradeSubmissions: [],
    rooms: []
  };
}

let db = loadDb();

function syncCurriculumWithInitial() {
  const fresh = JSON.parse(JSON.stringify(INITIAL_CURRICULUM));
  const oldCur = db && db.curriculum ? db.curriculum : {};

  [10, 11, 12].forEach((gradeKey) => {
    const oldSubjects = oldCur[gradeKey] && Array.isArray(oldCur[gradeKey].subjects) ? oldCur[gradeKey].subjects : [];
    fresh[gradeKey].subjects = fresh[gradeKey].subjects.map((newSubj) => {
      const matchedOld = oldSubjects.find((s) => s.id === newSubj.id);
      const firstNewCh = newSubj.chapters[0];
      if (matchedOld && Array.isArray(matchedOld.chapters) && matchedOld.chapters.length > 0) {
        const matchedOldCh = matchedOld.chapters.find((c) => c.id === firstNewCh.id) || matchedOld.chapters[0];
        if (matchedOldCh.pdfUrl && matchedOldCh.pdfUrl.startsWith("data:")) {
          firstNewCh.pdfUrl = matchedOldCh.pdfUrl;
        }
        firstNewCh.sharedItems = Array.isArray(matchedOldCh.sharedItems) ? matchedOldCh.sharedItems : [];
      }
      newSubj.chapters = [firstNewCh];
      return newSubj;
    });
  });

  db.curriculum = fresh;
}

syncCurriculumWithInitial();

let currentGrade = 10;
let currentSubject = null;
let currentChapter = null;
let activeRoomId = db.rooms[0] ? db.rooms[0].id : "room-konseling-umum";
let gradesFilterGrade = "ALL";

let studyTickInterval = null;
let isInActiveLearningTab = false;

// ============================================================================
// AUTO LOGOUT SETELAH 1 JAM (3600000 MS) TIDAK ADA AKTIVITAS
// ============================================================================
const ONE_HOUR_MS = 60 * 60 * 1000;
let idleLogoutTimer = null;

function resetIdleLogoutTimer() {
  if (idleLogoutTimer) {
    clearTimeout(idleLogoutTimer);
    idleLogoutTimer = null;
  }
  if (!db.session) return;
  idleLogoutTimer = setTimeout(() => {
    if (!db.session) return;
    setLearningTimerActive(false);
    db.session = null;
    document.getElementById("teacherPassInput").value = "";
    saveDb();
    showScreen("screenWelcome");
    alert("Sesi berakhir otomatis karena tidak ada aktivitas selama 1 jam. Silakan login kembali.");
  }, ONE_HOUR_MS);
}

["click", "keydown", "mousemove", "scroll", "touchstart"].forEach((evtName) => {
  window.addEventListener(evtName, resetIdleLogoutTimer, { passive: true });
});

function saveDb() {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
  resetIdleLogoutTimer();
  refreshAllTimeAndStreakDisplays();
  refreshHud();
}

function getStudentProfile() {
  if (!isStudentSession()) return null;
  const nisn = db.session.nisn;
  if (!db.students[nisn]) {
    db.students[nisn] = createStudentAccount(nisn);
  }
  const prof = db.students[nisn];
  const today = getTodayKey();
  if (prof.lastActiveDay !== today) {
    prof.streak = (prof.streak || 0) + 1;
    prof.lastActiveDay = today;
  }
  if (prof.todayKey !== today) {
    prof.todayKey = today;
    prof.todayStudySeconds = 0;
  }
  return prof;
}

function formatHms(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

function formatReadableHours(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const remS = s % 60;
  return `${h} jam ${m} menit ${remS} detik`;
}

function refreshAllTimeAndStreakDisplays() {
  const prof = getStudentProfile();
  const streakVal = prof ? prof.streak : 0;
  const todaySec = prof ? prof.todayStudySeconds : 0;

  document.querySelectorAll("#homeStreakDaysRow .day-pill").forEach((pill) => {
    const dayNum = Number(pill.dataset.day);
    const reached = streakVal >= dayNum;
    pill.classList.toggle("reached", reached);
  });

  document.getElementById("homeStreakSummary").textContent = `Streak saat ini: ${streakVal} hari / 7 hari (1 minggu)`;
  document.getElementById("homeTodayStudyText").textContent = formatReadableHours(todaySec);
}

function refreshHud() {
  const hud = document.getElementById("hudBar");
  const welcomeActive = document.getElementById("screenWelcome")?.classList.contains("active");
  if (!db.session || welcomeActive) {
    setElementVisibility(hud, false, "flex");
    return;
  }
  setElementVisibility(hud, true, "flex");

  const streakChip = document.getElementById("hudStreakChip");
  const timerPrefix = document.getElementById("hudTimerPrefix");

  if (isStudentSession()) {
    const prof = getStudentProfile();
    if (streakChip) streakChip.style.display = "inline-flex";
    if (timerPrefix) timerPrefix.textContent = "Hari ini:";
    document.getElementById("hudStreak").textContent = prof.streak;
    document.getElementById("hudStudyTime").textContent = formatHms(prof.todayStudySeconds);
  } else {
    if (streakChip) streakChip.style.display = "none";
    if (timerPrefix) timerPrefix.textContent = "Akun:";
    document.getElementById("hudStudyTime").textContent = SITE_CONFIG.teacherAccountName;
  }
}

function setLearningTimerActive(active) {
  isInActiveLearningTab = Boolean(active && isStudentSession());
  if (isInActiveLearningTab && !studyTickInterval) {
    studyTickInterval = setInterval(() => {
      if (!isInActiveLearningTab) return;
      const prof = getStudentProfile();
      if (!prof) return;
      prof.todayStudySeconds += 1;
      localStorage.setItem(DB_KEY, JSON.stringify(db));
      resetIdleLogoutTimer();
      document.getElementById("hudStudyTime").textContent = formatHms(prof.todayStudySeconds);
      document.getElementById("homeTodayStudyText").textContent = formatReadableHours(prof.todayStudySeconds);
    }, 1000);
  } else if (!isInActiveLearningTab && studyTickInterval) {
    clearInterval(studyTickInterval);
    studyTickInterval = null;
  }
}

// ============================================================================
// 4. KARAKTER SERAGAM SERVIAM
// ============================================================================
function getOutfitPalette(outfit) {
  switch (outfit) {
    case "mint":
      return { shirt: "#CFE2DE", stroke: "#5A9B8E", accent: "#67B6A7" };
    case "lavender":
      return { shirt: "#DCE0FF", stroke: "#747FE8", accent: "#959EF9" };
    case "coral":
      return { shirt: "#FFE2E2", stroke: "#D95353", accent: "#FF6B6B" };
    default:
      return { shirt: "#E9ECEF", stroke: "#CBD5E1", accent: "#5D9B66" };
  }
}

function getServiamSvg(gender, size = 135, outfit = "serviam") {
  const isGirl = gender === "girl";
  const pal = getOutfitPalette(outfit);
  return `
    <svg width="${size}" height="${size * 1.28}" viewBox="0 0 160 205" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="193" rx="34" ry="7" fill="#27293D" fill-opacity="0.16"/>
      ${
        isGirl
          ? `<path d="M48 48C44 82 44 116 52 132H108C116 116 116 82 112 48C108 26 95 17 80 17C65 17 52 26 48 48Z" fill="#231F20"/>`
          : ""
      }
      <rect x="62" y="150" width="13" height="32" rx="5" fill="#FCD5B5"/>
      <rect x="85" y="150" width="13" height="32" rx="5" fill="#FCD5B5"/>
      <rect x="62" y="168" width="13" height="12" fill="#9CA3AF"/>
      <rect x="85" y="168" width="13" height="12" fill="#9CA3AF"/>
      <path d="M57 180H77V189C77 191.2 75.2 193 73 193H57V180Z" fill="#1F2937"/>
      <path d="M83 180H103V189C103 191.2 101.2 193 99 193H83V180Z" fill="#1F2937"/>
      ${
        isGirl
          ? `<path d="M54 118H106L115 156H45L54 118Z" fill="${outfit === "serviam" ? "#5D9B66" : pal.accent}" stroke="#3E7346" stroke-width="1.5"/>
             <line x1="65" y1="119" x2="60" y2="156" stroke="#FFFFFF" stroke-width="1.6" stroke-opacity="0.75"/>
             <line x1="80" y1="119" x2="80" y2="156" stroke="#FFFFFF" stroke-width="1.6" stroke-opacity="0.75"/>
             <line x1="95" y1="119" x2="100" y2="156" stroke="#FFFFFF" stroke-width="1.6" stroke-opacity="0.75"/>
             <line x1="49" y1="132" x2="111" y2="132" stroke="#2D5A34" stroke-width="1.6" stroke-opacity="0.65"/>
             <line x1="47" y1="145" x2="113" y2="145" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.75"/>`
          : `<path d="M56 118H104V158H84V138H76V158H56V118Z" fill="#C9B08A" stroke="#A68C65" stroke-width="1.5"/>
             <rect x="55" y="116" width="50" height="7" rx="2" fill="#1F2937"/>
             <rect x="75" y="115" width="10" height="9" rx="1.5" fill="#E5E7EB"/>`
      }
      <rect x="37" y="83" width="16" height="36" rx="8" fill="${pal.shirt}" stroke="${pal.stroke}" stroke-width="1.5"/>
      <rect x="107" y="83" width="16" height="36" rx="8" fill="${pal.shirt}" stroke="${pal.stroke}" stroke-width="1.5"/>
      <circle cx="45" cy="121" r="6" fill="#FCD5B5"/>
      <circle cx="115" cy="121" r="6" fill="#FCD5B5"/>
      <rect x="52" y="79" width="56" height="42" rx="10" fill="${pal.shirt}" stroke="${pal.stroke}" stroke-width="1.5"/>
      <rect x="57" y="88" width="17" height="6" rx="1.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="0.9"/>
      <rect x="89" y="94" width="12" height="13" rx="2" fill="#CBD5E1"/>
      <rect x="91" y="88" width="7" height="4" rx="0.8" fill="#EF4444"/>
      <rect x="91" y="90" width="7" height="2" fill="#FFFFFF"/>
      <path d="M66 79L80 91L72 96L62 83Z" fill="#F8FAFC" stroke="#CBD5E1"/>
      <path d="M94 79L80 91L88 96L98 83Z" fill="#F8FAFC" stroke="#CBD5E1"/>
      ${
        isGirl
          ? `<path d="M76 90H84L86 115L80 120L74 115L76 90Z" fill="${outfit === "serviam" ? "#5D9B66" : pal.accent}" stroke="#3E7346" stroke-width="1.2"/>
             <line x1="75" y1="101" x2="85" y2="101" stroke="#FFFFFF" stroke-width="1.3"/>
             <line x1="74" y1="110" x2="86" y2="110" stroke="#FFFFFF" stroke-width="1.3"/>`
          : `<path d="M77 90H83L84 114L80 119L76 114L77 90Z" fill="#C9B08A" stroke="#9C825B" stroke-width="1.2"/>`
      }
      <rect x="73" y="68" width="14" height="13" rx="5" fill="#FCD5B5"/>
      <circle cx="80" cy="49" r="26" fill="#FCD5B5"/>
      ${
        isGirl
          ? `<path d="M53 49C53 28 65 19 80 19C95 19 107 28 107 49C107 55 106 62 104 68C101 52 94 40 84 37C75 41 64 43 55 43C54 45 53 47 53 49Z" fill="#231F20"/>`
          : `<path d="M53 47C53 29 65 19 80 19C95 19 107 29 107 47C103 37 95 33 86 34C79 35 72 40 64 40C59 40 55 43 53 47Z" fill="#1C1917"/>`
      }
      <circle cx="71" cy="50" r="2.7" fill="#1E293B"/>
      <circle cx="89" cy="50" r="2.7" fill="#1E293B"/>
      <circle cx="65" cy="55" r="3.5" fill="#FF6B6B" fill-opacity="0.32"/>
      <circle cx="95" cy="55" r="3.5" fill="#FF6B6B" fill-opacity="0.32"/>
      <path d="M74 59C76.5 62.5 83.5 62.5 86 59" stroke="#9A3412" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `;
}

// ============================================================================
// 5. IDENTITAS SITUS & NAVIGASI SCREEN
// ============================================================================
function applySiteIdentity() {
  const logoImg = document.getElementById("siteLogoImg");
  const logoBadge = document.getElementById("siteLogoBadge");
  const exts = [".jpg", ".jpeg", ".png", ".webp", ".svg"];
  let extIdx = 0;

  if (logoImg) {
    logoImg.alt = `Logo ${SITE_CONFIG.siteName}`;
    logoImg.src = `${SITE_CONFIG.logoAssetBase}${exts[extIdx]}`;
    logoImg.onerror = () => {
      extIdx += 1;
      if (extIdx < exts.length) {
        logoImg.src = `${SITE_CONFIG.logoAssetBase}${exts[extIdx]}`;
      } else {
        logoImg.hidden = true;
        if (logoBadge) {
          logoBadge.textContent = SITE_CONFIG.logoText;
          logoBadge.hidden = false;
        }
      }
    };
  }

  document.getElementById("siteNameTitle").textContent = SITE_CONFIG.siteName;
  document.getElementById("siteTagline").textContent = SITE_CONFIG.tagline;
  document.title = `${SITE_CONFIG.siteName} — Portal Pembelajaran`;
}

function showScreen(screenId) {
  if (screenId !== "screenChapterDetail") {
    setLearningTimerActive(false);
  }
  hideTeacherButtonsForStudent();
  document.querySelectorAll(".screen").forEach((el) => el.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) target.classList.add("active");
  refreshHud();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================================================================
// 6. BERANDA AWAL & HALAMAN LOGIN TERPISAH
// ============================================================================
function initLogin() {
  document.getElementById("teacherPassInput").value = "";

  document.getElementById("goToLoginPageBtn").addEventListener("click", () => {
    showScreen("screenLogin");
    document.getElementById("nisnInput").focus();
  });

  document.getElementById("btnBackToWelcome").addEventListener("click", () => {
    showScreen("screenWelcome");
  });

  document.querySelectorAll(".role-tab[data-role]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".role-tab[data-role]").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const isStudent = tab.dataset.role === "student";
      document.getElementById("studentLoginForm").classList.toggle("active", isStudent);
      document.getElementById("teacherLoginForm").classList.toggle("active", !isStudent);
    });
  });

  document.getElementById("studentLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const nisnStr = document.getElementById("nisnInput").value.trim();
    const dobStr = document.getElementById("dobInput").value.trim();
    const errEl = document.getElementById("studentLoginError");

    const nisnNum = Number(nisnStr);
    if (!/^\d{5}$/.test(nisnStr) || nisnNum < SITE_CONFIG.minNisn || nisnNum > SITE_CONFIG.maxNisn) {
      errEl.textContent = "NISN harus angka 16000 sampai 16999.";
      return;
    }
    if (dobStr !== SITE_CONFIG.defaultDob) {
      errEl.textContent = `Tanggal lahir default adalah ${SITE_CONFIG.defaultDob}.`;
      return;
    }

    errEl.textContent = "";
    if (!db.students[nisnStr]) {
      db.students[nisnStr] = createStudentAccount(nisnStr);
    }
    db.session = { role: "student", nisn: nisnStr };
    saveDb();
    hideTeacherButtonsForStudent();
    enterCharacterScreen();
  });

  document.getElementById("teacherLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const passVal = document.getElementById("teacherPassInput").value.trim();
    const errEl = document.getElementById("teacherLoginError");
    if (!passVal) {
      errEl.textContent = "Silakan ketik password guru terlebih dahulu.";
      return;
    }
    errEl.textContent = "";
    document.getElementById("teacherPassInput").value = "";
    db.session = { role: "teacher", teacherName: SITE_CONFIG.teacherAccountName };
    saveDb();
    openTeacherDashboard();
  });

  document.getElementById("btnLogout").addEventListener("click", () => {
    setLearningTimerActive(false);
    db.session = null;
    document.getElementById("teacherPassInput").value = "";
    saveDb();
    showScreen("screenWelcome");
  });
}

// ============================================================================
// 7. PILIH KARAKTER & PETA HUTAN (SISWA)
// ============================================================================
function enterCharacterScreen() {
  document.getElementById("charPreviewBoy").innerHTML = getServiamSvg("boy", 120, "serviam");
  document.getElementById("charPreviewGirl").innerHTML = getServiamSvg("girl", 120, "serviam");
  showScreen("screenCharacter");
}

function initCharacterPick() {
  document.querySelectorAll(".pick-char-btn").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const prof = getStudentProfile();
      if (!prof) return;
      prof.gender = btn.dataset.gender;
      prof.outfit = "serviam";
      saveDb();
      enterForestScreen();
    });
  });

  document.querySelectorAll(".char-card").forEach((card) => {
    card.addEventListener("click", () => {
      const prof = getStudentProfile();
      if (!prof) return;
      prof.gender = card.dataset.gender;
      prof.outfit = "serviam";
      saveDb();
      enterForestScreen();
    });
  });
}

function enterForestScreen() {
  function initSnowEffect() {
    const map = document.getElementById('jungleMap');
    if (!map) return;
    
    // Hapus salju lama jika ada agar tidak menumpuk
    map.querySelectorAll('.snowflake').forEach(el => el.remove());

    // Buat 20 butiran salju acak
    for (let i = 0; i < 20; i++) {
      const snow = document.createElement('div');
      snow.className = 'snowflake';
      snow.innerHTML = '❄';
      snow.style.left = Math.random() * 100 + '%';
      snow.style.animationDuration = (Math.random() * 3 + 2) + 's';
      snow.style.fontSize = (Math.random() * 0.5 + 0.8) + 'rem';
      snow.style.opacity = Math.random();
      map.appendChild(snow);
    }
  }

  const prof = getStudentProfile();
  if (!prof) return;

  document.getElementById("metaGrade10").textContent = `${db.curriculum[10].subjects.length} Mapel`;
  document.getElementById("metaGrade11").textContent = `${db.curriculum[11].subjects.length} Mapel`;
  document.getElementById("metaGrade12").textContent = `${db.curriculum[12].subjects.length} Mapel`;

  document.getElementById("forestNisnLabel").textContent = prof.nisn;
  const walker = document.getElementById("forestWalker");
  walker.style.left = "11%";
  walker.style.top = "58%";
  walker.classList.remove("walking");
  document.getElementById("forestWalkerSvg").innerHTML = getServiamSvg(prof.gender, 88, prof.outfit || "serviam");
  document.getElementById("walkerSpeech").textContent = "Hai! Klik emot kelas!";
  
  initSnowEffect(); // ❄️ PANGGIL DI SINI AGAR EFEK SALJU JATUHNYA MUNCUL!
  
  showScreen("screenForest");
}

let isWalkingToEmote = false;

function walkToEmoteThenOpenGrade(grade, targetLeft, targetTop) {
  if (isWalkingToEmote) return;
  isWalkingToEmote = true;

  const walker = document.getElementById("forestWalker");
  const speech = document.getElementById("walkerSpeech");
  walker.classList.add("walking");
  speech.textContent = `Jalan ke emot Kelas ${grade}...`;
  walker.style.left = targetLeft;
  walker.style.top = targetTop;

  setTimeout(() => {
    walker.classList.remove("walking");
    isWalkingToEmote = false;
    openGradeSubjects(grade);
  }, 1000);
}

function initForest() {
  document.getElementById("nodeGrade10").addEventListener("click", () => walkToEmoteThenOpenGrade(10, "17%", "73%"));
  document.getElementById("nodeGrade11").addEventListener("click", () => walkToEmoteThenOpenGrade(11, "48%", "43%"));
  document.getElementById("nodeGrade12").addEventListener("click", () => walkToEmoteThenOpenGrade(12, "84%", "55%"));
  document.getElementById("btnBackToChar").addEventListener("click", enterCharacterScreen);
}

// ============================================================================
// 8. BERANDA GURU RAPI & HALAMAN NILAI SISWA (KELAS -> MAPEL -> BAB)
// ============================================================================
function openTeacherDashboard() {
  document.getElementById("tCountGrade10").textContent = `${db.curriculum[10].subjects.length} Mapel`;
  document.getElementById("tCountGrade11").textContent = `${db.curriculum[11].subjects.length} Mapel`;
  document.getElementById("tCountGrade12").textContent = `${db.curriculum[12].subjects.length} Mapel`;
  showScreen("screenTeacherDash");
}

function openTeacherGradesScreen() {
  gradesFilterGrade = "ALL";
  document.querySelectorAll("#gradesGradeFilterRow .role-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.gfilter === "ALL");
  });
  renderTeacherGrades();
  showScreen("screenTeacherGrades");
}

function renderTeacherGrades() {
  const list = document.getElementById("teacherGradesList");
  list.innerHTML = "";

  const filtered = db.gradeSubmissions.filter((sub) => {
    if (gradesFilterGrade === "ALL") return true;
    return sub.gradeLabel === `Kelas ${gradesFilterGrade}`;
  });

  if (!filtered.length) {
    list.innerHTML = `<div class="content-card"><p class="muted-small">Belum ada hasil latihan soal siswa untuk kategori kelas ini.</p></div>`;
    return;
  }

  filtered.forEach((sub) => {
    const card = document.createElement("div");
    card.className = "grade-sub-card";

    const hasLockedComment = Boolean(sub.teacherComment && sub.teacherComment.trim() !== "");

    card.innerHTML = `
      <div class="grade-meta-tags">
        <span class="pill-cute">${sub.gradeLabel}</span>
        <span class="pill-cute">Mapel: ${sub.subjectName}</span>
        <span class="pill-cute">Bab: ${sub.chapterTitle}</span>
      </div>
      <div style="margin-top: 8px;">
        <strong>NISN ${sub.nisn}</strong> • Nilai Benar: <strong>${sub.correctCount}/10</strong>
      </div>
      ${
        hasLockedComment
          ? `<div class="locked-comment-box">🔒 Komentar Guru (Tersimpan Permanen): "${sub.teacherComment}"</div>`
          : `<div class="comment-save-row">
               <input type="text" placeholder="Tulis komentar nilai siswa (sekali save terkunci permanen)..." />
               <button type="button" class="btn btn-mint btn-sm">Save Komentar</button>
             </div>`
      }
    `;

    if (!hasLockedComment) {
      card.querySelector("button").addEventListener("click", () => {
        if (!isTeacherSession()) return;
        const inp = card.querySelector("input");
        const val = inp.value.trim();
        if (!val) {
          alert("Isi komentar terlebih dahulu sebelum menyimpan.");
          return;
        }
        sub.teacherComment = val;
        if (db.students[sub.nisn] && db.students[sub.nisn].completedQuizzes[sub.chapterId]) {
          db.students[sub.nisn].completedQuizzes[sub.chapterId].teacherComment = val;
        }
        saveDb();
        renderTeacherGrades();
      });
    }

    list.appendChild(card);
  });
}

// ============================================================================
// 9. MAPEL, BAB, & SHARING (MURID HANYA BISA PAKAI SHARING MATERI)
// ============================================================================
function openGradeSubjects(grade) {
  currentGrade = Number(grade);
  const gData = db.curriculum[currentGrade];
  const canManageCourse = isTeacherSession();
  const backForestBtn = document.getElementById("btnBackToForest");
  
  if (backForestBtn) {
    backForestBtn.textContent = canManageCourse ? "Kembali ke Beranda Guru" : "← Kembali ke Beranda";
  }

  const addSubBtn = document.getElementById("btnToggleAddSubjectModal");
  const createSubBox = document.getElementById("teacherCreateSubjectBox");
  setElementVisibility(addSubBtn, canManageCourse, "inline-flex");
  setElementVisibility(createSubBox, false, "block");
  if (canManageCourse) {
    document.getElementById("createSubGradeTitle").textContent = gData.label;
  }

  document.getElementById("subjectsGradeBadge").textContent = gData.label;
  document.getElementById("subjectsHeading").textContent = `Mata Pelajaran — ${gData.label}`;
  document.getElementById("subjectsSubheading").textContent = "";

  const grid = document.getElementById("subjectsGrid");
  grid.innerHTML = "";

  gData.subjects.forEach((subj) => {
    const card = document.createElement("div");
    card.className = "subject-tile";
    card.innerHTML = `
      <div>
        <span class="pill-cute">${subj.chapters.length} Bab</span>
        <h3 style="margin-top:6px;">${subj.name}</h3>
        <p>${subj.desc}</p>
      </div>
      <button type="button" class="btn btn-lav btn-sm full-w">Buka Folder Bab →</button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      currentSubject = subj;
      openSubjectChapters();
    });
    grid.appendChild(card);
  });

  showScreen("screenSubjects");
  hideTeacherButtonsForStudent();
}

function openSubjectChapters() {
  const gData = db.curriculum[currentGrade];
  const canManageCourse = isTeacherSession();

  document.getElementById("chaptersSubjectBadge").textContent = `${gData.label} • ${currentSubject.name}`;
  document.getElementById("chaptersHeading").textContent = `Folder Bab — ${currentSubject.name}`;
  document.getElementById("chaptersSubheading").textContent = "";

  const addChBtn = document.getElementById("btnToggleAddChapterBox");
  const createChBox = document.getElementById("teacherCreateChapterBox");
  setElementVisibility(addChBtn, canManageCourse, "inline-flex");
  setElementVisibility(createChBox, false, "block");
  if (canManageCourse) {
    document.getElementById("createChapterSubTitle").textContent = `${gData.label} • ${currentSubject.name}`;
  }

  const list = document.getElementById("chaptersList");
  list.innerHTML = "";

  currentSubject.chapters.forEach((ch) => {
    const row = document.createElement("div");
    row.className = "chapter-row-card";

    let badgeText = "📂 Folder Bab • PDF • Latsol (10)";
    if (isStudentSession()) {
      const prof = getStudentProfile();
      const rec = prof.completedQuizzes[ch.id];
      if (rec) {
        badgeText = `Selesai: ${rec.correctCount}/10 benar`;
      }
    }

    row.innerHTML = `
      <div>
        <span class="pill-cute">${badgeText}</span>
        <h3 style="margin-top: 6px;">${ch.title}</h3>
      </div>
      <button type="button" class="btn btn-mint btn-sm">Buka Bab →</button>
    `;
    row.querySelector("button").addEventListener("click", () => openChapterDetail(ch));
    list.appendChild(row);
  });

  showScreen("screenChapters");
  hideTeacherButtonsForStudent();
}

function openChapterDetail(chapter) {
  currentChapter = chapter;
  const gData = db.curriculum[currentGrade];
  const canManageCourse = isTeacherSession();

  document.getElementById("detailChapterBadge").textContent = currentSubject.name;
  document.getElementById("detailChapterKicker").textContent = `${gData.label} • ${currentSubject.name}`;
  document.getElementById("detailChapterTitle").textContent = chapter.title;
  const detailDescEl = document.getElementById("detailChapterDesc");
  detailDescEl.textContent = "";
  detailDescEl.style.display = "none";

  const plusBtn = document.getElementById("btnTeacherPlusInCourse");
  const uploadBox = document.getElementById("teacherCourseUploadBox");
  setElementVisibility(plusBtn, canManageCourse, "inline-flex");
  setElementVisibility(uploadBox, false, "block");

  const pdfLabel = document.getElementById("pdfPathCaption");
  const openBtn = document.getElementById("openPdfNewTabBtn");

  if (chapter.pdfUrl) {
    if (pdfLabel) {
      pdfLabel.textContent = "";
      pdfLabel.style.display = "none";
    }
    openBtn.href = chapter.pdfUrl;
    openBtn.style.display = "inline-flex";
  } else {
    if (pdfLabel) {
      pdfLabel.textContent = "Belum ada file PDF materi utama untuk bab ini";
      pdfLabel.style.display = "block";
    }
    openBtn.style.display = "none";
  }

  const simBtn = document.getElementById("simLinkBtn");
  const simDesc = document.getElementById("simDescText");
  document.getElementById("simTitleHeading").textContent = `Simulasi / Praktik — ${chapter.title}`;
  if (chapter.simUrl) {
    simBtn.href = chapter.simUrl;
    simBtn.style.display = "inline-flex";
    simDesc.textContent = "";
    simDesc.style.display = "none";
  } else {
    simBtn.style.display = "none";
    simDesc.textContent = "Belum ada link simulasi untuk bab ini.";
    simDesc.style.display = "block";
  }

  const shareForm = document.getElementById("chapterShareForm");
  const shareNote = document.getElementById("sharingRoleNote");
  if (canManageCourse) {
    shareForm.style.display = "none";
    shareNote.textContent = "Mode Guru: Gunakan tombol '➕ Upload Materi / Konten Bab' di kanan atas untuk mengunggah materi utama bab.";
  } else {
    shareForm.style.display = "block";
    shareNote.innerHTML = "Fitur <strong>Materi Tambahan & Sharing</strong>: kirim lampiran atau link (<strong>Materi</strong>, <strong>Latihan Soal</strong>, atau <strong>Simulasi</strong>) pada bab ini.";
  }

  renderChapterQuiz();
  renderChapterSharedItems();
  switchChapterTab("tabPdfMateri");
  showScreen("screenChapterDetail");
  hideTeacherButtonsForStudent();
}

function switchChapterTab(tabId) {
  document.querySelectorAll(".d-tab").forEach((b) => b.classList.toggle("active", b.dataset.dtab === tabId));
  document.querySelectorAll(".d-panel").forEach((p) => p.classList.toggle("active", p.id === tabId));

  const countedTabs = ["tabPdfMateri", "tabLatihanSoal", "tabSimulasi"];
  setLearningTimerActive(countedTabs.includes(tabId));
}

function renderChapterQuiz() {
  const banner = document.getElementById("quizStatusBanner");
  const form = document.getElementById("quizForm");
  form.innerHTML = "";

  const isStudent = isStudentSession();
  const prof = isStudent ? getStudentProfile() : null;
  const saved = prof ? prof.completedQuizzes[currentChapter.id] : null;

  if (!isStudent) {
    banner.className = "info-banner";
    banner.textContent = "Mode Guru: Menampilkan 10 soal & kunci jawaban bab ini.";
  } else if (saved) {
    banner.className = "info-banner done";
    banner.textContent = `Selesai! Jawaban benar: ${saved.correctCount}/10 soal.${
      saved.teacherComment ? ` | Komentar Guru: "${saved.teacherComment}"` : ""
    }`;
  } else {
    banner.className = "info-banner";
    banner.textContent = "Kerjakan 10 soal latihan pada bab ini lalu tekan tombol Kumpulkan.";
  }

  currentChapter.questions.forEach((qItem, qIdx) => {
    const card = document.createElement("div");
    card.className = "q-card";

    let optsHtml = "";
    qItem.options.forEach((optText, oIdx) => {
      let cls = "";
      let badge = "";
      if (!isStudent || saved) {
        if (oIdx === qItem.answerIndex) {
          cls = "is-right";
          badge = " ✓ (Kunci)";
        } else if (saved && saved.answers[qIdx] === oIdx) {
          cls = "is-wrong";
          badge = " ✕";
        }
      }

      const checkedAttr = saved && saved.answers[qIdx] === oIdx ? "checked" : "";
      const disabledAttr = !isStudent || saved ? "disabled" : "";

      optsHtml += `
        <label class="q-opt ${cls}">
          <input type="radio" name="ch_q_${qIdx}" value="${oIdx}" ${checkedAttr} ${disabledAttr} />
          <span><strong>${["A", "B", "C", "D", "E"][oIdx] || String.fromCharCode(65 + oIdx)}.</strong> ${optText}${badge}</span>
        </label>
      `;
    });

    card.innerHTML = `
      <div class="q-title">${qIdx + 1}. ${qItem.q}</div>
      <div class="q-opts">${optsHtml}</div>
    `;
    form.appendChild(card);
  });

  if (isStudent && !saved) {
    const submitDiv = document.createElement("div");
    submitDiv.style.textAlign = "right";
    submitDiv.innerHTML = `<button type="submit" class="btn btn-lav btn-lg">Kumpulkan Jawaban</button>`;
    form.appendChild(submitDiv);

    form.onsubmit = (e) => {
      e.preventDefault();
      submitChapterQuiz();
    };
  } else {
    form.onsubmit = null;
  }
}

function submitChapterQuiz() {
  const prof = getStudentProfile();
  if (!prof || !currentChapter) return;

  const qs = currentChapter.questions;
  const answers = [];

  for (let i = 0; i < qs.length; i++) {
    const chosen = document.querySelector(`input[name="ch_q_${i}"]:checked`);
    if (!chosen) {
      alert(`Soal nomor ${i + 1} belum dijawab.`);
      return;
    }
    answers.push(Number(chosen.value));
  }

  let correctCount = 0;
  qs.forEach((q, idx) => {
    if (answers[idx] === q.answerIndex) correctCount++;
  });

  prof.completedQuizzes[currentChapter.id] = {
    answers,
    correctCount,
    teacherComment: ""
  };

  const subId = `${prof.nisn}_${currentChapter.id}`;
  const existingIdx = db.gradeSubmissions.findIndex((s) => s.id === subId);
  const entry = {
    id: subId,
    nisn: prof.nisn,
    gradeLabel: db.curriculum[currentGrade].label,
    subjectName: currentSubject.name,
    chapterId: currentChapter.id,
    chapterTitle: currentChapter.title,
    correctCount,
    teacherComment: ""
  };

  if (existingIdx >= 0) {
    entry.teacherComment = db.gradeSubmissions[existingIdx].teacherComment || "";
    db.gradeSubmissions[existingIdx] = entry;
  } else {
    db.gradeSubmissions.unshift(entry);
  }

  saveDb();
  alert(`Selesai! Kamu menjawab benar ${correctCount}/10 soal.`);
  renderChapterQuiz();
}

function readUploadedFileAsDataUrl(fileInputEl, callback) {
  const file = fileInputEl && fileInputEl.files && fileInputEl.files[0];
  if (!file) {
    callback(null);
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    callback({
      fileName: file.name,
      mimeType: file.type || "application/octet-stream",
      dataUrl: reader.result
    });
  };
  reader.onerror = () => callback(null);
  reader.readAsDataURL(file);
}

function initChapterSharing() {
  document.getElementById("chapterShareForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentChapter || !isStudentSession()) return;

    const category = document.getElementById("shareTypeSelect").value;
    const format = document.getElementById("shareFormatSelect").value;
    const title = document.getElementById("shareTitleInput").value.trim();
    const fileInput = document.getElementById("shareFileUpload");
    const manualTarget = document.getElementById("shareTargetInput").value.trim();
    const desc = document.getElementById("shareDescInput").value.trim();
    if (!title || !desc) return;

    readUploadedFileAsDataUrl(fileInput, (uploadedObj) => {
      const finalTarget = uploadedObj ? uploadedObj.fileName : manualTarget;
      if (!finalTarget) {
        alert("Silakan upload file PDF/Word atau isi path/URL terlebih dahulu.");
        return;
      }

      currentChapter.sharedItems.unshift({
        id: "sh-" + Date.now(),
        author: `Siswa NISN ${db.session.nisn}`,
        category,
        format,
        title,
        target: finalTarget,
        uploadedFile: uploadedObj,
        desc,
        comments: []
      });

      e.target.reset();
      document.getElementById("shareFileStatus").textContent = "Pilih file .pdf, .doc, atau .docx dari perangkatmu, atau isi path/link di bawah.";
      saveDb();
      renderChapterSharedItems();
    });
  });

  document.getElementById("shareFileUpload").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    document.getElementById("shareFileStatus").textContent = f
      ? `File dipilih: ${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`
      : "Pilih file .pdf, .doc, atau .docx dari perangkatmu, atau isi path/link di bawah.";
  });
}

function renderChapterSharedItems() {
  const wrap = document.getElementById("chapterSharedItemsList");
  wrap.innerHTML = "";

  if (!currentChapter.sharedItems.length) {
    wrap.innerHTML = `<div class="content-card"><p class="muted-small">Belum ada lampiran materi tambahan / sharing di bab ini.</p></div>`;
    return;
  }

  currentChapter.sharedItems.forEach((item, sIdx) => {
    const card = document.createElement("div");
    card.className = "shared-card";

    const isUrl = /^https?:\/\//i.test(item.target);
    let linkHtml = `<code>${item.target}</code>`;
    if (item.uploadedFile && item.uploadedFile.dataUrl) {
      linkHtml = `<a href="${item.uploadedFile.dataUrl}" download="${item.uploadedFile.fileName}" class="file-attachment-chip">📎 ${item.uploadedFile.fileName} (Unduh / Buka)</a>`;
    } else if (isUrl) {
      linkHtml = `<a href="${item.target}" target="_blank" rel="noopener noreferrer">${item.target} ↗</a>`;
    }

    let commentsHtml = "";
    item.comments.forEach((c) => {
      commentsHtml += `<div class="mini-comment-item"><strong>${c.who}:</strong> ${c.text}</div>`;
    });

    card.innerHTML = `
      <span class="pill-cute">${item.category} • ${item.format}</span>
      <h4 style="margin-top: 6px;">${item.title}</h4>
      <p class="muted-small" style="margin: 4px 0;">${item.desc}</p>
      <div style="font-size: 0.85rem;">Lampiran/Tautan: ${linkHtml} • <span class="muted-small">oleh ${item.author}</span></div>
      <div class="shared-comments">${commentsHtml}</div>
      <form class="mini-comment-form" data-sidx="${sIdx}">
        <input type="text" placeholder="Tulis komentar pada item ini..." required />
        <button type="submit" class="btn btn-soft btn-sm">Komentar</button>
      </form>
    `;

    card.querySelector(".mini-comment-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (!db.session) return;
      const inp = ev.target.querySelector("input");
      const val = inp.value.trim();
      if (!val) return;
      const who = isTeacherSession() ? SITE_CONFIG.teacherAccountName : `Siswa NISN ${db.session.nisn}`;
      item.comments.push({ who, text: val });
      inp.value = "";
      saveDb();
      renderChapterSharedItems();
    });

    wrap.appendChild(card);
  });
}

// ============================================================================
// 10. KONSELING ANONIM DENGAN ROOM TERPISAH
// ============================================================================
let previousScreen = "screenWelcome";

function getVisibleRoomsForCurrentUser() {
  if (!db.session) return [];
  if (isStudentSession()) {
    return [ensureStudentRoom(db.session.nisn)];
  }
  const nisnSet = new Set(Object.keys(db.students || {}));
  db.rooms.forEach((r) => {
    if (r.nisn) nisnSet.add(r.nisn);
  });
  return Array.from(nisnSet).map((n) => ensureStudentRoom(n));
}

function openCounselingRooms(returnScreen) {
  const activeEl = document.querySelector(".screen.active");
  const fallbackScreen = isTeacherSession() ? "screenTeacherDash" : "screenForest";
  previousScreen = returnScreen || (activeEl && activeEl.id !== "screenCounseling" ? activeEl.id : fallbackScreen);

  const visibleRooms = getVisibleRoomsForCurrentUser();
  if (isStudentSession()) {
    activeRoomId = ensureStudentRoom(db.session.nisn).id;
    saveDb();
  } else if (!visibleRooms.some((r) => r.id === activeRoomId) && visibleRooms[0]) {
    activeRoomId = visibleRooms[0].id;
  }
  renderRoomsSidebar();
  renderActiveRoomMessages();
  showScreen("screenCounseling");
}

function renderRoomsSidebar() {
  const list = document.getElementById("counselingRoomsList");
  list.innerHTML = "";
  const visibleRooms = getVisibleRoomsForCurrentUser();

  if (!visibleRooms.length) {
    list.innerHTML = `<p class="muted-small">Belum ada room konseling anak.</p>`;
    return;
  }

  visibleRooms.forEach((room) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `room-tile-btn ${room.id === activeRoomId ? "active" : ""}`;
    const lastMsg = room.messages[room.messages.length - 1];
    btn.innerHTML = `
      <div style="font-weight: 800; font-size: 0.86rem;">${room.title}</div>
      <div class="muted-small room-tile-preview">
        ${lastMsg ? lastMsg.text : "Belum ada pesan"}
      </div>
    `;
    btn.addEventListener("click", () => {
      activeRoomId = room.id;
      renderRoomsSidebar();
      renderActiveRoomMessages();
    });
    list.appendChild(btn);
  });
}

function renderActiveRoomMessages() {
  const visibleRooms = getVisibleRoomsForCurrentUser();
  const room = visibleRooms.find((r) => r.id === activeRoomId) || visibleRooms[0];
  const box = document.getElementById("roomMessagesBox");
  box.innerHTML = "";

  if (!room) {
    document.getElementById("activeRoomTitle").textContent = "Belum ada room";
    document.getElementById("activeRoomBadge").textContent = "Privat";
    return;
  }

  document.getElementById("activeRoomTitle").textContent = room.title;
  document.getElementById("activeRoomBadge").textContent = room.badge;

  room.messages.forEach((m) => {
    const div = document.createElement("div");
    div.className = `chat-bubble ${m.isTeacher ? "teacher-msg" : ""}`;
    div.innerHTML = `
      <div class="chat-sender">${m.sender}</div>
      <div>${m.text}</div>
    `;
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;
}

function initCounselingRooms() {
  document.getElementById("btnOpenCounseling").addEventListener("click", () => {
    const active = document.querySelector(".screen.active");
    openCounselingRooms(active ? active.id : "screenForest");
  });

  const backCounselingBtn = document.getElementById("btnBackFromCounseling");
  if (backCounselingBtn) {
    backCounselingBtn.onclick = null;
    backCounselingBtn.addEventListener("click", () => {
      if (isTeacherSession()) {
        openTeacherDashboard();
        return;
      }
      if (!isStudentSession()) {
        showScreen("screenWelcome");
        return;
      }
      if (previousScreen === "screenChapterDetail" && currentChapter && currentSubject) {
        openChapterDetail(currentChapter);
      } else if (previousScreen === "screenChapters" && currentSubject) {
        openSubjectChapters();
      } else if (previousScreen === "screenSubjects") {
        openGradeSubjects(currentGrade);
      } else if (previousScreen === "screenCharacter") {
        enterCharacterScreen();
      } else {
        enterForestScreen();
      }
    });
  }

  document.getElementById("roomChatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!db.session) return;
    const input = document.getElementById("roomChatInput");
    const text = input.value.trim();
    if (!text) return;

    const visibleRooms = getVisibleRoomsForCurrentUser();
    const room = visibleRooms.find((r) => r.id === activeRoomId) || visibleRooms[0];
    if (!room) return;

    const isTeacher = isTeacherSession();
    const sender = isTeacher ? SITE_CONFIG.teacherAccountName : `Siswa (${db.session.nisn})`;

    room.messages.push({ sender, isTeacher, text });
    input.value = "";
    saveDb();
    renderRoomsSidebar();
    renderActiveRoomMessages();
  });
}

// ============================================================================
// 11. KONTROL KHUSUS GURU (DI-GUARD AGAR MURID TIDAK BISA MENAMBAH MAPEL/BAB/MATERI UTAMA)
// ============================================================================
function initTeacherControls() {
  document.querySelectorAll(".t-open-grade-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isTeacherSession()) return;
      openGradeSubjects(Number(btn.dataset.grade));
    });
  });

  document.getElementById("btnOpenTeacherGrades").addEventListener("click", () => {
    if (!isTeacherSession()) return;
    openTeacherGradesScreen();
  });
  document.getElementById("btnBackFromGrades").addEventListener("click", () => {
    if (!isTeacherSession()) return;
    openTeacherDashboard();
  });

  document.querySelectorAll("#gradesGradeFilterRow .role-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (!isTeacherSession()) return;
      document.querySelectorAll("#gradesGradeFilterRow .role-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      gradesFilterGrade = tab.dataset.gfilter;
      renderTeacherGrades();
    });
  });

  const addSubBtn = document.getElementById("btnToggleAddSubjectModal");
  if (addSubBtn) {
    addSubBtn.addEventListener("click", () => {
      if (!isTeacherSession()) return;
      const box = document.getElementById("teacherCreateSubjectBox");
      setElementVisibility(box, box.hidden, "block");
    });
  }
  document.getElementById("btnCloseCreateSubject").addEventListener("click", () => {
    setElementVisibility(document.getElementById("teacherCreateSubjectBox"), false, "block");
  });

  document.getElementById("teacherAddSubjectForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isTeacherSession()) return;
    const subName = document.getElementById("tNewSubName").value.trim();
    const subDesc = document.getElementById("tNewSubDesc").value.trim();
    const firstChTitle = document.getElementById("tNewSubFirstChapter").value.trim();
    if (!subName || !subDesc || !firstChTitle) return;

    const newSubId = `${currentGrade}-custom-${Date.now()}`;
    const firstCh = makeChapterObj(
      `ch-${Date.now()}`,
      firstChTitle,
      `Materi untuk bab ${firstChTitle}.`,
      "",
      "",
      "",
      [0, 1, 2, 3, 0, 1, 2, 3, 0, 1]
    );

    db.curriculum[currentGrade].subjects.push({
      id: newSubId,
      name: subName,
      desc: subDesc,
      chapters: [firstCh]
    });

    e.target.reset();
    saveDb();
    openGradeSubjects(currentGrade);
    alert(`Folder mapel "${subName}" berhasil dibuat di Kelas ${currentGrade}!`);
  });

  const addChBtn = document.getElementById("btnToggleAddChapterBox");
  if (addChBtn) {
    addChBtn.addEventListener("click", () => {
      if (!isTeacherSession()) return;
      const box = document.getElementById("teacherCreateChapterBox");
      setElementVisibility(box, box.hidden, "block");
    });
  }
  document.getElementById("btnCloseCreateChapter").addEventListener("click", () => {
    setElementVisibility(document.getElementById("teacherCreateChapterBox"), false, "block");
  });

  document.getElementById("teacherAddChapterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isTeacherSession() || !currentSubject) return;
    const chTitle = document.getElementById("tNewChTitle").value.trim();
    const chDesc = document.getElementById("tNewChDesc").value.trim();
    const chSim = document.getElementById("tNewChSim").value.trim();
    if (!chTitle || !chDesc) return;

    const newCh = makeChapterObj(
      `ch-${Date.now()}`,
      chTitle,
      chDesc,
      "",
      chSim,
      chSim ? `Simulasi untuk ${chTitle}` : "",
      [0, 1, 2, 3, 0, 1, 2, 3, 0, 1]
    );

    currentSubject.chapters.push(newCh);
    e.target.reset();
    saveDb();
    openSubjectChapters();
    alert(`Folder bab "${chTitle}" berhasil ditambahkan ke ${currentSubject.name}!`);
  });

  const plusCourseBtn = document.getElementById("btnTeacherPlusInCourse");
  if (plusCourseBtn) {
    plusCourseBtn.addEventListener("click", () => {
      if (!isTeacherSession()) return;
      const box = document.getElementById("teacherCourseUploadBox");
      setElementVisibility(box, box.hidden, "block");
    });
  }
  document.getElementById("btnCloseCourseUploadBox").addEventListener("click", () => {
    setElementVisibility(document.getElementById("teacherCourseUploadBox"), false, "block");
  });

  document.getElementById("tCourseFileUpload").addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    document.getElementById("tCourseFileStatus").textContent = f
      ? `File dipilih: ${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`
      : "Pilih file .pdf, .doc, atau .docx dari komputer, atau isi path/URL di bawah.";
  });

  document.getElementById("teacherCourseUploadForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isTeacherSession() || !currentChapter) return;

    const category = document.getElementById("tCourseCat").value;
    const format = document.getElementById("tCourseFormat").value;
    const title = document.getElementById("tCourseTitle").value.trim();
    const fileEl = document.getElementById("tCourseFileUpload");
    const manualTarget = document.getElementById("tCourseTarget").value.trim();
    const desc = document.getElementById("tCourseDesc").value.trim();
    if (!title || !desc) return;

    readUploadedFileAsDataUrl(fileEl, (uploadedObj) => {
      const target = uploadedObj ? uploadedObj.fileName : manualTarget;
      if (!target) {
        alert("Upload file PDF/Word atau isi path/URL terlebih dahulu.");
        return;
      }

      if (category === "Materi" && format === "PDF") {
        currentChapter.pdfUrl = uploadedObj ? uploadedObj.dataUrl : target;
      }
      if (category === "Simulasi") {
        currentChapter.simUrl = target;
        currentChapter.simDesc = desc;
      }

      currentChapter.sharedItems.unshift({
        id: "tsh-" + Date.now(),
        author: SITE_CONFIG.teacherAccountName,
        category,
        format,
        title,
        target,
        uploadedFile: uploadedObj,
        desc,
        comments: []
      });

      e.target.reset();
      document.getElementById("tCourseFileStatus").textContent = "Pilih file .pdf, .doc, atau .docx dari komputer, atau isi path/URL di bawah.";
      saveDb();
      openChapterDetail(currentChapter);
      alert(`Konten "${title}" (${category} • ${format}) berhasil diunggah ke bab ${currentChapter.title}!`);
    });
  });

  document.getElementById("teacherOpenRoomsBtn").addEventListener("click", () => {
    if (!isTeacherSession()) return;
    openCounselingRooms("screenTeacherDash");
  });
}

// ============================================================================
// 12. INISIALISASI GLOBAL
// ============================================================================
function initGlobalNav() {
  document.getElementById("brandHomeBtn").addEventListener("click", () => {
    if (!db.session) {
      showScreen("screenWelcome");
    } else if (isTeacherSession()) {
      openTeacherDashboard();
    } else {
      enterForestScreen();
    }
  });

  document.getElementById("btnBackToForest").addEventListener("click", () => {
    if (isTeacherSession()) {
      openTeacherDashboard();
    } else {
      enterForestScreen();
    }
  });
  document.getElementById("btnBackToSubjects").addEventListener("click", () => openGradeSubjects(currentGrade));
  document.getElementById("btnBackToChapters").addEventListener("click", openSubjectChapters);

  document.querySelectorAll(".d-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchChapterTab(btn.dataset.dtab));
  });
}

applySiteIdentity();
initLogin();
initCharacterPick();
initForest();
initChapterSharing();
initCounselingRooms();
initTeacherControls();
initGlobalNav();
hideTeacherButtonsForStudent();
saveDb();
refreshAllTimeAndStreakDisplays();
refreshHud();
resetIdleLogoutTimer();

if (db.session) {
  if (isTeacherSession()) {
    openTeacherDashboard();
  } else {
    enterForestScreen();
  }
} else {
  showScreen("screenWelcome");
}

// Script agar video berputar mulus tanpa jeda putih
const vid = document.getElementById('loopingVideo');
if (vid) {
  vid.addEventListener('timeupdate', function() {
    // Jika durasi video tinggal 0.3 detik lagi mau habis, langsung lompat ke detik ke-0
    if (vid.duration - vid.currentTime < 0.3) {
      vid.currentTime = 0;
      vid.play();
    }
  });
}

