import type { Metadata } from "next";
import { PageHeader } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi Paripurna Sentosa Digital mengenai pengumpulan, penggunaan, dan perlindungan data pribadi sesuai UU Pelindungan Data Pribadi.",
};

export default function PrivasiPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Kebijakan Privasi"
        description="Terakhir diperbarui: 23 Juli 2026. Dokumen ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi data pribadi Anda."
      />

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="article">
          <p>
            Paripurna Sentosa Digital (&ldquo;kami&rdquo;) menghormati privasi setiap
            pengguna situs dan layanan kami. Kebijakan Privasi ini menjelaskan jenis
            data pribadi yang kami kumpulkan, cara kami menggunakannya, serta hak Anda
            atas data tersebut. Kebijakan ini disusun dengan mengacu pada Undang-Undang
            Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) dan peraturan
            pelaksananya. Dengan menggunakan situs dan layanan kami, Anda menyetujui
            praktik yang dijelaskan dalam kebijakan ini.
          </p>

          <h2>1. Data yang Kami Kumpulkan</h2>
          <p>Kami dapat mengumpulkan jenis data berikut:</p>
          <ul>
            <li>
              <strong>Data yang Anda berikan langsung</strong>: nama, alamat email,
              nomor telepon, nama dan jenis instansi/fasilitas kesehatan, jabatan, serta
              isi pesan ketika Anda menghubungi kami, meminta demo, atau berlangganan
              informasi.
            </li>
            <li>
              <strong>Data teknis</strong>: alamat IP, jenis perangkat dan peramban,
              sistem operasi, halaman yang diakses, serta waktu dan durasi kunjungan yang
              terkumpul secara otomatis saat Anda mengakses situs.
            </li>
            <li>
              <strong>Data cookie</strong>: informasi yang disimpan melalui cookie dan
              teknologi serupa untuk menjaga fungsi situs dan mengukur performa layanan.
            </li>
          </ul>
          <p>
            Kami tidak secara sengaja mengumpulkan data rekam medis pasien melalui situs
            ini. Pengelolaan data pasien pada produk perangkat lunak kami diatur secara
            terpisah dalam perjanjian layanan dengan masing-masing fasilitas kesehatan.
          </p>

          <h2>2. Dasar dan Tujuan Penggunaan Data</h2>
          <p>Kami menggunakan data pribadi Anda untuk tujuan berikut:</p>
          <ul>
            <li>Menanggapi permintaan, pertanyaan, atau permintaan demo Anda;</li>
            <li>Menyediakan, memelihara, dan meningkatkan produk serta dukungan kami;</li>
            <li>Mengirimkan informasi layanan, pembaruan, atau materi promosi yang relevan sepanjang Anda menyetujuinya;</li>
            <li>Menjaga keamanan situs dan mencegah penyalahgunaan;</li>
            <li>Memenuhi kewajiban hukum dan peraturan yang berlaku.</li>
          </ul>
          <p>
            Pemrosesan data dilakukan berdasarkan persetujuan Anda, pelaksanaan
            perjanjian, kepentingan sah kami yang wajar, dan/atau kewajiban hukum sesuai
            UU PDP.
          </p>

          <h2>3. Cookie dan Teknologi Pelacakan</h2>
          <p>
            Situs kami menggunakan cookie yang diperlukan agar situs berfungsi dengan
            baik serta cookie analitik untuk memahami cara pengunjung menggunakan situs.
            Anda dapat mengatur atau menonaktifkan cookie melalui pengaturan peramban,
            namun beberapa fitur situs mungkin tidak berfungsi optimal jika cookie
            dinonaktifkan.
          </p>

          <h2>4. Pembagian Data kepada Pihak Ketiga</h2>
          <p>
            Kami <strong>tidak menjual</strong> data pribadi Anda kepada pihak ketiga.
            Kami hanya membagikan data dalam situasi terbatas berikut:
          </p>
          <ul>
            <li>
              Kepada penyedia layanan tepercaya yang membantu operasional kami (misalnya
              penyedia hosting atau layanan komunikasi), yang terikat kewajiban menjaga
              kerahasiaan;
            </li>
            <li>Apabila diwajibkan oleh hukum, putusan pengadilan, atau permintaan sah dari otoritas yang berwenang;</li>
            <li>Untuk melindungi hak, keselamatan, dan keamanan kami, pengguna, atau publik.</li>
          </ul>

          <h2>5. Perlindungan Data</h2>
          <p>
            Kami menerapkan langkah keamanan teknis dan organisasi yang wajar untuk
            melindungi data pribadi dari akses, pengungkapan, perubahan, atau
            pemusnahan yang tidak sah. Langkah ini mencakup enkripsi data dalam transit,
            kontrol akses berbasis peran, serta pemantauan sistem secara berkala. Meski
            demikian, tidak ada metode transmisi atau penyimpanan elektronik yang
            sepenuhnya aman, sehingga kami tidak dapat menjamin keamanan mutlak.
          </p>

          <h2>6. Penyimpanan Data</h2>
          <p>
            Data pribadi disimpan selama diperlukan untuk memenuhi tujuan yang dijelaskan
            dalam kebijakan ini atau selama diwajibkan oleh peraturan yang berlaku.
            Apabila data tidak lagi diperlukan, kami akan menghapus atau menganonimkannya
            secara aman.
          </p>

          <h2>7. Hak Anda sebagai Subjek Data</h2>
          <p>Sesuai UU PDP, Anda berhak untuk:</p>
          <ul>
            <li>Memperoleh informasi dan mengakses data pribadi Anda yang kami proses;</li>
            <li>Memperbaiki atau memperbarui data yang tidak akurat;</li>
            <li>Menghapus atau memusnahkan data pribadi Anda dalam kondisi tertentu;</li>
            <li>Menarik persetujuan atas pemrosesan data;</li>
            <li>Membatasi atau mengajukan keberatan atas pemrosesan data tertentu.</li>
          </ul>
          <p>
            Untuk menggunakan hak-hak tersebut, silakan hubungi kami. Kami akan
            menanggapi permintaan Anda dalam jangka waktu yang wajar sesuai ketentuan
            yang berlaku.
          </p>

          <h2>8. Data Anak</h2>
          <p>
            Situs dan layanan kami ditujukan untuk kalangan profesional dan instansi,
            bukan untuk anak di bawah umur. Kami tidak secara sengaja mengumpulkan data
            pribadi anak. Jika Anda meyakini bahwa kami telah menerima data anak tanpa
            persetujuan yang sah, mohon hubungi kami agar data tersebut dapat dihapus.
          </p>

          <h2>9. Perubahan Kebijakan</h2>
          <p>
            Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk
            mencerminkan perubahan praktik atau ketentuan hukum. Versi terbaru akan selalu
            tersedia di halaman ini dengan tanggal pembaruan yang diperbarui.
          </p>

          <h2>10. Kontak</h2>
          <p>
            Untuk pertanyaan, permintaan, atau keluhan terkait privasi dan data pribadi
            Anda, hubungi kami melalui halaman <a href="/kontak">Kontak</a> atau melalui
            WhatsApp di +62 812-1529-4399.
          </p>
        </div>
      </section>
    </div>
  );
}
