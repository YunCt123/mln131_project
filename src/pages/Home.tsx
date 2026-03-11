import { Link } from "react-router-dom";

const categories = [
  {
    icon: "📖",
    title: "CHỦ NGHĨA DUY VẬT BIỆN CHỨNG",
    description:
      "Hệ thống quan điểm về thế giới quan và phương pháp luận khoa học, nghiên cứu những quy luật vận động chung nhất.",
    link: "/working-class",
  },
  {
    icon: "📜",
    title: "DUY VẬT LỊCH SỬ",
    description:
      "Học thuyết về sự phát triển của xã hội loài người, vai trò của sản xuất vật chất và các quy luật kinh tế – xã hội.",
    link: "/historical-mission",
  },
  {
    icon: "💰",
    title: "KINH TẾ CHÍNH TRỊ",
    description:
      "Phân tích sâu sắc về phương thức sản xuất tư bản chủ nghĩa, giá trị thặng dư và quy luật kinh tế khách quan.",
    link: "/about",
  },
];

const articles = [
  {
    id: 1,
    date: "24 THÁNG 03, 2024",
    title: "Giai cấp công nhân trong bối cảnh kinh tế số toàn cầu",
    excerpt:
      "Theo học thuyết của Karl Marx và Friedrich Engels, giai cấp công nhân là những người lao động trong nền sản xuất công nghiệp hiện đại, không sở hữu tư liệu sản xuất và phải bán sức lao động của mình cho giai cấp tư sản để kiếm sống...",
    link: "/working-class",
    imgBg: "bg-gray-800",
  },
  {
    id: 2,
    date: "12 THÁNG 05, 2024",
    title: "Sự vận dụng chủ nghĩa Mác-Lênin tại Việt Nam qua các thời kỳ",
    excerpt:
      "Giai cấp công nhân có sứ mệnh lịch sử là xóa bỏ chế độ tư bản chủ nghĩa và xây dựng một xã hội mới – xã hội xã hội chủ nghĩa và cộng sản chủ nghĩa. Phân tích sự sáng tạo và linh hoạt của Đảng Cộng sản Việt Nam...",
    link: "/historical-mission",
    imgBg: "bg-gray-300",
  },
];

const archiveStats = [
  { label: "Tác phẩm kinh điển", count: "1,240" },
  { label: "Luận văn nghiên cứu", count: "3,582" },
  { label: "Bản dịch quốc tế", count: "890" },
  { label: "Tư liệu hình ảnh", count: "520" },
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* ── Hero ── */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="border border-gray-200 bg-stone-50 py-16 px-8 text-center">
          <div className="inline-block border border-yellow-500 text-yellow-700 text-xs font-bold tracking-widest uppercase px-4 py-1 mb-8">
            ESTABLISHED 1848
          </div>
          <h1 className="font-serif mb-2">
            <span className="block text-5xl md:text-6xl font-black text-gray-900 leading-tight">
              Kho Lưu Trữ
            </span>
            <span className="block text-5xl md:text-6xl italic text-red-700 leading-tight font-bold">
              Triết Học Mác-Lênin
            </span>
          </h1>
          <p className="mt-6 text-gray-500 italic text-base max-w-xl mx-auto leading-relaxed">
            "Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới."
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/working-class"
              className="bg-red-700 hover:bg-red-800 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
            >
              KHÁM PHÁ HỌC THUYẾT
            </Link>
            <Link
              to="/about"
              className="border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
            >
              TẢI XUỐNG TÀI LIỆU
            </Link>
          </div>
        </div>
      </div>

      {/* ── Categories ── */}
      <section className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-center text-xs font-black tracking-widest text-red-700 uppercase mb-8">
          — CÁC MỤC LỤC CHÍNH —
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 border border-gray-200 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {categories.map((cat) => (
            <div key={cat.title} className="relative overflow-hidden p-8 hover:bg-gray-50 transition-colors">
              <span className="text-3xl text-red-700 mb-4 block">{cat.icon}</span>
              <h3 className="text-xs font-black text-gray-900 mb-3 uppercase tracking-wide leading-tight">
                {cat.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">{cat.description}</p>
              <Link to={cat.link} className="text-xs font-bold text-red-700 hover:text-red-900 tracking-wider">
                XEM CHI TIẾT →
              </Link>
              <span className="absolute -bottom-4 -right-4 text-9xl opacity-[0.04] select-none pointer-events-none">
                {cat.icon}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Articles + Sidebar ── */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Article list */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
                BÀI VIẾT MỚI NHẤT
              </h2>
              <div className="flex-1 h-px bg-gray-200" />
            </div>
            <div className="space-y-8">
              {articles.map((article) => (
                <div key={article.id} className="flex gap-5 pb-8 border-b border-gray-100 last:border-0">
                  <div
                    className={`w-28 h-24 shrink-0 ${article.imgBg} flex items-center justify-center overflow-hidden`}
                  >
                    <span className="text-4xl opacity-20">👤</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-red-500 tracking-wider mb-2">{article.date}</p>
                    <h3 className="font-bold text-gray-900 mb-2 leading-snug">{article.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed mb-3 line-clamp-2">{article.excerpt}</p>
                    <Link to={article.link} className="text-sm font-bold text-red-700 hover:text-red-900">
                      Đọc tiếp
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:w-64 space-y-6 shrink-0">
            {/* Archive stats */}
            <div className="border border-gray-200 overflow-hidden">
              <div className="bg-red-700 px-5 py-3">
                <h4 className="text-xs font-black text-yellow-300 uppercase tracking-widest">
                  THÔNG TIN LƯU TRỮ
                </h4>
              </div>
              <div className="divide-y divide-gray-100">
                {archiveStats.map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between px-5 py-3 bg-white">
                    <span className="text-sm text-gray-600">{stat.label}</span>
                    <span className="bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-0.5">
                      {stat.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote */}
            <div className="border border-gray-200 bg-white p-6">
              <div className="text-yellow-400 text-5xl font-serif font-black leading-none mb-3">"</div>
              <p className="text-sm italic text-gray-600 leading-relaxed mb-4">
                "Chủ nghĩa Mác không phải là một giáo điều, mà là một kim chỉ nam cho hành động."
              </p>
              <p className="text-xs font-black text-gray-900 uppercase tracking-wider">— VLADIMIR LENIN</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
