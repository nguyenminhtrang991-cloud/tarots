/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Moon, Star, Calendar, User, MessageCircle } from 'lucide-react';

// --- DATA MOCKUPS ---
const services = [
  {
    title: 'Gói Single',
    desc: 'Giải đáp nhanh chóng 1 câu hỏi cụ thể bằng 1 lá bài. Phù hợp cho những quyết định trong ngày.',
    price: '150.000đ',
    img: 'https://images.unsplash.com/photo-1633421271112-9c7ef95f9c89?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Gói Destiny',
    desc: 'Trải bài 3 lá: Quá khứ - Hiện tại - Tương lai. Nhìn nhận bức tranh tổng thể về một vấn đề.',
    price: '350.000đ',
    img: 'https://images.unsplash.com/photo-1536768341656-b9247385bb70?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'Full Reading',
    desc: 'Phân tích chuyên sâu (Tình duyên / Sự nghiệp / Tài chính) với trải bài Celtic Cross (10 lá).',
    price: '800.000đ',
    img: 'https://images.unsplash.com/photo-1602490518331-50e58f702e1c?q=80&w=600&auto=format&fit=crop',
  }
];

const tarotCards = [
  { 
    name: 'The Fool', 
    meaning: 'Sự khởi đầu mới, ngây thơ, tự do và niềm tin mù quáng.',
    img: 'https://images.unsplash.com/photo-1635627408144-6bf36d27fb8c?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'The Magician', 
    meaning: 'Sức mạnh sáng tạo, kỹ năng, tập trung và ý chí.',
    img: 'https://images.unsplash.com/photo-1601314002592-b8734bca6604?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'The High Priestess', 
    meaning: 'Trực giác, bí ẩn, tiềm thức và sự thông thái ẩn giấu.',
    img: 'https://images.unsplash.com/photo-1576733175913-9914d58480d0?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'The Empress', 
    meaning: 'Sự trù phú, nữ tính, thiên nhiên và sự sinh sôi nảy nở.',
    img: 'https://images.unsplash.com/photo-1624365169192-648346744be4?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'The Lovers', 
    meaning: 'Tình yêu, sự hòa hợp, các mối quan hệ và sự lựa chọn.',
    img: 'https://images.unsplash.com/photo-1518191775389-fe23d2911c29?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'The Chariot', 
    meaning: 'Chiến thắng, sự quyết tâm, kiểm soát và ý chí mạnh mẽ.',
    img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'Strength', 
    meaning: 'Sức mạnh nội tâm, lòng dũng cảm, sự kiên nhẫn và từ bi.',
    img: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'The Hermit', 
    meaning: 'Sự chiêm nghiệm, tìm kiếm nội tâm, sự cô độc và hướng dẫn.',
    img: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'Wheel of Fortune', 
    meaning: 'Sự thay đổi, định mệnh, bước ngoặt và chu kỳ cuộc sống.',
    img: 'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'Death', 
    meaning: 'Sự kết thúc, sự chuyển đổi, buông bỏ và khởi đầu mới.',
    img: 'https://images.unsplash.com/photo-1505633560263-9c521063f482?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'The Devil', 
    meaning: 'Sự ràng buộc, nghiện ngập, chủ nghĩa vật chất và bóng tối.',
    img: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=400&auto=format&fit=crop'
  },
  { 
    name: 'The World', 
    meaning: 'Sự hoàn thành, thành tựu, du lịch và sự trọn vẹn.',
    img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop'
  }
];

const testimonials = [
  { name: 'Linh Nguyễn', content: 'Aether Tarot thực sự giúp tôi tìm thấy hướng đi khi bế tắc trong công việc.' },
  { name: 'Hoàng Trần', content: 'Trải nghiệm xem bài rất chuyên nghiệp và chữa lành. Không gian yên tĩnh, ấm áp.' },
];

// --- COMPONENTS ---

const BackgroundParticles = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none mix-blend-screen opacity-40">
    <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-gold/10 rounded-full blur-[100px]" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[30rem] h-[30rem] bg-indigo-900/20 rounded-full blur-[100px]" />
  </div>
);

const Card3D = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="perspective-1000 w-64 h-96 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
      >
        {/* Mặt sau (Lưng bài) */}
        <div className="absolute w-full h-full backface-hidden rounded-xl border border-gold/40 shadow-[0_0_20px_rgba(197,160,89,0.3)] bg-gradient-to-br from-night to-gray-900 flex items-center justify-center p-4">
          <div className="border border-gold w-full h-full rounded-lg flex items-center justify-center bg-transparent relative overflow-hidden">
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
             <Star className="text-gold w-12 h-12" />
          </div>
        </div>
        {/* Mặt trước (Mặt bài) */}
        <div className="absolute w-full h-full backface-hidden rounded-xl border border-gold shadow-[0_0_30px_rgba(197,160,89,0.6)] overflow-hidden" style={{ transform: 'rotateY(180deg)' }}>
          <img src="https://images.unsplash.com/photo-1599458252573-56ae36120de1?q=80&w=600&auto=format&fit=crop" alt="The Star" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute bottom-0 w-full bg-black/60 backdrop-blur-sm p-4 text-center">
            <h3 className="font-serif text-gold text-xl">The Star</h3>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [formData, setFormData] = useState({ name: '', dob: '', topic: '', date: '' });

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Cảm ơn ${formData.name}. Lịch xem bài của bạn đã được gửi đến vũ trụ!`);
    // API Call goes here
  };

  return (
    <div className="bg-night text-mist font-sans min-h-screen relative overflow-x-hidden selection:bg-gold selection:text-night">
      <BackgroundParticles />
      
      {/* HEADER */}
      <header className="fixed w-full top-0 z-50 bg-night/80 backdrop-blur-md border-b border-gold/20 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <h1 className="font-serif text-2xl text-gold tracking-widest flex items-center gap-2">
            <Moon className="w-5 h-5" /> AETHER
          </h1>
          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wider">
            <a href="#services" className="hover:text-gold transition-colors">Dịch vụ</a>
            <a href="#library" className="hover:text-gold transition-colors">Thư viện</a>
            <a href="#booking" className="hover:text-gold transition-colors">Đặt lịch</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 pt-32 pb-20 min-h-screen flex items-center">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h2 className="font-serif text-5xl md:text-7xl leading-tight mb-6">
              Lắng nghe <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">Tiếng gọi vũ trụ</span>
            </h2>
            <p className="text-lg md:text-xl text-mist/80 mb-8 font-light leading-relaxed max-w-lg">
              Xuyên qua bức màn của không gian và thời gian. Aether Tarot mang đến thông điệp chữa lành và định hướng tâm hồn cho bạn.
            </p>
            <button className="group relative px-8 py-3 bg-transparent border border-gold text-gold font-serif text-lg overflow-hidden transition-all hover:text-night hover:bg-gold rounded-none cursor-pointer">
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> Khám phá vận mệnh
              </span>
            </button>
          </motion.div>
          
          <motion.div 
            className="flex justify-center animate-float"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <Card3D />
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative z-10 py-20 bg-night/50">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl text-gold mb-4">Các Gói Trải Bài</h2>
            <div className="w-16 h-[1px] bg-gold mx-auto mb-4"></div>
            <p className="text-mist/70">Chọn hành trình phù hợp với câu hỏi của bạn</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl overflow-hidden hover:border-gold/50 transition-all duration-500 hover:shadow-[0_0_20px_rgba(197,160,89,0.2)]"
              >
                <div className="h-48 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl text-gold mb-2">{service.title}</h3>
                  <p className="text-sm text-mist/80 mb-4 h-16">{service.desc}</p>
                  <p className="font-bold text-lg">{service.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TAROT LIBRARY (MINI) */}
      <section id="library" className="relative z-10 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl text-gold mb-4">Thư Viện Bài Tarot</h2>
            <div className="w-16 h-[1px] bg-gold mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {tarotCards.map((card, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group relative aspect-[2/3] bg-gradient-to-b from-night to-gray-900 border border-gold/30 rounded-lg flex flex-col items-center justify-center p-0 text-center cursor-pointer overflow-hidden"
              >
                <img src={card.img} alt={card.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-300" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <Star className="text-gold/50 w-8 h-8 mb-4 group-hover:text-gold transition-colors" />
                  <h3 className="font-serif text-lg text-gold mb-2 drop-shadow-lg">{card.name}</h3>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-night/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-sm">
                  <p className="text-mist/90">{card.meaning}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING & TESTIMONIALS */}
      <section id="booking" className="relative z-10 py-20 bg-black/40 backdrop-blur-md border-y border-gold/10">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16">
          
          {/* Booking Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 p-8 rounded-2xl border border-white/10"
          >
            <h2 className="font-serif text-3xl text-gold mb-6">Đặt Lịch Xem Bài</h2>
            <form onSubmit={handleBooking} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-3 text-gold/50 w-5 h-5" />
                <input required type="text" placeholder="Tên của bạn" className="w-full bg-night/50 border border-gold/30 rounded-lg py-3 pl-10 pr-4 text-mist focus:outline-none focus:border-gold transition-colors" onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 text-gold/50 w-5 h-5" />
                <input required type="date" className="w-full bg-night/50 border border-gold/30 rounded-lg py-3 pl-10 pr-4 text-mist focus:outline-none focus:border-gold transition-colors" onChange={e => setFormData({...formData, dob: e.target.value})} />
              </div>
              <div className="relative">
                <MessageCircle className="absolute left-3 top-3 text-gold/50 w-5 h-5" />
                <select className="w-full bg-night/50 border border-gold/30 rounded-lg py-3 pl-10 pr-4 text-mist focus:outline-none focus:border-gold appearance-none" onChange={e => setFormData({...formData, topic: e.target.value})}>
                  <option value="">Chọn chủ đề...</option>
                  <option value="love">Tình duyên</option>
                  <option value="career">Sự nghiệp & Tài chính</option>
                  <option value="general">Tổng quan 3 tháng tới</option>
                </select>
              </div>
              <button type="submit" className="w-full py-3 mt-4 bg-gold text-night font-bold rounded-lg hover:bg-yellow-500 transition-colors shadow-[0_0_15px_rgba(197,160,89,0.4)] cursor-pointer">
                Kết nối Vũ trụ
              </button>
            </form>
          </motion.div>

          {/* Testimonials */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-serif text-3xl text-gold mb-8">Dấu Ấn Linh Hồn</h2>
            <div className="space-y-6">
              {testimonials.map((testi, i) => (
                <div key={i} className="bg-gradient-to-r from-white/5 to-transparent p-6 rounded-l-xl border-l-2 border-gold">
                  <p className="italic text-mist/80 mb-4 font-light">"{testi.content}"</p>
                  <p className="font-bold text-gold text-sm uppercase tracking-widest">- {testi.name}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 bg-night py-10 border-t border-white/5 text-center">
        <Moon className="w-8 h-8 text-gold mx-auto mb-4" />
        <h2 className="font-serif text-xl text-gold tracking-widest mb-4">AETHER TAROT</h2>
        <p className="text-mist/50 text-sm">© 2024 Aether Tarot. Chữa lành từ bên trong.</p>
      </footer>
    </div>
  );
}
