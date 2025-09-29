/**
 * Grading seorang karyawan untuk promosi berdasarkan nilai selama satu tahun (4 kuartal)
 * - Kuartal 1 2025 -> 3.45
 * - Kuartal 2 2025 -> 3.575
 * - Kuartal 3 2025 -> 2.30
 * - Kuartal 4 2025 -> 3.75
 *
 * - Kuartal 1 2024 -> 3.45
 * - Kuartal 2 2024 -> 3.575
 * - Kuartal 3 2024 -> 2.30
 * - Kuartal 4 2024 -> 3.75
 *
 * Buatlah grading karyawan tersebut untuk 2025, dimana rules sebagai berikut
 * - A -> 3.45 - 4.00
 * - B+ -> 3.00 - 3.45
 * - B -> 2.80 - 3.00
 * - C -> < 2.80
 * - D (SP) -> < 2.00
 *
 * Seorang karyawan hanya bisa promosi jika
 * - Total masa waktu kerja minimal 2 tahun (8 kuartal) / 24 bulan dengan rata-rata nilai minimal B. "ATAU"
 * - Total masa waktu kerja 1 tahun (4 kuartal pada 2025) dengan rata-rata nilai minimal A
 *
 * Buatlah kondisi untuk menentukan apakah karyawan tersebut dapat mendapatkan promosi atau tidak (Gunakan If Else)
 */

const nilaiSelamaBekerja = [3.45, 3.575, 2.30, 3.75, 3.85, 2.0, 3.40, 3.81];

let totalNilaiSelamaBekerja = 0;
let rataRataNilaiSelamaBekerja = 0;

//Menghitung nilai rata-rata selama bekerja
for ( let i = 0; i < nilaiSelamaBekerja.length; i++){
    totalNilaiSelamaBekerja += nilaiSelamaBekerja[i];
}
rataRataNilaiSelamaBekerja = totalNilaiSelamaBekerja / nilaiSelamaBekerja.length;
let formattedNilai = rataRataNilaiSelamaBekerja.toFixed(2);
console.log(`Rata - rata nilai karyawan: ${formattedNilai}`);


//Grading karyawan
let grade = '';
if(rataRataNilaiSelamaBekerja >= 3.45 && rataRataNilaiSelamaBekerja <= 4.00){
    grade = 'A';
} else if (rataRataNilaiSelamaBekerja >= 3.00){
    grade = 'B+';
} else if (rataRataNilaiSelamaBekerja >= 2.80){
    grade = 'B';
} else if (rataRataNilaiSelamaBekerja >= 2.00 && rataRataNilaiSelamaBekerja >= 2.80){
    grade = 'C';
} else {
    grade = 'D';
}
console.log(`Grade Karyawan: ${grade}`);

//Promosi
let kuartal = nilaiSelamaBekerja.length;

const isPromosi = 
((grade === 'B' || grade === 'B+' || grade === 'A') && kuartal >= 8) || 
(grade ==='A' && kuartal >= 4);

console.log(`Apakah karyawan dapat promosi? ${isPromosi}`);
