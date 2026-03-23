import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const characteristics = [
  {
    icon: "🏭",
    title: "Hình thành cùng nền đại công nghiệp",
    desc: "Giai cấp công nhân là tập đoàn xã hội ổn định, hình thành và phát triển cùng tiến trình của nền công nghiệp hiện đại.",
  },
  {
    icon: "⚙️",
    title: "Phương thức lao động công nghiệp",
    desc: "Là những người trực tiếp hoặc gián tiếp vận hành các công cụ sản xuất có tính chất công nghiệp ngày càng hiện đại và xã hội hóa cao.",
  },
  {
    icon: "🚫",
    title: "Địa vị trong quan hệ sản xuất tư bản",
    desc: "Trong chủ nghĩa tư bản, công nhân không có tư liệu sản xuất, buộc phải bán sức lao động cho nhà tư bản để sống.",
  },
  {
    icon: "⛓️",
    title: "Bị bóc lột giá trị thặng dư",
    desc: "Đây là địa vị kinh tế điển hình của giai cấp công nhân trong hệ thống quan hệ sản xuất tư bản chủ nghĩa.",
  },
];

const modernFeatures = [
  {
    title: "Xu hướng tri thức hóa",
    desc: "Công nhân hiện đại có trình độ học vấn và chuyên môn ngày càng cao, xuất hiện ngày càng nhiều lao động " +
      "áo trắng, áo xám trong các ngành công nghệ.",
  },
  {
    title: "Biến đổi đời sống và thu nhập",
    desc: "Đời sống của một bộ phận công nhân được cải thiện đáng kể; một số người có cổ phần hoặc sở hữu một phần nhỏ tư bản qua cổ phiếu.",
  },
  {
    title: "Tính toàn cầu hóa",
    desc: "Giai cấp công nhân tham gia sâu vào chuỗi cung ứng toàn cầu, phân bố rộng ở cả các nước phát triển và đang phát triển.",
  },
  {
    title: "Bản chất không thay đổi",
    desc: "Dù hình thức lao động và đấu tranh thay đổi, công nhân vẫn cơ bản không làm chủ tư liệu sản xuất chủ yếu và vẫn chịu bóc lột giá trị thặng dư.",
  },
];

export default function WorkingClass() {
  return (
    <div className="bg-white">
      {/* Page header */}
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-3">HỆ TƯ TƯỞNG</p>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">
            Giai Cấp <span className="italic text-red-400">Công Nhân</span>
          </h1>
          <p className="text-gray-400 text-base max-w-2xl leading-relaxed">
            Quan điểm cơ bản của chủ nghĩa Mác - Lênin về giai cấp công nhân: khái niệm,
            đặc điểm nhận diện và những biến đổi của giai cấp công nhân trong bối cảnh hiện nay.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
        {/* Section 1 */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              1. KHÁI NIỆM GIAI CẤP CÔNG NHÂN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Giai cấp công nhân là một tập đoàn xã hội ổn định, hình thành và phát triển cùng
              với quá trình phát triển của nền công nghiệp hiện đại. Đây là lực lượng lao động
              chủ yếu trong nền sản xuất có trình độ xã hội hóa cao.
            </p>
            <p>
              Xét về phương thức sản xuất, họ là những người trực tiếp hoặc gián tiếp vận hành
              các công cụ sản xuất công nghiệp ngày càng hiện đại. Xét về quan hệ sản xuất trong
              chế độ tư bản chủ nghĩa, họ không có tư liệu sản xuất, phải bán sức lao động và bị
              bóc lột giá trị thặng dư.
            </p>
          </div>

          <div className="mt-8 border-l-4 border-red-700 bg-red-50 pl-6 py-4 pr-4">
            <p className="italic text-gray-700 mb-2">
              "Vô sản tất cả các nước, đoàn kết lại!"
            </p>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              — Karl Marx &amp; Friedrich Engels, Tuyên ngôn của Đảng Cộng sản (1848)
            </p>
          </div>
        </Reveal>

        {/* Section 2 */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              2. ĐẶC ĐIỂM CỦA GIAI CẤP CÔNG NHÂN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Những đặc điểm dưới đây cho thấy vì sao giai cấp công nhân vừa là sản phẩm của nền đại
            công nghiệp, vừa là lực lượng có vai trò lịch sử đặc biệt trong tiến trình phát triển xã hội:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-gray-200 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {characteristics.map((item) => (
              <div
                key={item.title}
                className="relative overflow-hidden p-6 bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="text-2xl mb-3 block text-red-700">{item.icon}</span>
                <h3 className="text-xs font-black text-gray-900 mb-2 uppercase tracking-wide">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                <span className="absolute -bottom-3 -right-3 text-8xl opacity-[0.04] select-none pointer-events-none">
                  {item.icon}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-gray-500 leading-relaxed">
            Những đặc điểm này tạo nên vai trò lịch sử đặc biệt của giai cấp công nhân trong sự
            phát triển của xã hội.
          </p>
        </Reveal>

        {/* Section 4 */}
        <Reveal>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              3. ĐẶC ĐIỂM GCCN HIỆN NAY
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Trong bối cảnh thế kỷ 21, giai cấp công nhân có nhiều thay đổi về trình độ, cơ cấu lao động
            và phạm vi hoạt động, nhưng bản chất kinh tế - xã hội cốt lõi vẫn không thay đổi.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {modernFeatures.map((item) => (
              <article key={item.title} className="border border-gray-200 bg-white p-6">
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-wide mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>
        </Reveal>

        {/* Conclusion */}
        <div className="bg-gray-900 text-white p-8">
          <h3 className="font-serif text-xl font-bold text-yellow-300 mb-4">Gợi Mở Học Tập</h3>
          <p className="text-gray-300 leading-relaxed">
            Từ khái niệm và đặc điểm trên, có thể thấy giai cấp công nhân không chỉ là lực lượng
            sản xuất quan trọng mà còn là chủ thể trung tâm trong lý luận về sứ mệnh lịch sử của
            chủ nghĩa Mác – Lênin.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex gap-4">
          <Link
            to="/"
            className="flex-1 border-2 border-gray-200 text-gray-700 hover:border-red-700 hover:text-red-700 text-xs font-bold tracking-wider uppercase px-6 py-4 text-center transition-colors"
          >
            ← Trang chủ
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
