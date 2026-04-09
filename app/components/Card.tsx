  import { FaApple, FaLaptop, FaTabletAlt, FaShieldAlt, FaClock, FaStar, FaTruck } from "react-icons/fa"
  
 export const services = [
    {
      icon: <FaApple className="text-4xl" />,
      title: "iPhone Specialist",
      description: "Ganti LCD, baterai, charging port, backdoor, software",
      price: "Mulai Rp 150K",
      gradient: "from-pink-500 to-rose-500",
      delay: 0
    },
    {
      icon: <FaLaptop className="text-4xl" />,
      title: "MacBook Pro/Air",
      description: "Service keyboard, logic board, battery, screen replacement",
      price: "Mulai Rp 250K",
      gradient: "from-purple-500 to-indigo-500",
      delay: 100
    },
    {
      icon: <FaTabletAlt className="text-4xl" />,
      title: "iPad Pro/Mini",
      description: "Ganti LCD, baterai, jack audio, home button, flex cable",
      price: "Mulai Rp 200K",
      gradient: "from-blue-500 to-cyan-500",
      delay: 200
    },
    {
      icon: <FaApple className="text-4xl" />,
      title: "Apple Watch",
      description: "Ganti baterai, screen, button, water damage repair",
      price: "Mulai Rp 100K",
      gradient: "from-green-500 to-emerald-500",
      delay: 300
    },
    {
      icon: <FaApple className="text-4xl" />,
      title: "AirPods",
      description: "Ganti baterai, casing, speaker, pairing issues",
      price: "Mulai Rp 75K",
      gradient: "from-yellow-500 to-orange-500",
      delay: 400
    },
    {
      icon: <FaTruck className="text-4xl" />,
      title: "Door to Door",
      description: "Gratis antar jemput area Lampung, teknisi datang ke rumah",
      price: "Gratis Biaya",
      gradient: "from-red-500 to-pink-500",
      delay: 500
    }
  ]

  export const advantages = [
    {
      icon: <FaShieldAlt />,
      title: "Garansi 3 Bulan",
      desc: "Semua service bergaransi",
      color: "text-blue-500"
    },
    {
      icon: <FaClock />,
      title: "Cepat & Tepat",
      desc: "Service 30 menit selesai",
      color: "text-green-500"
    },
    {
      icon: <FaStar />,
      title: "Teknisi Expert",
      desc: "Berpengalaman 10+ tahun",
      color: "text-yellow-500"
    },
    {
      icon: <FaTruck />,
      title: "Free Pickup",
      desc: "Door to door service",
      color: "text-purple-500"
    }
  ]

  export const testimonials = [
    {
      name: "Budi Santoso",
      role: "CEO Startup",
      comment: "Service cepat dan profesional, iPhone saya jadi seperti baru!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
      name: "Maria Wijaya",
      role: "Content Creator",
      comment: "MacBook saya mati total, dalam 2 hari sudah selesai. Recommended!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/2.jpg"
    },
    {
      name: "Andi Pratama",
      role: "Mahasiswa",
      comment: "Harga terjangkau, kualitas oke, dan gratis antar jemput!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/3.jpg"
    }
  ]