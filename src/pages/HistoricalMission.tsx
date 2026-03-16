import { Link } from "react-router-dom";

const missionTasks = [
  {
    area: "Kinh tế",
    title: "Giải phóng lực lượng sản xuất",
    desc: "Giai cấp công nhân là nhân tố hàng đầu của lực lượng sản xuất xã hội hóa cao, đại biểu cho quan hệ sản xuất mới dựa trên chế độ công hữu.",
  },
  {
    area: "Chính trị - xã hội",
    title: "Lật đổ ách thống trị tư sản",
    desc: "Tiến hành cách mạng xã hội chủ nghĩa, thiết lập chính quyền nhà nước của nhân dân lao động, thực hiện chuyên chính vô sản.",
  },
  {
    area: "Văn hóa - tư tưởng",
    title: "Xây dựng nền tảng tư tưởng mới",
    desc: "Xây dựng hệ tư tưởng Mác - Lênin, cải tạo tâm lý xã hội cũ và phát triển nền văn hóa tiên tiến, đậm đà bản sắc dân tộc, giàu tính nhân văn.",
  },
];

const objectiveConditions = [
  {
    title: "Địa vị kinh tế - xã hội",
    desc: "Giai cấp công nhân là sản phẩm của nền đại công nghiệp, đại diện cho phương thức sản xuất tiên tiến và giữ vai trò quyết định trong xã hội hiện đại.",
  },
  {
    title: "Đặc điểm chính trị - xã hội",
    desc: "Từ môi trường lao động công nghiệp, công nhân rèn luyện được tính tổ chức và kỷ luật cao, tinh thần cách mạng triệt để và bản chất quốc tế.",
  },
];

const subjectiveConditions = [
  {
    title: "Phát triển bản thân giai cấp công nhân",
    desc: "Cả số lượng và chất lượng đều cần được nâng cao, đặc biệt là trình độ học vấn, kỹ năng nghề nghiệp và năng lực tiếp cận khoa học - công nghệ.",
  },
  {
    title: "Vai trò của Đảng Cộng sản",
    desc: "Đảng là đội tiên phong, đưa lý luận khoa học của chủ nghĩa Mác - Lênin vào phong trào công nhân để biến khả năng lịch sử thành hiện thực.",
  },
  {
    title: "Liên minh giai cấp và lực lượng xã hội",
    desc: "Cần xây dựng liên minh công nhân - nông dân và mở rộng đoàn kết với các tầng lớp nhân dân lao động để tạo nền tảng chính trị - xã hội vững chắc.",
  },
];

export default function HistoricalMission() {
  return (
    <div className="bg-white">
      {/* Page header */}
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-3">LỊCH SỬ</p>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">
            Sứ Mệnh <span className="italic text-red-400">Lịch Sử</span>
          </h1>
          <p className="text-gray-400 text-base max-w-2xl leading-relaxed">
            Nội dung sứ mệnh lịch sử của giai cấp công nhân và các điều kiện để biến sứ mệnh đó
            từ khả năng khách quan thành hiện thực cách mạng.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
        {/* Section 3 */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              2. NỘI DUNG SỨ MỆNH LỊCH SỬ
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Sứ mệnh lịch sử của giai cấp công nhân không chỉ dừng ở việc lật đổ một trật tự cũ,
            mà còn là quá trình kiến tạo xã hội mới trên cả ba phương diện kinh tế, chính trị - xã hội
            và văn hóa - tư tưởng:
          </p>

          <div className="border border-gray-200 divide-y divide-gray-200">
            {missionTasks.map((item) => (
              <div
                key={item.area}
                className="flex gap-6 p-6 bg-white hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="text-xs font-black text-red-700 uppercase tracking-wider mb-2">{item.area}</p>
                  <h3 className="text-sm font-black text-gray-900 mb-2 uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4 */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              3. ĐIỀU KIỆN KHÁCH QUAN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Cơ sở khách quan quy định vai trò lịch sử của giai cấp công nhân bao gồm địa vị kinh tế - xã hội
            và các phẩm chất chính trị được hình thành trong sản xuất công nghiệp hiện đại.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {objectiveConditions.map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 p-6">
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4 */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              4. ĐIỀU KIỆN CHỦ QUAN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="bg-gray-50 border border-gray-200 p-8">
            <p className="text-gray-700 leading-relaxed mb-6">
              Để thực hiện được sứ mệnh lịch sử trong thực tế, giai cấp công nhân cần hội đủ các
              điều kiện chủ quan sau:
            </p>
            <div className="space-y-3">
              {subjectiveConditions.map((item) => (
                <div key={item.title} className="bg-white border border-gray-200 p-5">
                  <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Navigation */}
        <div className="flex gap-4">
          <Link
            to="/working-class"
            className="flex-1 border-2 border-gray-200 text-gray-700 hover:border-red-700 hover:text-red-700 text-xs font-bold tracking-wider uppercase px-6 py-4 text-center transition-colors"
          >
            ← Giai cấp công nhân
          </Link>
          <Link
            to="/about"
            className="flex-1 bg-red-700 hover:bg-red-800 text-white text-xs font-bold tracking-wider uppercase px-6 py-4 text-center transition-colors"
          >
            Thư viện →
          </Link>
        </div>
      </div>
    </div>
  );
}

