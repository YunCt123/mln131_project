import { Link } from "react-router-dom";

const characteristics = [
  {
    icon: "⚙️",
    title: "Lao động công nghiệp hiện đại",
    desc: "Lao động trong nền sản xuất công nghiệp hiện đại, vận hành máy móc và công nghệ tiên tiến, gắn liền với phương thức sản xuất tư bản chủ nghĩa.",
  },
  {
    icon: "🚫",
    title: "Không sở hữu tư liệu sản xuất",
    desc: "Không có tư liệu sản xuất, bị buộc phải bán sức lao động cho giai cấp tư sản để sinh tồn – đây là đặc điểm kinh tế cơ bản nhất.",
  },
  {
    icon: "⛓️",
    title: "Bị bóc lột giá trị thặng dư",
    desc: "Bị giai cấp tư sản bóc lột thông qua giá trị thặng dư – phần giá trị do công nhân tạo ra nhưng không được trả công xứng đáng.",
  },
  {
    icon: "✊",
    title: "Tính tổ chức và kỷ luật cao",
    desc: "Có tính tổ chức, kỷ luật cao và tinh thần đấu tranh cách mạng mạnh mẽ – được rèn luyện qua lao động tập thể trong nền đại công nghiệp.",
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
            Quan điểm cơ bản của chủ nghĩa Mác – Lênin về giai cấp công nhân và đặc điểm của
            họ trong xã hội tư bản chủ nghĩa.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
        {/* Section 1 */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              1. KHÁI NIỆM GIAI CẤP CÔNG NHÂN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Theo học thuyết của <strong className="text-gray-900">Karl Marx</strong> và{" "}
              <strong className="text-gray-900">Friedrich Engels</strong>, giai cấp công nhân là
              những người lao động trong nền sản xuất công nghiệp hiện đại, không sở hữu tư liệu
              sản xuất và phải bán sức lao động của mình cho giai cấp tư sản để kiếm sống.
            </p>
            <p>
              Trong xã hội tư bản chủ nghĩa, giai cấp công nhân đóng vai trò quan trọng trong
              quá trình sản xuất vật chất và là lực lượng trực tiếp tạo ra của cải cho xã hội.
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
        </section>

        {/* Section 2 */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              2. ĐẶC ĐIỂM CỦA GIAI CẤP CÔNG NHÂN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Giai cấp công nhân có một số đặc điểm cơ bản tạo nên vai trò lịch sử đặc biệt trong
            sự phát triển của xã hội:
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
        </section>

        {/* Conclusion */}
        <div className="bg-gray-900 text-white p-8">
          <h3 className="font-serif text-xl font-bold text-yellow-300 mb-4">Ý Nghĩa Lịch Sử</h3>
          <p className="text-gray-300 leading-relaxed">
            Chính vì những đặc điểm trên, chủ nghĩa Mác – Lênin xác định giai cấp công nhân là
            giai cấp tiên phong, có sứ mệnh lịch sử xóa bỏ chế độ tư bản chủ nghĩa và xây dựng
            xã hội mới – xã hội xã hội chủ nghĩa và cộng sản chủ nghĩa.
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
