import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const learningModules = [
  {
    icon: "1",
    title: "Quan điểm cơ bản về giai cấp công nhân",
    description:
      "Khái niệm GCCN theo chủ nghĩa Mác - Lênin và hai phương diện nhận diện: phương thức lao động và vị trí trong quan hệ sản xuất tư bản chủ nghĩa.",
    link: "/working-class",
  },
  {
    icon: "2",
    title: "Nội dung sứ mệnh lịch sử",
    description:
      "Ba phương diện cốt lõi của sứ mệnh lịch sử: kinh tế, chính trị - xã hội và văn hóa - tư tưởng.",
    link: "/historical-mission",
  },
  {
    icon: "3",
    title: "Điều kiện quy định sứ mệnh",
    description:
      "Làm rõ các điều kiện khách quan và chủ quan để chuyển sứ mệnh lịch sử của GCCN từ khả năng thành hiện thực.",
    link: "/historical-mission",
  },
  {
    icon: "4",
    title: "Đặc điểm GCCN hiện nay",
    description:
      "Xu hướng tri thức hóa, toàn cầu hóa, thay đổi đời sống nhưng vẫn tồn tại quan hệ bóc lột giá trị thặng dư trong bối cảnh mới.",
    link: "/working-class",
  },
  {
    icon: "5",
    title: "Sứ mệnh GCCN Việt Nam",
    description:
      "Đặc thù lịch sử, vai trò lãnh đạo cách mạng và nhiệm vụ trong công nghiệp hóa, hiện đại hóa đất nước hiện nay.",
    link: "/historical-mission",
  },
];

const highlights = [
  {
    id: 1,
    title: "Bảng so sánh GCCN thế kỷ XIX và hiện nay",
    excerpt:
      "Đối chiếu theo 6 tiêu chí: công cụ sản xuất, tính chất lao động, quan hệ sở hữu, đời sống thu nhập, địa vị chính trị - xã hội, phạm vi và quy mô.",
    link: "/historical-mission",
  },
  {
    id: 2,
    title: "Ba phương diện sứ mệnh lịch sử",
    excerpt:
      "Hệ thống hóa nội dung kinh tế, chính trị - xã hội, văn hóa - tư tưởng theo đúng khung kiến thức học phần.",
    link: "/historical-mission",
  },
  {
    id: 3,
    title: "GCCN Việt Nam trong thời kỳ mới",
    excerpt:
      "Nêu rõ nguồn gốc, vai trò và nhiệm vụ của GCCN Việt Nam trong phát triển đất nước và củng cố khối đại đoàn kết toàn dân tộc.",
    link: "/historical-mission",
  },
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* ── Hero ── */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="border border-gray-200 bg-stone-50 py-16 px-8 text-center">
          <div className="inline-block border border-yellow-500 text-yellow-700 text-xs font-bold tracking-widest uppercase px-4 py-1 mb-8">
            MLN131 - TRIẾT HỌC MÁC - LÊNIN
          </div>
          <h1 className="font-serif mb-2">
            <span className="block text-5xl md:text-6xl font-black text-gray-900 leading-tight">
              Giai Cấp Công Nhân
            </span>
            <span className="block text-5xl md:text-6xl italic text-red-700 leading-tight font-bold">
              Và Sứ Mệnh Lịch Sử
            </span>
          </h1>
          <p className="mt-6 text-gray-500 italic text-base max-w-xl mx-auto leading-relaxed">
            Hệ thống nội dung học tập được cập nhật theo tài liệu mới: từ quan điểm lý luận cơ bản
            đến đặc điểm GCCN hiện nay và sứ mệnh lịch sử của GCCN Việt Nam.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/working-class"
              className="bg-red-700 hover:bg-red-800 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
            >
              XEM NỘI DUNG CHÍNH
            </Link>
            <Link
              to="/historical-mission"
              className="border-2 border-red-700 text-red-700 hover:bg-red-700 hover:text-white text-xs font-bold tracking-widest uppercase px-8 py-4 transition-colors"
            >
              XEM BẢNG SO SÁNH GCCN
            </Link>
          </div>
        </div>
      </div>

      {/* ── Categories ── */}
      <Reveal className="max-w-5xl mx-auto px-4 py-10">
        <h2 className="text-center text-xs font-black tracking-widest text-red-700 uppercase mb-8">
          — 5 NỘI DUNG TRỌNG TÂM —
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-gray-200 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {learningModules.map((cat) => (
            <div key={cat.title} className="relative overflow-hidden p-8 hover:bg-gray-50 transition-colors">
              <span className="w-9 h-9 inline-flex items-center justify-center text-sm font-black text-white bg-red-700 mb-4">
                {cat.icon}
              </span>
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
      </Reveal>

      {/* ── Articles + Sidebar ── */}
      <Reveal className="max-w-5xl mx-auto px-4 pb-16">
        <div className="flex items-center gap-4 mb-8">
          <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
            ĐIỂM NHẤN NỘI DUNG
          </h2>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <article key={item.id} className="border border-gray-200 p-6 bg-white hover:bg-gray-50 transition-colors">
              <h3 className="text-sm font-black text-gray-900 mb-3 uppercase tracking-wide leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">{item.excerpt}</p>
              <Link to={item.link} className="text-xs font-bold text-red-700 hover:text-red-900 tracking-wider">
                XEM CHI TIẾT →
              </Link>
            </article>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
