import type { Metadata } from "next";
import { PageHeader } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Syarat dan ketentuan penggunaan situs serta layanan Paripurna Sentosa Digital.",
};

export default function SyaratKetentuanPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Legal"
        title="Syarat & Ketentuan"
        description="Terakhir diperbarui: 23 Juli 2026. Dengan mengakses situs dan menggunakan layanan kami, Anda menyetujui ketentuan berikut."
      />

      <section className="mx-auto max-w-3xl px-6 py-16">
        <div className="article">
          <p>
            Syarat dan Ketentuan ini (&ldquo;Ketentuan&rdquo;) mengatur akses dan
            penggunaan Anda atas situs web serta layanan yang disediakan oleh Paripurna
            Sentosa Digital (&ldquo;kami&rdquo;), termasuk produk PointMedic SIMRS,
            PointMedic Klinik, dan SIM Apotek. Mohon baca Ketentuan ini dengan saksama
            sebelum menggunakan situs dan layanan kami.
          </p>

          <h2>1. Penerimaan Ketentuan</h2>
          <p>
            Dengan mengakses atau menggunakan situs dan layanan kami, Anda menyatakan
            telah membaca, memahami, dan menyetujui untuk terikat pada Ketentuan ini serta{" "}
            <a href="/privasi">Kebijakan Privasi</a> kami. Jika Anda tidak menyetujui
            sebagian atau seluruh Ketentuan ini, mohon untuk tidak menggunakan situs dan
            layanan kami.
          </p>

          <h2>2. Definisi</h2>
          <ul>
            <li><strong>Situs</strong>: situs web resmi Paripurna Sentosa Digital.</li>
            <li><strong>Layanan</strong>: seluruh produk perangkat lunak, dukungan, dan jasa yang kami sediakan.</li>
            <li><strong>Pengguna</strong>: setiap pihak yang mengakses Situs atau menggunakan Layanan.</li>
          </ul>

          <h2>3. Kelayakan dan Penggunaan Layanan</h2>
          <p>
            Layanan kami ditujukan untuk fasilitas kesehatan, institusi, dan pihak yang
            berkepentingan secara profesional. Dengan menggunakan Layanan, Anda menyatakan
            memiliki kewenangan yang sah untuk melakukannya atas nama diri sendiri maupun
            instansi yang Anda wakili. Anda setuju menggunakan Layanan hanya untuk tujuan
            yang sah dan sesuai Ketentuan ini.
          </p>

          <h2>4. Akun dan Keamanan</h2>
          <p>
            Apabila Layanan mengharuskan pembuatan akun, Anda bertanggung jawab menjaga
            kerahasiaan kredensial akun dan atas seluruh aktivitas yang terjadi di
            dalamnya. Anda wajib segera memberi tahu kami apabila terdapat dugaan
            penggunaan akun tanpa izin atau pelanggaran keamanan lainnya.
          </p>

          <h2>5. Kewajiban dan Larangan Pengguna</h2>
          <p>Dalam menggunakan Situs dan Layanan, Anda dilarang untuk:</p>
          <ul>
            <li>Melanggar hukum, peraturan, atau hak pihak ketiga;</li>
            <li>Mengganggu, merusak, atau membebani infrastruktur dan operasional Layanan;</li>
            <li>Mencoba memperoleh akses tidak sah ke sistem, data, atau akun pengguna lain;</li>
            <li>Menyalin, memodifikasi, atau merekayasa balik (reverse engineering) perangkat lunak kami tanpa izin;</li>
            <li>Menggunakan Layanan untuk menyebarkan perangkat berbahaya atau konten melawan hukum.</li>
          </ul>

          <h2>6. Hak Kekayaan Intelektual</h2>
          <p>
            Seluruh konten, merek dagang, logo, desain, dan perangkat lunak pada Situs dan
            Layanan merupakan milik Paripurna Sentosa Digital atau pemberi lisensinya dan
            dilindungi oleh hukum yang berlaku. Ketentuan ini tidak memberikan hak
            kepemilikan apa pun kepada Anda selain hak penggunaan terbatas sesuai Layanan
            yang Anda peroleh.
          </p>

          <h2>7. Layanan dan Tautan Pihak Ketiga</h2>
          <p>
            Situs dapat memuat tautan atau integrasi ke layanan pihak ketiga (misalnya
            SATUSEHAT, BPJS, atau penyedia lainnya). Kami tidak bertanggung jawab atas
            konten, kebijakan, atau praktik pihak ketiga tersebut. Penggunaan layanan
            pihak ketiga tunduk pada ketentuan masing-masing penyedia.
          </p>

          <h2>8. Penafian Jaminan</h2>
          <p>
            Situs dan Layanan disediakan &ldquo;sebagaimana adanya&rdquo; dan
            &ldquo;sebagaimana tersedia&rdquo;. Kami berupaya menjaga keakuratan dan
            ketersediaan informasi, namun tidak menjamin bahwa Situs bebas dari kesalahan,
            gangguan, atau selalu tersedia tanpa henti. Sepanjang diizinkan hukum, kami
            tidak memberikan jaminan tersirat apa pun.
          </p>

          <h2>9. Batasan Tanggung Jawab</h2>
          <p>
            Sepanjang diizinkan oleh hukum yang berlaku, Paripurna Sentosa Digital tidak
            bertanggung jawab atas kerugian tidak langsung, insidental, khusus, atau
            konsekuensial yang timbul dari penggunaan atau ketidakmampuan menggunakan
            Situs dan Layanan. Ketentuan ini tidak membatasi tanggung jawab yang tidak
            dapat dikecualikan menurut hukum.
          </p>

          <h2>10. Ganti Rugi</h2>
          <p>
            Anda setuju untuk membebaskan dan mengganti rugi Paripurna Sentosa Digital
            dari segala tuntutan, kerugian, atau biaya yang timbul akibat pelanggaran Anda
            terhadap Ketentuan ini atau penyalahgunaan Layanan.
          </p>

          <h2>11. Penghentian</h2>
          <p>
            Kami berhak menangguhkan atau menghentikan akses Anda ke Situs atau Layanan,
            baik sebagian maupun seluruhnya, apabila terjadi pelanggaran terhadap
            Ketentuan ini atau atas dasar pertimbangan keamanan dan hukum yang wajar.
          </p>

          <h2>12. Hukum yang Berlaku</h2>
          <p>
            Ketentuan ini diatur dan ditafsirkan berdasarkan hukum Republik Indonesia.
            Setiap perselisihan yang timbul akan diupayakan diselesaikan secara
            musyawarah, dan apabila tidak tercapai, akan diselesaikan melalui mekanisme
            hukum yang berlaku di Indonesia.
          </p>

          <h2>13. Perubahan Ketentuan</h2>
          <p>
            Kami dapat memperbarui Ketentuan ini sewaktu-waktu. Perubahan berlaku sejak
            dipublikasikan di halaman ini. Dengan tetap menggunakan Situs dan Layanan
            setelah perubahan diberlakukan, Anda dianggap menyetujui Ketentuan yang telah
            diperbarui.
          </p>

          <h2>14. Kontak</h2>
          <p>
            Untuk pertanyaan terkait Ketentuan ini, hubungi kami melalui halaman{" "}
            <a href="/kontak">Kontak</a> atau melalui WhatsApp di +62 812-1529-4399.
          </p>
        </div>
      </section>
    </div>
  );
}
