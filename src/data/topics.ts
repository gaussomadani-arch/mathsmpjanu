export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'mudah' | 'sedang' | 'sulit';
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: string[];
  questions: Question[];
}

export const topics: Topic[] = [
  {
    id: 'bilangan-bulat',
    title: 'Bilangan Bulat',
    description: 'Operasi hitung bilangan bulat positif dan negatif',
    icon: '🔢',
    color: 'from-blue-500 to-blue-700',
    lessons: [
      'Bilangan bulat terdiri dari bilangan bulat positif (1, 2, 3, ...), nol (0), dan bilangan bulat negatif (-1, -2, -3, ...)',
      'Penjumlahan bilangan bulat: jika tanda sama, jumlahkan dan beri tanda yang sama. Jika tanda berbeda, kurangi dan beri tanda yang lebih besar.',
      'Pengurangan bilangan bulat: a - b = a + (-b), artinya kurangi sama dengan menambah lawan.',
      'Perkalian bilangan bulat: (+) × (+) = (+), (-) × (-) = (+), (+) × (-) = (-), (-) × (+) = (-)',
      'Pembagian bilangan bulat: aturan tanda sama dengan perkalian.'
    ],
    questions: [
      {
        id: 1,
        question: 'Hasil dari -15 + 8 adalah...',
        options: ['-7', '-23', '7', '23'],
        correctAnswer: 0,
        explanation: '-15 + 8: karena tanda berbeda, kurangi 15 - 8 = 7, dan beri tanda negatif (karena 15 lebih besar). Jadi hasilnya -7.',
        difficulty: 'mudah'
      },
      {
        id: 2,
        question: 'Hasil dari (-6) × (-4) adalah...',
        options: ['-24', '24', '-10', '10'],
        correctAnswer: 1,
        explanation: '(-) × (-) = (+), jadi (-6) × (-4) = 24.',
        difficulty: 'mudah'
      },
      {
        id: 3,
        question: 'Hasil dari -20 - (-8) adalah...',
        options: ['-28', '-12', '12', '28'],
        correctAnswer: 1,
        explanation: '-20 - (-8) = -20 + 8 = -12. Kurang negatif sama dengan tambah positif.',
        difficulty: 'sedang'
      },
      {
        id: 4,
        question: 'Hasil dari (-3) × 5 × (-2) adalah...',
        options: ['-30', '30', '-15', '15'],
        correctAnswer: 1,
        explanation: '(-3) × 5 = -15, kemudian -15 × (-2) = 30. Dua kali negatif menghasilkan positif.',
        difficulty: 'sedang'
      },
      {
        id: 5,
        question: 'Hasil dari (-48) ÷ 6 ÷ (-2) adalah...',
        options: ['-4', '4', '-8', '8'],
        correctAnswer: 1,
        explanation: '(-48) ÷ 6 = -8, kemudian -8 ÷ (-2) = 4.',
        difficulty: 'sedang'
      },
      {
        id: 6,
        question: 'Jika suhu di puncak gunung adalah -5°C dan naik 12°C, maka suhu sekarang adalah...',
        options: ['-7°C', '7°C', '-17°C', '17°C'],
        correctAnswer: 1,
        explanation: '-5 + 12 = 7°C. Suhu naik berarti ditambah.',
        difficulty: 'mudah'
      },
      {
        id: 7,
        question: 'Hasil dari 2³ × (-3)² adalah...',
        options: ['-72', '72', '-36', '36'],
        correctAnswer: 1,
        explanation: '2³ = 8, (-3)² = 9, maka 8 × 9 = 72.',
        difficulty: 'sulit'
      },
      {
        id: 8,
        question: 'Nilai dari (-2)⁴ adalah...',
        options: ['-16', '16', '-8', '8'],
        correctAnswer: 1,
        explanation: '(-2)⁴ = (-2) × (-2) × (-2) × (-2) = 4 × 4 = 16. Pangkat genap dari bilangan negatif hasilnya positif.',
        difficulty: 'sedang'
      }
    ]
  },
  {
    id: 'pecahan',
    title: 'Pecahan',
    description: 'Operasi hitung pecahan biasa, campuran, dan desimal',
    icon: '🍕',
    color: 'from-green-500 to-green-700',
    lessons: [
      'Pecahan adalah bilangan yang dinyatakan dalam bentuk a/b, dimana a adalah pembilang dan b adalah penyebut (b ≠ 0).',
      'Penjumlahan pecahan: samakan penyebut terlebih dahulu, lalu jumlahkan pembilangnya. a/b + c/b = (a+c)/b',
      'Pengurangan pecahan: samakan penyebut, lalu kurangi pembilangnya. a/b - c/b = (a-c)/b',
      'Perkalian pecahan: kalikan pembilang dengan pembilang, penyebut dengan penyebut. a/b × c/d = (a×c)/(b×d)',
      'Pembagian pecahan: kalikan dengan kebalikan. a/b ÷ c/d = a/b × d/c'
    ],
    questions: [
      {
        id: 1,
        question: 'Hasil dari 1/3 + 1/6 adalah...',
        options: ['2/9', '1/2', '2/6', '3/6'],
        correctAnswer: 1,
        explanation: 'Samakan penyebut: 1/3 = 2/6, maka 2/6 + 1/6 = 3/6 = 1/2.',
        difficulty: 'mudah'
      },
      {
        id: 2,
        question: 'Hasil dari 3/4 × 2/5 adalah...',
        options: ['6/20', '3/10', '5/9', '6/9'],
        correctAnswer: 1,
        explanation: '3/4 × 2/5 = (3×2)/(4×5) = 6/20 = 3/10 (disederhanakan).',
        difficulty: 'mudah'
      },
      {
        id: 3,
        question: 'Hasil dari 2/3 ÷ 4/5 adalah...',
        options: ['8/15', '10/12', '5/6', '6/10'],
        correctAnswer: 2,
        explanation: '2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6.',
        difficulty: 'sedang'
      },
      {
        id: 4,
        question: 'Hasil dari 3/4 - 1/3 adalah...',
        options: ['2/1', '5/12', '2/7', '1/2'],
        correctAnswer: 1,
        explanation: 'Samakan penyebut (KPK 4 dan 3 = 12): 3/4 = 9/12, 1/3 = 4/12. Maka 9/12 - 4/12 = 5/12.',
        difficulty: 'sedang'
      },
      {
        id: 5,
        question: 'Bentuk desimal dari 3/8 adalah...',
        options: ['0.25', '0.375', '0.38', '0.4'],
        correctAnswer: 1,
        explanation: '3/8 = 3 ÷ 8 = 0.375.',
        difficulty: 'mudah'
      },
      {
        id: 6,
        question: 'Hasil dari 1½ + 2⅓ adalah...',
        options: ['3⅚', '3½', '4⅙', '3⅙'],
        correctAnswer: 0,
        explanation: '1½ = 3/2, 2⅓ = 7/3. KPK 2 dan 3 = 6. 3/2 = 9/6, 7/3 = 14/6. 9/6 + 14/6 = 23/6 = 3⅚.',
        difficulty: 'sulit'
      },
      {
        id: 7,
        question: 'Urutan pecahan dari yang terkecil: 2/5, 1/3, 3/7 adalah...',
        options: ['1/3, 2/5, 3/7', '2/5, 1/3, 3/7', '3/7, 2/5, 1/3', '1/3, 3/7, 2/5'],
        correctAnswer: 0,
        explanation: 'Samakan penyebut (KPK 5, 3, 7 = 105): 2/5 = 42/105, 1/3 = 35/105, 3/7 = 45/105. Urutan: 35 < 42 < 45, jadi 1/3 < 2/5 < 3/7.',
        difficulty: 'sulit'
      },
      {
        id: 8,
        question: 'Ibu memiliki 3/4 kg gula. Digunakan 1/3 bagian untuk membuat kue. Berapa kg gula yang digunakan?',
        options: ['1/4 kg', '1/3 kg', '1/2 kg', '2/3 kg'],
        correctAnswer: 0,
        explanation: '1/3 dari 3/4 = 1/3 × 3/4 = 3/12 = 1/4 kg.',
        difficulty: 'sedang'
      }
    ]
  },
  {
    id: 'aljabar',
    title: 'Aljabar',
    description: 'Bentuk aljabar, operasi, dan pemfaktoran',
    icon: '📐',
    color: 'from-purple-500 to-purple-700',
    lessons: [
      'Bentuk aljabar adalah ekspresi matematika yang memuat variabel. Contoh: 3x + 5, 2a - 3b + 7',
      'Suku-suku sejenis dapat dijumlahkan/dikurangkan. Contoh: 3x + 5x = 8x, 7a - 2a = 5a',
      'Sifat distributif: a(b + c) = ab + ac. Contoh: 2(x + 3) = 2x + 6',
      'Perkalian bentuk aljabar: (a + b)(a - b) = a² - b², (a + b)² = a² + 2ab + b²',
      'Pemfaktoran: kebalikan dari perkalian. a² - b² = (a + b)(a - b)'
    ],
    questions: [
      {
        id: 1,
        question: 'Hasil dari 5x + 3x adalah...',
        options: ['8x', '8x²', '15x', '8'],
        correctAnswer: 0,
        explanation: 'Suku sejenis dijumlahkan: 5x + 3x = 8x.',
        difficulty: 'mudah'
      },
      {
        id: 2,
        question: 'Hasil dari 2(x + 4) adalah...',
        options: ['2x + 4', '2x + 8', '2x + 6', 'x + 8'],
        correctAnswer: 1,
        explanation: 'Gunakan sifat distributif: 2(x + 4) = 2·x + 2·4 = 2x + 8.',
        difficulty: 'mudah'
      },
      {
        id: 3,
        question: 'Hasil dari (x + 3)(x - 3) adalah...',
        options: ['x² - 9', 'x² + 9', 'x² - 6', '2x'],
        correctAnswer: 0,
        explanation: 'Menggunakan rumus (a+b)(a-b) = a² - b², maka (x+3)(x-3) = x² - 9.',
        difficulty: 'sedang'
      },
      {
        id: 4,
        question: 'Hasil dari (2x + 1)² adalah...',
        options: ['4x² + 1', '4x² + 2x + 1', '4x² + 4x + 1', '2x² + 4x + 1'],
        correctAnswer: 2,
        explanation: '(a+b)² = a² + 2ab + b². Jadi (2x+1)² = (2x)² + 2(2x)(1) + 1² = 4x² + 4x + 1.',
        difficulty: 'sedang'
      },
      {
        id: 5,
        question: 'Faktorisasi dari x² - 25 adalah...',
        options: ['(x-5)²', '(x+5)(x-5)', '(x-25)(x+1)', '(x+25)(x-1)'],
        correctAnswer: 1,
        explanation: 'x² - 25 = x² - 5² = (x+5)(x-5). Menggunakan rumus selisih kuadrat.',
        difficulty: 'sedang'
      },
      {
        id: 6,
        question: 'Jika x = 3, nilai dari 2x² - 4x + 1 adalah...',
        options: ['7', '11', '5', '1'],
        correctAnswer: 0,
        explanation: '2(3)² - 4(3) + 1 = 2(9) - 12 + 1 = 18 - 12 + 1 = 7.',
        difficulty: 'mudah'
      },
      {
        id: 7,
        question: 'Hasil dari 3(2x - 1) - 2(x + 3) adalah...',
        options: ['4x - 9', '4x + 3', '4x - 3', '8x - 9'],
        correctAnswer: 0,
        explanation: '3(2x-1) - 2(x+3) = 6x - 3 - 2x - 6 = 4x - 9.',
        difficulty: 'sulit'
      },
      {
        id: 8,
        question: 'Faktorisasi dari 2x² + 6x adalah...',
        options: ['2x(x + 3)', '2(x² + 3x)', 'x(2x + 6)', '2(x + 3)²'],
        correctAnswer: 0,
        explanation: 'Faktor persekutuan dari 2x² dan 6x adalah 2x. Jadi 2x² + 6x = 2x(x + 3).',
        difficulty: 'sedang'
      }
    ]
  },
  {
    id: 'persamaan-linear',
    title: 'Persamaan Linear',
    description: 'Persamaan linear satu variabel dan dua variabel',
    icon: '⚖️',
    color: 'from-orange-500 to-orange-700',
    lessons: [
      'Persamaan linear satu variabel (PLSV) adalah kalimat terbuka yang memiliki satu variabel dengan pangkat tertinggi 1. Contoh: 2x + 3 = 7',
      'Menyelesaikan PLSV: pindahkan suku yang mengandung variabel ke satu ruas, dan konstanta ke ruas lain.',
      'Aturan: jika pindah ruas, tanda berubah (+ jadi -, - jadi +). Bisa juga dengan operasi yang sama di kedua ruas.',
      'Persamaan linear dua variabel (PLDV): ax + by = c. Contoh: 2x + 3y = 12',
      'Sistem persamaan linear dua variabel (SPLDV): dua persamaan dengan dua variabel yang diselesaikan bersamaan.'
    ],
    questions: [
      {
        id: 1,
        question: 'Nilai x dari persamaan 3x + 5 = 14 adalah...',
        options: ['3', '4', '5', '6'],
        correctAnswer: 0,
        explanation: '3x + 5 = 14 → 3x = 14 - 5 → 3x = 9 → x = 3.',
        difficulty: 'mudah'
      },
      {
        id: 2,
        question: 'Nilai x dari persamaan 2x - 7 = 3x + 1 adalah...',
        options: ['-8', '8', '-6', '6'],
        correctAnswer: 0,
        explanation: '2x - 7 = 3x + 1 → 2x - 3x = 1 + 7 → -x = 8 → x = -8.',
        difficulty: 'sedang'
      },
      {
        id: 3,
        question: 'Jika 4(x - 2) = 20, maka x = ...',
        options: ['5', '6', '7', '8'],
        correctAnswer: 2,
        explanation: '4(x-2) = 20 → x-2 = 5 → x = 7.',
        difficulty: 'mudah'
      },
      {
        id: 4,
        question: 'Umur Ani 3 tahun lebih tua dari Budi. Jika jumlah umur mereka 27 tahun, umur Budi adalah...',
        options: ['10 tahun', '11 tahun', '12 tahun', '13 tahun'],
        correctAnswer: 2,
        explanation: 'Misal umur Budi = x, umur Ani = x + 3. Maka x + (x+3) = 27 → 2x + 3 = 27 → 2x = 24 → x = 12.',
        difficulty: 'sedang'
      },
      {
        id: 5,
        question: 'Penyelesaian dari 5x/2 = 10 adalah...',
        options: ['2', '3', '4', '5'],
        correctAnswer: 2,
        explanation: '5x/2 = 10 → 5x = 20 → x = 4.',
        difficulty: 'mudah'
      },
      {
        id: 6,
        question: 'Jika x + y = 10 dan x - y = 4, maka nilai x adalah...',
        options: ['5', '6', '7', '8'],
        correctAnswer: 2,
        explanation: 'Eliminasi: (x+y) + (x-y) = 10+4 → 2x = 14 → x = 7. (y = 3)',
        difficulty: 'sedang'
      },
      {
        id: 7,
        question: 'Harga 2 buku dan 3 pensil adalah Rp16.000. Harga 1 buku dan 1 pensil adalah Rp6.000. Harga 1 buku adalah...',
        options: ['Rp2.000', 'Rp3.000', 'Rp4.000', 'Rp5.000'],
        correctAnswer: 0,
        explanation: 'Misal buku = x, pensil = y. 2x+3y=16000 dan x+y=6000. Dari persamaan 2: x=6000-y. Substitusi: 2(6000-y)+3y=16000 → 12000-2y+3y=16000 → y=4000. Hmm, x=6000-4000=2000. Jadi harga buku Rp2.000.',
        difficulty: 'sulit'
      },
      {
        id: 8,
        question: 'Nilai x dari (x+3)/2 = 5 adalah...',
        options: ['5', '7', '10', '13'],
        correctAnswer: 1,
        explanation: '(x+3)/2 = 5 → x+3 = 10 → x = 7.',
        difficulty: 'mudah'
      }
    ]
  },
  {
    id: 'geometri',
    title: 'Geometri',
    description: 'Bangun datar, bangun ruang, luas, keliling, dan volume',
    icon: '📏',
    color: 'from-red-500 to-red-700',
    lessons: [
      'Luas persegi = s², Keliling persegi = 4s (s = sisi)',
      'Luas persegi panjang = p × l, Keliling = 2(p + l)',
      'Luas segitiga = ½ × alas × tinggi, Keliling = jumlah semua sisi',
      'Luas lingkaran = πr², Keliling lingkaran = 2πr (π ≈ 22/7 atau 3,14)',
      'Volume balok = p × l × t, Volume kubus = s³, Volume tabung = πr²t'
    ],
    questions: [
      {
        id: 1,
        question: 'Luas persegi dengan sisi 8 cm adalah...',
        options: ['16 cm²', '32 cm²', '64 cm²', '24 cm²'],
        correctAnswer: 2,
        explanation: 'Luas persegi = s² = 8² = 64 cm².',
        difficulty: 'mudah'
      },
      {
        id: 2,
        question: 'Keliling persegi panjang dengan panjang 10 cm dan lebar 6 cm adalah...',
        options: ['16 cm', '32 cm', '60 cm²', '36 cm'],
        correctAnswer: 1,
        explanation: 'Keliling = 2(p + l) = 2(10 + 6) = 2(16) = 32 cm.',
        difficulty: 'mudah'
      },
      {
        id: 3,
        question: 'Luas segitiga dengan alas 12 cm dan tinggi 8 cm adalah...',
        options: ['96 cm²', '48 cm²', '20 cm²', '36 cm²'],
        correctAnswer: 1,
        explanation: 'Luas = ½ × alas × tinggi = ½ × 12 × 8 = 48 cm².',
        difficulty: 'mudah'
      },
      {
        id: 4,
        question: 'Luas lingkaran dengan jari-jari 7 cm (π = 22/7) adalah...',
        options: ['44 cm²', '154 cm²', '88 cm²', '308 cm²'],
        correctAnswer: 1,
        explanation: 'Luas = πr² = 22/7 × 7² = 22/7 × 49 = 22 × 7 = 154 cm².',
        difficulty: 'sedang'
      },
      {
        id: 5,
        question: 'Volume kubus dengan sisi 5 cm adalah...',
        options: ['25 cm³', '75 cm³', '125 cm³', '150 cm³'],
        correctAnswer: 2,
        explanation: 'Volume kubus = s³ = 5³ = 125 cm³.',
        difficulty: 'mudah'
      },
      {
        id: 6,
        question: 'Volume balok dengan panjang 8 cm, lebar 5 cm, dan tinggi 4 cm adalah...',
        options: ['40 cm³', '80 cm³', '160 cm³', '200 cm³'],
        correctAnswer: 2,
        explanation: 'Volume = p × l × t = 8 × 5 × 4 = 160 cm³.',
        difficulty: 'mudah'
      },
      {
        id: 7,
        question: 'Keliling lingkaran dengan diameter 14 cm (π = 22/7) adalah...',
        options: ['22 cm', '44 cm', '88 cm', '154 cm'],
        correctAnswer: 1,
        explanation: 'Keliling = πd = 22/7 × 14 = 22 × 2 = 44 cm.',
        difficulty: 'sedang'
      },
      {
        id: 8,
        question: 'Luas permukaan kubus dengan sisi 6 cm adalah...',
        options: ['36 cm²', '72 cm²', '144 cm²', '216 cm²'],
        correctAnswer: 3,
        explanation: 'Luas permukaan kubus = 6s² = 6 × 6² = 6 × 36 = 216 cm².',
        difficulty: 'sulit'
      }
    ]
  },
  {
    id: 'statistika',
    title: 'Statistika',
    description: 'Mean, median, modus, dan penyajian data',
    icon: '📊',
    color: 'from-teal-500 to-teal-700',
    lessons: [
      'Mean (rata-rata) = jumlah semua data ÷ banyak data. x̄ = (x₁ + x₂ + ... + xₙ) / n',
      'Median (nilai tengah) = nilai tengah setelah data diurutkan. Jika data genap, median = rata-rata dua data tengah.',
      'Modus = data yang paling sering muncul.',
      'Jangkauan (range) = data terbesar - data terkecil.',
      'Penyajian data bisa dalam bentuk tabel, diagram batang, diagram garis, atau diagram lingkaran.'
    ],
    questions: [
      {
        id: 1,
        question: 'Mean dari data 4, 6, 8, 10, 12 adalah...',
        options: ['6', '7', '8', '9'],
        correctAnswer: 2,
        explanation: 'Mean = (4+6+8+10+12)/5 = 40/5 = 8.',
        difficulty: 'mudah'
      },
      {
        id: 2,
        question: 'Median dari data 3, 7, 1, 9, 5 adalah...',
        options: ['3', '5', '7', '9'],
        correctAnswer: 1,
        explanation: 'Urutkan: 1, 3, 5, 7, 9. Data tengah (posisi ke-3) = 5.',
        difficulty: 'mudah'
      },
      {
        id: 3,
        question: 'Modus dari data 2, 4, 3, 2, 5, 2, 4, 6 adalah...',
        options: ['2', '3', '4', '5'],
        correctAnswer: 0,
        explanation: 'Data yang paling sering muncul: 2 (muncul 3 kali).',
        difficulty: 'mudah'
      },
      {
        id: 4,
        question: 'Median dari data 12, 15, 18, 20, 22, 25 adalah...',
        options: ['18', '19', '20', '18,5'],
        correctAnswer: 1,
        explanation: 'Data sudah terurut, jumlah data genap (6). Median = rata-rata data ke-3 dan ke-4 = (18+20)/2 = 19.',
        difficulty: 'sedang'
      },
      {
        id: 5,
        question: 'Jangkauan dari data 5, 12, 8, 3, 15, 7 adalah...',
        options: ['10', '11', '12', '15'],
        correctAnswer: 2,
        explanation: 'Jangkauan = data terbesar - data terkecil = 15 - 3 = 12.',
        difficulty: 'mudah'
      },
      {
        id: 6,
        question: 'Rata-rata nilai ulangan 5 siswa adalah 75. Jika ditambahkan 1 siswa dengan nilai 93, rata-rata baru adalah...',
        options: ['77', '78', '79', '80'],
        correctAnswer: 1,
        explanation: 'Total nilai 5 siswa = 5 × 75 = 375. Total baru = 375 + 93 = 468. Rata-rata baru = 468/6 = 78.',
        difficulty: 'sulit'
      },
      {
        id: 7,
        question: 'Mean dari data 10, 12, 15, 18, 20 adalah...',
        options: ['14', '15', '16', '17'],
        correctAnswer: 1,
        explanation: 'Mean = (10+12+15+18+20)/5 = 75/5 = 15.',
        difficulty: 'sedang'
      },
      {
        id: 8,
        question: 'Jika modus dari data 3, 5, 7, x, 5, 8, 3 adalah 3 dan 5, maka nilai x adalah...',
        options: ['3', '5', '7', '8'],
        correctAnswer: 2,
        explanation: 'Data tanpa x: 3 muncul 2 kali, 5 muncul 2 kali, 7 dan 8 masing-masing 1 kali. Agar modusnya 3 dan 5 (dua modus), x tidak boleh 3 atau 5 (karena akan membuat salah satu muncul 3 kali). Jadi x bisa 7 atau 8. Jawaban: x = 7.',
        difficulty: 'sulit'
      }
    ]
  }
];
