import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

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

const vietnamFeatures = [
  {
    title: "Nguồn gốc lịch sử",
    desc: "Giai cấp công nhân Việt Nam ra đời trước giai cấp tư sản dân tộc, gắn với quá trình khai thác thuộc địa của thực dân Pháp.",
  },
  {
    title: "Vai trò lãnh đạo cách mạng",
    desc: "Giai cấp công nhân là lực lượng lãnh đạo cách mạng thông qua đội tiên phong là Đảng Cộng sản Việt Nam.",
  },
  {
    title: "Nhiệm vụ hiện nay",
    desc: "Đi đầu trong công nghiệp hóa, hiện đại hóa; giữ vững bản chất giai cấp công nhân của Đảng; là nòng cốt trong khối đại đoàn kết toàn dân tộc.",
  },
];

const comparisonRows = [
  {
    criterion: "Công cụ và phương thức sản xuất",
    xix: "Gắn liền với máy móc cơ khí, hơi nước; sản xuất dây chuyền còn thô sơ.",
    now: "Gắn liền với công nghệ cao, tự động hóa, điện tử, IoT và AI.",
  },
  {
    criterion: "Trình độ và tính chất lao động",
    xix: "Chủ yếu lao động cơ bắp (công nhân áo xanh), trình độ văn hóa và chuyên môn còn thấp.",
    now: "Xu hướng tri thức hóa (công nhân áo trắng/áo xám), đòi hỏi kỹ năng chuyên môn, kỹ năng mềm và sáng tạo cao.",
  },
  {
    criterion: "Quan hệ sở hữu tư liệu sản xuất",
    xix: "Hoàn toàn không có tư liệu sản xuất, chỉ bán sức lao động để sống.",
    now: "Vẫn không làm chủ tư liệu sản xuất chủ yếu, nhưng một bộ phận có cổ phần, sở hữu một phần nhỏ tư bản qua cổ phiếu.",
  },
  {
    criterion: "Đời sống và thu nhập",
    xix: "Bần cùng hóa, mức lương tối thiểu chỉ đủ tái tạo sức lao động đơn giản.",
    now: "Đời sống được cải thiện đáng kể; một bộ phận có thu nhập cao và thuộc tầng lớp trung lưu.",
  },
  {
    criterion: "Địa vị chính trị - xã hội",
    xix: "Là giai cấp đối kháng trực tiếp, quyết liệt với giai cấp tư sản.",
    now: "Sự đối kháng vẫn tồn tại nhưng hình thức đấu tranh đa dạng hơn qua pháp luật, thương lượng và công đoàn.",
  },
  {
    criterion: "Phạm vi và quy mô",
    xix: "Tập trung chủ yếu ở các nước tư bản phát triển tại châu Âu.",
    now: "Mang tính toàn cầu hóa; giai cấp công nhân ở các nước đang phát triển tăng nhanh về số lượng.",
  },
];

const relatedVideos = [
  {
    title: "Vai trò lịch sử của giai cấp công nhân Việt Nam (Đài PT-TH An Giang)",
    url: "https://www.youtube.com/watch?v=-hr-F2GxvLs",
  },
  {
    title: "Tư liệu tham khảo 1",
    url: "http://youtube.com/watch?v=gpmJJoYpnOk",
  },
  {
    title: "Tư liệu tham khảo 2",
    url: "https://www.youtube.com/watch?v=ZBexDD2V9Cs",
  },
  {
    title: "Tư liệu tham khảo 3",
    url: "https://www.youtube.com/watch?v=dLsBPvi6RII",
  },
  {
    title: "Tư liệu tham khảo 4",
    url: "https://www.youtube.com/watch?v=VDxDbodJFeQ",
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
            từ khả năng khách quan thành hiện thực; đồng thời làm rõ đặc thù GCCN Việt Nam và
            bảng so sánh GCCN thế kỷ XIX với hiện nay.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
        {/* Section 3 */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              1. NỘI DUNG SỨ MỆNH LỊCH SỬ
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
        </Reveal>

        {/* Section 4 */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              2. ĐIỀU KIỆN KHÁCH QUAN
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
        </Reveal>

        {/* Section 4 */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              3. ĐIỀU KIỆN CHỦ QUAN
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
        </Reveal>

        {/* Section 5 */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              4. SỨ MỆNH GCCN VIỆT NAM
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {vietnamFeatures.map((item) => (
              <article key={item.title} className="border border-gray-200 bg-white p-6">
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="border border-gray-200 bg-white overflow-x-auto">
            <div className="px-5 py-4 border-b border-gray-200 bg-gray-50">
              <h3 className="text-xs font-black text-red-700 uppercase tracking-widest">
                BẢNG SO SÁNH GIAI CẤP CÔNG NHÂN THẾ KỶ XIX VÀ HIỆN NAY
              </h3>
            </div>

            <table className="min-w-230 w-full text-left">
              <thead>
                <tr className="bg-gray-900 text-white">
                  <th className="px-5 py-3 text-xs font-black uppercase tracking-wider">Tiêu chí</th>
                  <th className="px-5 py-3 text-xs font-black uppercase tracking-wider">GCCN thế kỷ XIX</th>
                  <th className="px-5 py-3 text-xs font-black uppercase tracking-wider">GCCN hiện nay</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.criterion} className="border-t border-gray-200 align-top">
                    <td className="px-5 py-4 text-sm font-bold text-gray-900">{row.criterion}</td>
                    <td className="px-5 py-4 text-sm text-gray-600 leading-relaxed">{row.xix}</td>
                    <td className="px-5 py-4 text-sm text-gray-600 leading-relaxed">{row.now}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 border border-gray-200 bg-gray-50 p-6">
            <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-4">
              Video tư liệu tham khảo
            </h3>
            <ul className="space-y-2">
              {relatedVideos.map((video) => (
                <li key={video.url}>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-red-700 hover:text-red-900 underline"
                  >
                    {video.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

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

