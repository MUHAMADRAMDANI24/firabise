// menambah libary firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js'

// menambah/mengimpor library firestore 
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  query,
  orderBy
  } from 'https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js'
// menambah konfigurasi 
const firebaseConfig = {
  apiKey: "AIzaSyDDmLXocq2DscWXEO7dhzy8bf2TRaG1APA",
  authDomain: "insancemerlang-6182f.firebaseapp.com",
  projectId: "insancemerlang-6182f",
  storageBucket: "insancemerlang-6182f.firebasestorage.app",
  messagingSenderId: "539677024409",
  appId: "1:539677024409:web:ca8ed162ca357ada15d808"
};

// insialisasi firebase 
const app = initializeApp(firebaseConfig)

// insialiasi firestore
const db = getFirestore(app)

// fungsi untuk menyimpan data ke firestore
export async function tambahData () {
    try {
        // menyimpan data ke firestore
        const referensiDokumen = await addDoc(collection(db, "siswa"),
            {
                nama: 'Agus',
                kelas: 'XI RPL'
            }
        )

        // menampilkan pesan berhasil
        console.log('Berhasil menambah data siswa')
    } catch (error) {
        // menampilkan pesan error
        console.log(error)
    }
}

// fungsi untuk mengambil data siswa dari firestore
export async function daftarSiswa () {
    // refrensi ke daftar dokumen siswa
    const refDokumen = collection(db, "siswa")
    
// melakukan permintaan atau query ke referensi dokumen 
const kueri = query(refDokumen, orderBy("nama"))

// menampung data cuplikan kueri
const cuplikankueri= await getDocs(kueri)

// tampung hasil kueri 
let hasilKueri = []

//loop cuplikan kueri, simpan ke variabel hasil kueri 
cuplikankueri.forEach((dokumen)=> {
    hasilKueri.push({
        nama: dokumen.data().nama,
        kelas: dokumen.data().kelas,
    })
})

// kembalikan nilai daftar siswa kepemangil fungsi
return hasilKueri
}
