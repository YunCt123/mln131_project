import { Link } from "react-router-dom";
import GroupMembersSection from "../components/GroupMembersSection";

const collections = [
  { icon: "📕", count: "1,240", label: "Tác phẩm kinh điển", desc: "Các tác phẩm gốc của Marx, Engels, Lenin và các nhà kinh điển của chủ nghĩa Mác." },
  { icon: "📑", count: "3,582", label: "Luận văn nghiên cứu", desc: "Công trình nghiên cứu khoa học về triết học Mác – Lênin từ các trường đại học trong nước và quốc tế." },
  { icon: "🌐", count: "890", label: "Bản dịch quốc tế", desc: "Tài liệu được dịch từ nhiều ngôn ngữ, giúp tiếp cận kho tri thức trên toàn thế giới." },
  { icon: "🖼️", count: "520", label: "Tư liệu hình ảnh", desc: "Ảnh lịch sử, chân dung các nhà tư tưởng lớn và tư liệu minh họa quý giá." },
];

const subjects = [
  {
    title: "Duy vật biện chứng",
    desc: "Hệ thống quan điểm về thế giới quan và phương pháp luận khoa học của chủ nghĩa Mác – Lênin.",
    link: "/working-class",
  },
  {
    title: "Duy vật lịch sử",
    desc: "Học thuyết về quy luật phát triển của xã hội loài người và vai trò của sản xuất vật chất.",
    link: "/historical-mission",
  },
  {
    title: "Kinh tế chính trị Mác – Lênin",
    desc: "Phân tích phương thức sản xuất tư bản chủ nghĩa, quy luật giá trị thặng dư và sự vận động của tư bản.",
    link: "/working-class",
  },
  {
    title: "Chủ nghĩa xã hội khoa học",
    desc: "Lý luận về con đường đi lên chủ nghĩa xã hội và vai trò lãnh đạo của Đảng Cộng sản.",
    link: "/historical-mission",
  },
];

export default function About() {
  return (
    <div className="bg-white">
      {/* Page header */}
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-3">THƯ VIỆN</p>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">
            Kho Lưu Trữ <span className="italic text-red-400">Triết Học</span>
          </h1>
          <p className="text-gray-400 text-base max-w-2xl leading-relaxed">
            Nơi lưu giữ, nghiên cứu và phát huy các giá trị tư tưởng của chủ nghĩa Mác – Lênin
            cho các thế hệ hiện tại và mai sau.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        {/* Archive stats */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              BỘ SƯU TẬP TÀI LIỆU
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gray-200 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
            {collections.map((col) => (
              <div key={col.label} className="p-6 text-center hover:bg-gray-50 transition-colors">
                <div className="text-3xl mb-3">{col.icon}</div>
                <div className="text-3xl font-black text-red-700 font-serif mb-1">{col.count}</div>
                <div className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-3">
                  {col.label}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{col.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subjects */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              CÁC CHUYÊN MỤC
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200">
            {subjects.map((s) => (
              <div key={s.title} className="bg-white p-6 hover:bg-gray-50 transition-colors">
                <h3 className="text-sm font-black text-gray-900 mb-2 uppercase tracking-wide">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{s.desc}</p>
                <Link
                  to={s.link}
                  className="text-xs font-bold text-red-700 hover:text-red-900 tracking-wider"
                >
                  XEM CHI TIẾT →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* About project */}
        <section>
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
                Xây dựng website giáo dục trực tuyến giúp sinh viên dễ dàng tiếp cận nội dung
                môn Triết học Mác – Lênin (MLN131), tập trung vào chủ đề{" "}
                <strong>sứ mệnh lịch sử của giai cấp công nhân</strong>.
              </p>
            </div>

            <div className="border border-gray-200 p-6">
              <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-4">
                📖 Tài liệu tham khảo
              </h3>
              <ul className="text-sm text-gray-600 space-y-2">
                <li>• Giáo trình Triết học Mác – Lênin (Bộ GD&ĐT)</li>
                <li>• C. Mác và Ph. Ăngghen Toàn tập</li>
                <li>• V.I. Lênin Toàn tập</li>
                <li>• NXB Chính trị Quốc gia</li>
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
        </section>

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
