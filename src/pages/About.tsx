import { Link } from "react-router-dom";
import GroupMembersSection from "../components/GroupMembersSection";
import Reveal from "../components/Reveal";

const documentStructure = [
  {
    title: "1. Quan điểm cơ bản về GCCN",
    desc: "Làm rõ khái niệm GCCN, phương thức lao động công nghiệp và vị trí của GCCN trong quan hệ sản xuất tư bản chủ nghĩa.",
    link: "/working-class",
  },
  {
    title: "2. Nội dung sứ mệnh lịch sử",
    desc: "Phân tích 3 phương diện kinh tế, chính trị - xã hội, văn hóa - tư tưởng của sứ mệnh lịch sử.",
    link: "/historical-mission",
  },
  {
    title: "3. Điều kiện quy định sứ mệnh",
    desc: "Bao gồm điều kiện khách quan (địa vị kinh tế - xã hội) và điều kiện chủ quan (Đảng, liên minh giai cấp, phát triển GCCN).",
    link: "/historical-mission",
  },
  {
    title: "4. Đặc điểm GCCN hiện nay",
    desc: "Xu hướng tri thức hóa, toàn cầu hóa và những biến đổi trong đời sống - lao động của GCCN hiện đại.",
    link: "/working-class",
  },
  {
    title: "5. Sứ mệnh GCCN Việt Nam",
    desc: "Nêu đặc thù lịch sử, vai trò lãnh đạo cách mạng và bảng so sánh GCCN thế kỷ XIX - hiện nay.",
    link: "/historical-mission",
  },
];

const references = [
  "Giáo trình Triết học Mác - Lênin (Bộ GD&ĐT)",
  "C. Mác và Ph. Ăngghen Toàn tập",
  "V.I. Lênin Toàn tập",
  "Tài liệu nội bộ môn MLN131 - phần GCCN và sứ mệnh lịch sử",
];

export default function About() {
  return (
    <div className="bg-white">
      {/* Page header */}
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-3">THƯ VIỆN</p>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">
            Tổng Quan <span className="italic text-red-400">Nội Dung Mới</span>
          </h1>
          <p className="text-gray-400 text-base max-w-2xl leading-relaxed">
            Trang tổng hợp cấu trúc kiến thức đã cập nhật theo tài liệu mới, giúp người học
            nắm nhanh các phần trọng tâm trước khi đi sâu vào từng chuyên mục.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* Structure */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              CẤU TRÚC TÀI LIỆU CẬP NHẬT
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200">
            {documentStructure.map((item) => (
              <div key={item.title} className="bg-white p-6 hover:bg-gray-50 transition-colors">
                <h3 className="text-sm font-black text-gray-900 mb-2 uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{item.desc}</p>
                <Link
                  to={item.link}
                  className="text-xs font-bold text-red-700 hover:text-red-900 tracking-wider"
                >
                  XEM CHI TIẾT →
                </Link>
              </div>
            ))}
          </div>
        </Reveal>

        {/* About project */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              VỀ DỰ ÁN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-gray-200 p-6">
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-4">
                🎯 Mục đích
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Đồng bộ nội dung website theo tài liệu mới để phục vụ học tập môn MLN131,
                đặc biệt nhấn mạnh phần <strong>bảng so sánh giai cấp công nhân</strong> và nội dung
                sứ mệnh lịch sử trong bối cảnh hiện đại.
              </p>
            </div>

            <div className="border border-gray-200 p-6">
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-4">
                📖 Tài liệu tham khảo
              </h3>
              <ul className="text-sm text-gray-600 space-y-2">
                {references.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="border border-gray-200 p-6">
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-4">
                💻 Công nghệ
              </h3>
              <div className="flex flex-wrap gap-2">
                {["React", "Vite", "TypeScript", "TailwindCSS", "React Router"].map((tech) => (
                  <span
                    key={tech}
                    className="border border-gray-200 text-gray-600 text-xs px-3 py-1 hover:border-red-300 hover:text-red-700 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-red-700 text-white p-6">
              <div className="text-yellow-300 text-4xl font-serif font-black leading-none mb-3">"</div>
              <p className="italic text-red-100 text-sm leading-relaxed mb-3">
                Học thuyết của Mác là học thuyết vạn năng vì nó là học thuyết chính xác.
              </p>
              <p className="text-xs font-black text-yellow-300 uppercase tracking-wider">
                — Vladimir Lenin
              </p>
            </div>
          </div>
        </Reveal>

        <GroupMembersSection />

        {/* Back to content */}
        <div className="flex gap-4">
          <Link
            to="/working-class"
            className="flex-1 border-2 border-gray-200 text-gray-700 hover:border-red-700 hover:text-red-700 text-xs font-bold tracking-wider uppercase px-6 py-4 text-center transition-colors"
          >
            ← Giai cấp công nhân
          </Link>
          <Link
            to="/historical-mission"
            className="flex-1 bg-red-700 hover:bg-red-800 text-white text-xs font-bold tracking-wider uppercase px-6 py-4 text-center transition-colors"
          >
            Sứ mệnh lịch sử →
          </Link>
        </div>
      </div>
    </div>
  );
}
