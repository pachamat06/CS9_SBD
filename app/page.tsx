import Link from "next/link"
import Image from "next/image"
import {
  CheckCircle,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Zap,
  BarChart,
  Clock,
  Shield,
} from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-red-50 text-red-900 font-serif">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b-4 border-red-900 bg-gradient-to-r from-red-700 to-red-500">
        <div className="container flex h-20 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex gap-6 md:gap-10">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-red-50 p-1 rounded-full border-2 border-red-900 shadow-md">
                <img 
                  src="/icon.svg" 
                  alt="Brand Logo" 
                  className="h-8 w-8 object-contain" 
                />
              </div>
              <span className="inline-block font-bold text-3xl text-white drop-shadow-[2px_2px_0px_#7f1d1d]">
                Astra Honda Motor
              </span>
            </Link>
            <nav className="hidden gap-6 md:flex">
              <Link
                href="#pricing"
                className="flex items-center text-xl font-bold text-red-200 drop-shadow-[1px_1px_0px_#000] transition-colors hover:text-white"
              >
                Motor
              </Link>
              <Link
                href="#features"
                className="flex items-center text-xl font-bold text-red-200 drop-shadow-[1px_1px_0px_#000] transition-colors hover:text-white"
              >
                Layanan
              </Link>
              <Link
                href="#pricing"
                className="flex items-center text-xl font-bold text-red-200 drop-shadow-[1px_1px_0px_#000] transition-colors hover:text-white"
              >
                Promo
              </Link>
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-4">
            <nav className="flex items-center space-x-1">
              <Link 
                href="https://www.astra-honda.com/dealer"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-200 border-t-2 border-l-2 border-white border-r-2 border-b-2 border-r-gray-500 border-b-gray-500 px-4 py-1 text-red-900 font-bold rounded-none">
                Cari Dealer
              </Link>
              <Link
                href="https://www.astra-honda.com/helpcenter/topic/test-ride/"
                target="_blank"
                rel="noopener noreferrer" 
                className="bg-orange-500 border-t-2 border-l-2 border-orange-300 border-r-2 border-b-2 border-r-orange-700 border-b-orange-700 px-4 py-1 text-white font-bold rounded-none animate-pulse">
                Test Ride SEKARANG!
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 bg-center bg-no-repeat">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4 bg-red-50 p-6 border-4 border-red-900 rounded-lg shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-red-600 text-center font-['Comic_Sans_MS']">
                    <span className="bg-red-200 px-2 rotate-[-2deg] inline-block">TEMUKAN</span> Motor Honda
                    <span className="text-red-800"> Terbaik untuk Anda!</span>
                  </h1>
                  <div className="border-2 border-dashed border-red-400 p-4 bg-red-100">
                    <p className="max-w-[600px] text-red-900 md:text-xl font-bold">
                      Lebih dari 75 Juta konsumen telah mempercayakan perjalanan mereka kepada
                      <span className="text-red-600"> HONDA </span> sejak 1971!
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link 
                    href="#pricing"
                    className="bg-red-700 text-white font-bold py-3 px-8 border-t-4 border-l-4 border-red-400 border-r-4 border-b-4 border-r-red-900 border-b-red-900 text-xl">
                    Lihat Semua Motor!
                    <ChevronRight className="ml-2 h-4 w-4 inline" />
                  </Link>
                  <Link 
                    href="https://www.astra-honda.com/dealer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-red-200 text-red-900 font-bold py-3 px-8 border-t-4 border-l-4 border-red-100 border-r-4 border-b-4 border-r-red-400 border-b-red-400 text-xl">
                    Cari Dealer
                  </Link>
                </div>
                <div className="text-center animate-bounce">
                  <span className="text-red-600 font-bold text-xl">⬇️ SCROLL UNTUK MELIHAT LEBIH LANJUT! ⬇️</span>
                </div>
              </div>
              <div className="bg-white p-4 border-4 border-red-900 rounded-lg shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="bg-red-800 text-white p-2 font-bold flex items-center">
                  <span>HondaShowcase.exe</span>
                  <span className="ml-auto flex">
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">
                      _
                    </span>
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">
                      □
                    </span>
                    <span className="inline-block w-6 h-6 bg-red-600 text-white text-center border border-gray-500">
                      X
                    </span>
                  </span>
                </div>
                <Image
                  src="/product-banner.webp"
                  width={550}
                  height={550}
                  alt="Honda Motor"
                  className="mx-auto aspect-video overflow-hidden object-cover sm:w-full lg:order-last border-2 border-gray-500"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          className="w-full py-12 md:py-24 lg:py-32 bg-red-200 border-t-8 border-b-8 border-red-900"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-red-500 px-6 py-2 text-2xl text-white font-bold border-4 border-red-700 transform rotate-[-5deg]">
                  LAYANAN UNGGULAN!!!
                </div>
                <h2 className="text-4xl font-bold tracking-tighter md:text-5xl/tight text-red-700 font-['Comic_Sans_MS'] drop-shadow-[2px_2px_0px_#ffffff]">
                  Semua yang Anda butuhkan dari HONDA
                </h2>
                <div className="max-w-[900px] bg-red-300 p-4 border-4 border-red-600 rounded-lg">
                  <p className="text-red-900 md:text-xl/relaxed lg:text-xl/relaxed xl:text-2xl/relaxed font-bold">
                    Honda hadir dengan layanan TERLENGKAP untuk menemani setiap langkah perjalanan Anda!
                  </p>
                </div>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3">
              <div className="flex flex-col justify-center space-y-4 rounded-lg border-4 border-red-900 bg-red-50 p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 border-4 border-red-200">
                  <BarChart className="h-8 w-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-red-700">Bengkel AHASS</h3>
                  <p className="text-red-900 font-bold">
                    Lebih dari 3.725 bengkel resmi Honda BERSERTIFIKAT di seluruh Indonesia!
                  </p>
                </div>
                <Link 
                  href="https://www.astra-honda.com/dealer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-700 text-white p-2 text-center font-bold border-t-2 border-l-2 border-red-400 border-r-2 border-b-2 border-r-red-900 border-b-red-900">
                  KLIK UNTUK CARI AHASS!
                </Link>
              </div>
              <div className="flex flex-col justify-center space-y-4 rounded-lg border-4 border-red-900 bg-red-50 p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 border-4 border-red-200">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-red-700">Emergency Road Assistance</h3>
                  <p className="text-red-900 font-bold">Layanan darurat 24 jam siap membantu Anda di SELURUH penjuru Indonesia!</p>
                </div>
                <Link 
                  href="tel:11500989"
                  className="bg-red-700 text-white p-2 text-center font-bold border-t-2 border-l-2 border-red-400 border-r-2 border-b-2 border-r-red-900 border-b-red-900">
                  HUBUNGI 1-500-989!
                </Link>
              </div>
              <div className="flex flex-col justify-center space-y-4 rounded-lg border-4 border-red-900 bg-red-50 p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 border-4 border-red-200">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-red-700">Spare Part Resmi</h3>
                  <p className="text-red-900 font-bold">8.476+ jaringan suku cadang resmi Honda. Originalitas TERJAMIN kualitasnya!</p>
                </div>
                <Link 
                  href="https://www.astra-honda.com/dealer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-700 text-white p-2 text-center font-bold border-t-2 border-l-2 border-red-400 border-r-2 border-b-2 border-r-red-900 border-b-red-900">
                  KLIK UNTUK SELENGKAPNYA!
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-red-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-red-500 px-6 py-2 text-2xl text-white font-bold border-4 border-red-700 transform rotate-[5deg]">
                  TESTIMONI!!!
                </div>
                <h2 className="text-4xl font-bold tracking-tighter md:text-5xl/tight text-red-700 font-['Comic_Sans_MS'] drop-shadow-[2px_2px_0px_#ffffff]">
                  Dipercaya jutaan pengendara INDONESIA
                </h2>
                <div className="max-w-[900px] bg-red-300 p-4 border-4 border-red-600 rounded-lg">
                  <p className="text-red-900 md:text-xl/relaxed lg:text-xl/relaxed xl:text-2xl/relaxed font-bold">
                    Bukan hanya kata-kata kami. Inilah yang dikatakan pelanggan SETIA Honda!
                  </p>
                </div>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 py-12 lg:grid-cols-2">
              <div className="flex flex-col justify-between rounded-lg border-4 border-red-900 bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="space-y-4">
                  <div className="bg-red-100 p-4 border-2 border-red-900 rounded-lg">
                    <p className="text-red-900 font-bold text-lg">
                      "Honda BeAT saya sudah menemani aktivitas harian selama 5 tahun! Irit banget dan servis di AHASS selalu MEMUASKAN!!!"
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 pt-4 mt-4 border-t-2 border-dashed border-red-900">
                  <div className="rounded-full bg-red-600 h-16 w-16 border-4 border-red-200 flex items-center justify-center text-white font-bold">
                    BS
                  </div>
                  <div>
                    <p className="text-lg font-bold text-red-700">Budi Santoso</p>
                    <p className="text-red-900">Pengguna Honda BeAT, Jakarta</p>
                  </div>
                  <div className="ml-auto">
                    <span className="inline-block bg-red-200 text-red-600 font-bold p-2 border-2 border-red-600 rotate-12">
                      5/5 STARS!
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border-4 border-red-900 bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="space-y-4">
                  <div className="bg-red-100 p-4 border-2 border-red-900 rounded-lg">
                    <p className="text-red-900 font-bold text-lg">
                      "Vario 125 saya sudah 3 tahun dan tidak pernah bermasalah! Smart Key-nya keren banget. Sudah ajak 4 teman beli Honda juga!!!"
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 pt-4 mt-4 border-t-2 border-dashed border-red-900">
                  <div className="rounded-full bg-red-600 h-16 w-16 border-4 border-red-200 flex items-center justify-center text-white font-bold">
                    SA
                  </div>
                  <div>
                    <p className="text-lg font-bold text-red-700">Siti Aminah</p>
                    <p className="text-red-900">Pengguna Honda Vario 125, Surabaya</p>
                  </div>
                  <div className="ml-auto">
                    <span className="inline-block bg-red-200 text-red-600 font-bold p-2 border-2 border-red-600 rotate-12">
                      5/5 STARS!
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border-4 border-red-900 bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="space-y-4">
                  <div className="bg-red-100 p-4 border-2 border-red-900 rounded-lg">
                    <p className="text-red-900 font-bold text-lg">
                      "CBR150R saya tampil keren setiap hari! Performa LUAR BIASA untuk harian maupun akhir pekan. Tidak ada yang menyesal beli Honda!!!"
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 pt-4 mt-4 border-t-2 border-dashed border-red-900">
                  <div className="rounded-full bg-red-600 h-16 w-16 border-4 border-red-200 flex items-center justify-center text-white font-bold">
                    RP
                  </div>
                  <div>
                    <p className="text-lg font-bold text-red-700">Rizky Pratama</p>
                    <p className="text-red-900">Pengguna Honda CBR150R, Bandung</p>
                  </div>
                  <div className="ml-auto">
                    <span className="inline-block bg-red-200 text-red-600 font-bold p-2 border-2 border-red-600 rotate-12">
                      5/5 STARS!
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-between rounded-lg border-4 border-red-900 bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)]">
                <div className="space-y-4">
                  <div className="bg-red-100 p-4 border-2 border-red-900 rounded-lg">
                    <p className="text-red-900 font-bold text-lg">
                      "Scoopy saya selalu jadi pusat perhatian di jalan! Stylish, nyaman, dan irit. Spare part mudah didapat di mana saja. SANGAT PUAS!!!"
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 pt-4 mt-4 border-t-2 border-dashed border-red-900">
                  <div className="rounded-full bg-red-600 h-16 w-16 border-4 border-red-200 flex items-center justify-center text-white font-bold">
                    DW
                  </div>
                  <div>
                    <p className="text-lg font-bold text-red-700">Dewi Wijaya</p>
                    <p className="text-red-900">Pengguna Honda Scoopy, Yogyakarta</p>
                  </div>
                  <div className="ml-auto">
                    <span className="inline-block bg-red-200 text-red-600 font-bold p-2 border-2 border-red-600 rotate-12">
                      5/5 STARS!
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="w-full py-12 md:py-24 lg:py-32 bg-red-200 border-t-8 border-b-8 border-red-900"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-red-500 px-6 py-2 text-2xl text-white font-bold border-4 border-red-700 transform rotate-[-5deg]">
                  HARGA MOTOR HONDA!!!
                </div>
                <h2 className="text-4xl font-bold tracking-tighter md:text-5xl/tight text-red-700 font-['Comic_Sans_MS'] drop-shadow-[2px_2px_0px_#ffffff]">
                  HARGA transparan, CICILAN ringan
                </h2>
                <div className="max-w-[900px] bg-red-300 p-4 border-4 border-red-600 rounded-lg">
                  <p className="text-red-900 md:text-xl/relaxed lg:text-xl/relaxed xl:text-2xl/relaxed font-bold">
                    Pilih motor Honda yang sesuai dengan kebutuhan dan BUDGET Anda!
                  </p>
                </div>
              </div>
            </div>

            {/* Horizontal Scroll Slider */}
            <div className="flex overflow-x-auto gap-6 py-12 pb-4 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:h-3 [&::-webkit-scrollbar-track]:bg-red-300 [&::-webkit-scrollbar-thumb]:bg-red-700 [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-red-900">

              {/* Card 1: Honda BeAT */}
              <div className="flex flex-col rounded-lg border-4 border-red-900 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] min-w-[300px] max-w-[300px] snap-start flex-shrink-0">
                <div className="bg-red-800 text-white p-2 font-bold flex items-center">
                  <span>HondaBeAT.exe</span>
                  <span className="ml-auto flex">
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">_</span>
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">□</span>
                    <span className="inline-block w-6 h-6 bg-red-600 text-white text-center border border-gray-500">X</span>
                  </span>
                </div>
                <div className="bg-red-50 border-b-2 border-red-200 flex items-center justify-center p-4 h-44">
                  <Image src="/honda-beat.webp" width={220} height={150} alt="Honda BeAT" className="object-contain h-full w-full" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-red-700">Honda BeAT</h3>
                    <p className="text-red-900">Motor matic terlaris untuk aktivitas harian</p>
                  </div>
                  <div className="mt-4 flex items-baseline text-4xl font-bold text-red-600 bg-red-200 p-2 border-2 border-red-600 justify-center">
                    Rp 17,5 Jt<span className="ml-1 text-sm font-normal text-red-900">OTR</span>
                  </div>
                  <ul className="mt-6 space-y-3 bg-red-50 p-4 border-2 border-gray-500 flex-1">
                    {["Mesin 110cc eSP", "BBM 59 km/L", "Pilihan 5 Warna", "Garansi 3 Tahun"].map((f) => (
                      <li key={f} className="flex items-center">
                        <CheckCircle className="mr-2 h-6 w-6 text-green-600 flex-shrink-0" />
                        <span className="font-bold">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 bg-red-700 text-white font-bold py-3 px-8 border-t-4 border-l-4 border-red-400 border-r-4 border-b-4 border-r-red-900 border-b-red-900 text-xl w-full">
                    Beli Sekarang!
                  </button>
                </div>
              </div>

              {/* Card 2: Honda Vario 125 */}
              <div className="flex flex-col rounded-lg border-4 border-red-900 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] min-w-[300px] max-w-[300px] snap-start flex-shrink-0 relative mt-6">
                <div className="absolute -top-6 left-0 right-0 mx-auto w-fit bg-red-600 px-6 py-2 text-xl font-bold text-white border-4 border-red-200 animate-pulse">
                  TERLARIS!!!
                </div>
                <div className="bg-red-800 text-white p-2 font-bold flex items-center">
                  <span>HondaVario125.exe</span>
                  <span className="ml-auto flex">
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">_</span>
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">□</span>
                    <span className="inline-block w-6 h-6 bg-red-600 text-white text-center border border-gray-500">X</span>
                  </span>
                </div>
                <div className="bg-red-50 border-b-2 border-red-200 flex items-center justify-center p-4 h-44">
                  <Image src="/honda-vario125.webp" width={220} height={150} alt="Honda Vario 125" className="object-contain h-full w-full" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-red-700">Honda Vario 125</h3>
                    <p className="text-red-900">Skuter premium pilihan masyarakat Indonesia</p>
                  </div>
                  <div className="mt-4 flex items-baseline text-4xl font-bold text-red-600 bg-red-200 p-2 border-2 border-red-600 justify-center">
                    Rp 22,5 Jt<span className="ml-1 text-sm font-normal text-red-900">OTR</span>
                  </div>
                  <ul className="mt-6 space-y-3 bg-red-50 p-4 border-2 border-gray-500 flex-1">
                    {["Mesin 125cc eSP+", "Smart Key System", "Lampu Full LED", "Garansi 3 Tahun"].map((f) => (
                      <li key={f} className="flex items-center">
                        <CheckCircle className="mr-2 h-6 w-6 text-green-600 flex-shrink-0" />
                        <span className="font-bold">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 bg-orange-500 text-white font-bold py-3 px-8 border-t-4 border-l-4 border-orange-300 border-r-4 border-b-4 border-r-orange-700 border-b-orange-700 text-xl animate-pulse w-full">
                    Beli Sekarang!
                  </button>
                </div>
              </div>

              {/* Card 3: Honda Scoopy */}
              <div className="flex flex-col rounded-lg border-4 border-red-900 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] min-w-[300px] max-w-[300px] snap-start flex-shrink-0">
                <div className="bg-red-800 text-white p-2 font-bold flex items-center">
                  <span>HondaScoopy.exe</span>
                  <span className="ml-auto flex">
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">_</span>
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">□</span>
                    <span className="inline-block w-6 h-6 bg-red-600 text-white text-center border border-gray-500">X</span>
                  </span>
                </div>
                <div className="bg-red-50 border-b-2 border-red-200 flex items-center justify-center p-4 h-44">
                  <Image src="/honda-scoopy.webp" width={220} height={150} alt="Honda Scoopy" className="object-contain h-full w-full" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-red-700">Honda Scoopy</h3>
                    <p className="text-red-900">Skuter retro stylish untuk tampil beda</p>
                  </div>
                  <div className="mt-4 flex items-baseline text-4xl font-bold text-red-600 bg-red-200 p-2 border-2 border-red-600 justify-center">
                    Rp 22,9 Jt<span className="ml-1 text-sm font-normal text-red-900">OTR</span>
                  </div>
                  <ul className="mt-6 space-y-3 bg-red-50 p-4 border-2 border-gray-500 flex-1">
                    {["Mesin 110cc eSP", "Desain Retro Modern", "Bagasi 14 Liter", "Garansi 3 Tahun"].map((f) => (
                      <li key={f} className="flex items-center">
                        <CheckCircle className="mr-2 h-6 w-6 text-green-600 flex-shrink-0" />
                        <span className="font-bold">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 bg-red-700 text-white font-bold py-3 px-8 border-t-4 border-l-4 border-red-400 border-r-4 border-b-4 border-r-red-900 border-b-red-900 text-xl w-full">
                    Beli Sekarang!
                  </button>
                </div>
              </div>

              {/* Card 4: Honda ADV 160 */}
              <div className="flex flex-col rounded-lg border-4 border-red-900 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] min-w-[300px] max-w-[300px] snap-start flex-shrink-0">
                <div className="bg-red-800 text-white p-2 font-bold flex items-center">
                  <span>HondaADV160.exe</span>
                  <span className="ml-auto flex">
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">_</span>
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">□</span>
                    <span className="inline-block w-6 h-6 bg-red-600 text-white text-center border border-gray-500">X</span>
                  </span>
                </div>
                <div className="bg-red-50 border-b-2 border-red-200 flex items-center justify-center p-4 h-44">
                  <Image src="/honda-adv160.webp" width={220} height={150} alt="Honda ADV 160" className="object-contain h-full w-full" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-red-700">Honda ADV 160</h3>
                    <p className="text-red-900">Adventure scooter untuk segala medan</p>
                  </div>
                  <div className="mt-4 flex items-baseline text-4xl font-bold text-red-600 bg-red-200 p-2 border-2 border-red-600 justify-center">
                    Rp 37,5 Jt<span className="ml-1 text-sm font-normal text-red-900">OTR</span>
                  </div>
                  <ul className="mt-6 space-y-3 bg-red-50 p-4 border-2 border-gray-500 flex-1">
                    {["Mesin 160cc eSP+", "ABS & Traction Control", "Bagasi 30 Liter", "Garansi 3 Tahun"].map((f) => (
                      <li key={f} className="flex items-center">
                        <CheckCircle className="mr-2 h-6 w-6 text-green-600 flex-shrink-0" />
                        <span className="font-bold">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 bg-red-700 text-white font-bold py-3 px-8 border-t-4 border-l-4 border-red-400 border-r-4 border-b-4 border-r-red-900 border-b-red-900 text-xl w-full">
                    Beli Sekarang!
                  </button>
                </div>
              </div>

              {/* Card 5: Honda CBR150R */}
              <div className="flex flex-col rounded-lg border-4 border-red-900 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] min-w-[300px] max-w-[300px] snap-start flex-shrink-0">
                <div className="bg-red-800 text-white p-2 font-bold flex items-center">
                  <span>HondaCBR150R.exe</span>
                  <span className="ml-auto flex">
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">_</span>
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">□</span>
                    <span className="inline-block w-6 h-6 bg-red-600 text-white text-center border border-gray-500">X</span>
                  </span>
                </div>
                <div className="bg-red-50 border-b-2 border-red-200 flex items-center justify-center p-4 h-44">
                  <Image src="/honda-cbr150r.webp" width={220} height={150} alt="Honda CBR150R" className="object-contain h-full w-full" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-red-700">Honda CBR150R</h3>
                    <p className="text-red-900">Motor sport full fairing bertenaga tinggi</p>
                  </div>
                  <div className="mt-4 flex items-baseline text-4xl font-bold text-red-600 bg-red-200 p-2 border-2 border-red-600 justify-center">
                    Rp 35,7 Jt<span className="ml-1 text-sm font-normal text-red-900">OTR</span>
                  </div>
                  <ul className="mt-6 space-y-3 bg-red-50 p-4 border-2 border-gray-500 flex-1">
                    {["Mesin 150cc DOHC", "6-Speed Transmission", "Desain Full Fairing", "Garansi 3 Tahun"].map((f) => (
                      <li key={f} className="flex items-center">
                        <CheckCircle className="mr-2 h-6 w-6 text-green-600 flex-shrink-0" />
                        <span className="font-bold">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 bg-red-700 text-white font-bold py-3 px-8 border-t-4 border-l-4 border-red-400 border-r-4 border-b-4 border-r-red-900 border-b-red-900 text-xl w-full">
                    Hubungi Sales!
                  </button>
                </div>
              </div>

              {/* Card 6: Honda EM1 e: */}
              <div className="flex flex-col rounded-lg border-4 border-red-900 bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,0.3)] min-w-[300px] max-w-[300px] snap-start flex-shrink-0">
                <div className="bg-red-800 text-white p-2 font-bold flex items-center">
                  <span>HondaEM1e.exe</span>
                  <span className="ml-auto flex">
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">_</span>
                    <span className="inline-block w-6 h-6 bg-gray-300 text-black text-center mr-1 border border-gray-500">□</span>
                    <span className="inline-block w-6 h-6 bg-red-600 text-white text-center border border-gray-500">X</span>
                  </span>
                </div>
                <div className="bg-red-50 border-b-2 border-red-200 flex items-center justify-center p-4 h-44">
                  <Image src="/honda-em1e.webp" width={220} height={150} alt="Honda EM1 e:" className="object-contain h-full w-full" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-red-700">Honda EM1 e:</h3>
                    <p className="text-red-900">Motor listrik Honda, masa depan mobilitas</p>
                  </div>
                  <div className="mt-4 flex items-baseline text-4xl font-bold text-red-600 bg-red-200 p-2 border-2 border-red-600 justify-center">
                    Rp 38,9 Jt<span className="ml-1 text-sm font-normal text-red-900">OTR</span>
                  </div>
                  <ul className="mt-6 space-y-3 bg-red-50 p-4 border-2 border-gray-500 flex-1">
                    {["Motor Listrik 100%", "Baterai Swappable", "0 Emisi Gas Buang", "Garansi 3 Tahun"].map((f) => (
                      <li key={f} className="flex items-center">
                        <CheckCircle className="mr-2 h-6 w-6 text-green-600 flex-shrink-0" />
                        <span className="font-bold">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="mt-6 bg-red-700 text-white font-bold py-3 px-8 border-t-4 border-l-4 border-red-400 border-r-4 border-b-4 border-r-red-900 border-b-red-900 text-xl w-full">
                    Beli Sekarang!
                  </button>
                </div>
              </div>

            </div>
            {/* Scroll hint */}
            <p className="text-center text-red-800 font-bold text-lg mt-2 animate-bounce">← Geser untuk melihat semua motor →</p>
            <Link 
              href="https://www.astra-honda.com/product"
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto block w-fit bg-red-700 text-white p-2 text-center font-bold border-t-2 border-l-2 border-red-400 border-r-2 border-b-2 border-r-red-900 border-b-red-900">
                  Lihat Semua Motor!
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-red-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block bg-red-600 text-white text-3xl font-bold p-4 border-4 border-red-200 transform rotate-[-5deg] animate-pulse">
                  DAFTAR TEST RIDE SEKARANG!!!
                </div>
                <h2 className="text-4xl font-bold tracking-tighter md:text-5xl/tight text-red-700 font-['Comic_Sans_MS'] drop-shadow-[2px_2px_0px_#ffffff]">
                  Siap memiliki Motor Honda IMPIAN Anda?
                </h2>
                <div className="max-w-[600px] bg-red-300 p-4 border-4 border-red-600 rounded-lg">
                  <p className="text-red-900 md:text-xl/relaxed lg:text-xl/relaxed xl:text-2xl/relaxed font-bold">
                    Bergabung bersama 75 JUTA lebih konsumen yang telah mempercayakan perjalanan mereka kepada Honda!
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-4 min-[400px]:flex-row">
                <Link 
                  href="https://www.astra-honda.com/helpcenter/topic/test-ride/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 text-white font-bold py-4 px-8 border-t-4 border-l-4 border-red-400 border-r-4 border-b-4 border-r-red-800 border-b-red-800 text-2xl animate-pulse">
                  Daftar Test Ride GRATIS!
                </Link>
                <Link 
                  href="https://www.astra-honda.com/dealer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-800 text-white font-bold py-4 px-8 border-t-4 border-l-4 border-red-600 border-r-4 border-b-4 border-r-red-900 border-b-red-900 text-2xl">
                  Cari Dealer TERDEKAT!
                </Link>
              </div>
              <div className="mt-8 p-4 bg-red-200 border-4 border-dashed border-red-600 max-w-2xl">
                <p className="text-red-700 font-bold text-xl">
                  ⚠️ PERHATIAN: Jika Anda tidak test ride sekarang, stok TERBATAS bisa habis! Jangan lewatkan kesempatan EMAS ini! ⚠️
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t-8 border-red-900 bg-red-200">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-red-50 p-1 rounded-full border-2 border-red-900 shadow-md">
                <Zap className="h-6 w-6 text-red-600" />
              </div>
              <span className="inline-block font-bold text-xl text-red-700">Astra Honda Motor</span>
            </Link>
            <p className="text-center text-sm leading-loose text-red-900 md:text-left font-bold">
              &copy; {new Date().getFullYear()} PT Astra Honda Motor. Hak Cipta Dilindungi.
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="#" className="rounded-full p-2 bg-red-700 text-white hover:bg-red-900 border-2 border-white">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="rounded-full p-2 bg-red-700 text-white hover:bg-red-900 border-2 border-white">
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </Link>
            <Link href="#" className="rounded-full p-2 bg-red-700 text-white hover:bg-red-900 border-2 border-white">
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </Link>
            <Link href="#" className="rounded-full p-2 bg-red-700 text-white hover:bg-red-900 border-2 border-white">
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </Link>
          </div>
        </div>
        <div className="bg-red-800 text-white text-center p-2 text-sm">
          <marquee scrollamount="5" className="font-bold">
            🏍️🏍️🏍️ #SatuHATIPenuhArti KUNJUNGI DEALER HONDA TERDEKAT! HUBUNGI 1-500-989 UNTUK INFO LEBIH LANJUT! PROMO TERBATAS, JANGAN SAMPAI KETINGGALAN! 🏍️🏍️🏍️
          </marquee>
        </div>
      </footer>
    </div>
  )
}