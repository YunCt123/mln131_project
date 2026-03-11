export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-yellow-400 font-bold text-xs tracking-widest uppercase mb-4">
              🏛️ KHO LƯU TRỮ TRIẾT HỌC
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              Nơi lưu giữ, nghiên cứu và phát huy các giá trị tư tưởng của chủ nghĩa Mác-Lênin cho các thế hệ hiện tại và mai sau. Dự án phi lợi nhuận phục vụ giáo dục và nghiên cứu khoa học.
            </p>
            <div className="flex gap-2">
              {["FB", "YT", "TW"].map((social) => (
                <button
                  key={social}
                  className="border border-gray-600 text-gray-400 hover:border-yellow-400 hover:text-yellow-400 text-xs font-bold px-3 py-1.5 transition-colors"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-yellow-400 font-bold text-xs tracking-widest uppercase mb-4">CHUYÊN MỤC</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Duy vật biện chứng",
                "Duy vật lịch sử",
                "Kinh tế chính trị",
                "Chủ nghĩa xã hội khoa học",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-yellow-400 font-bold text-xs tracking-widest uppercase mb-4">LIÊN HỆ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><span>✉️</span><span>lienhe@triethoc-ml.vn</span></li>
              <li className="flex items-center gap-2"><span>📍</span><span>Hà Nội, Việt Nam</span></li>
              <li className="flex items-center gap-2"><span>📞</span><span>+84 (0) 123 456 789</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-600">
          © 2024 KHO LƯU TRỮ TRIẾT HỌC MÁC-LÊNIN. THIẾT KẾ THEO PHONG CÁCH CỔ ĐIỂN THẾ KỶ 20.
        </div>
      </div>
    </footer>
  );
}
