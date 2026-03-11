import { Link } from "react-router-dom";

const missionTasks = [
  {
    num: "01",
    title: "Lật đổ chế độ tư bản chủ nghĩa",
    desc: "Giai cấp công nhân đấu tranh chống lại sự áp bức và bóc lột của giai cấp tư sản nhằm thay đổi hệ thống xã hội hiện tại.",
  },
  {
    num: "02",
    title: "Thiết lập chính quyền của giai cấp công nhân",
    desc: "Sau khi giành được chính quyền, giai cấp công nhân sẽ xây dựng nhà nước mới nhằm bảo vệ quyền lợi của nhân dân lao động.",
  },
  {
    num: "03",
    title: "Xây dựng xã hội xã hội chủ nghĩa",
    desc: "Mục tiêu là thiết lập một xã hội công bằng, nơi tư liệu sản xuất thuộc về toàn xã hội và mọi người đều có cơ hội phát triển.",
  },
];

const meanings = [
  { icon: "🏛️", label: "Giải phóng giai cấp công nhân" },
  { icon: "🌍", label: "Giải phóng toàn xã hội" },
  { icon: "⚖️", label: "Xây dựng xã hội công bằng" },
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
            Theo quan điểm của chủ nghĩa Mác – Lênin, giai cấp công nhân có sứ mệnh lịch sử là
            xóa bỏ chế độ tư bản chủ nghĩa và xây dựng xã hội xã hội chủ nghĩa và cộng sản chủ nghĩa.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
        {/* Section 3 */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              3. SỨ MỆNH LỊCH SỬ CỦA GIAI CẤP CÔNG NHÂN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">
            Theo quan điểm của chủ nghĩa Mác – Lênin, giai cấp công nhân có sứ mệnh lịch sử là
            xóa bỏ chế độ tư bản chủ nghĩa và xây dựng một xã hội mới – xã hội xã hội chủ nghĩa
            và cộng sản chủ nghĩa. Sứ mệnh này bao gồm các nhiệm vụ chính:
          </p>

          <div className="border border-gray-200 divide-y divide-gray-200">
            {missionTasks.map((item) => (
              <div
                key={item.num}
                className="flex gap-6 p-6 bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="text-3xl font-black text-red-100 font-serif shrink-0 leading-none w-10">
                  {item.num}
                </span>
                <div>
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
              4. VAI TRÒ CỦA ĐẢNG CỘNG SẢN
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Theo <strong className="text-gray-900">Vladimir Lenin</strong>, để thực hiện sứ
                mệnh lịch sử của mình, giai cấp công nhân cần có sự lãnh đạo của{" "}
                <strong className="text-gray-900">Đảng Cộng sản</strong> – đội tiên phong của
                giai cấp công nhân.
              </p>
              <p>
                Đảng có nhiệm vụ tổ chức, lãnh đạo và định hướng phong trào cách mạng nhằm xây
                dựng xã hội mới.
              </p>
            </div>
            <div className="bg-red-700 text-white p-8">
              <div className="text-yellow-300 text-5xl font-serif font-black leading-none mb-4">"</div>
              <p className="italic text-red-100 leading-relaxed mb-4">
                Hãy cho chúng tôi một tổ chức những người cách mạng và chúng tôi sẽ lật nhào
                nước Nga.
              </p>
              <p className="text-xs font-black text-yellow-300 uppercase tracking-wider">
                — Vladimir Lenin
              </p>
            </div>
          </div>
        </section>

        {/* Section 5 */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
              5. Ý NGHĨA CỦA SỨ MỆNH LỊCH SỬ
            </h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="bg-gray-50 border border-gray-200 p-8">
            <p className="text-gray-700 leading-relaxed mb-8">
              Sứ mệnh lịch sử của giai cấp công nhân không chỉ nhằm giải phóng chính họ mà còn{" "}
              <strong>giải phóng toàn xã hội</strong> khỏi áp bức và bất công. Điều này góp phần
              xây dựng một xã hội phát triển, dân chủ và công bằng hơn.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {meanings.map((item) => (
                <div
                  key={item.label}
                  className="bg-white border border-gray-200 p-5 text-center hover:border-red-300 transition-colors"
                >
                  <span className="text-3xl block mb-2">{item.icon}</span>
                  <p className="text-xs font-bold text-gray-700 uppercase tracking-wide">{item.label}</p>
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

