import { Link } from "react-router-dom";

const commitments = [
  {
    title: "Cam kết về nguồn tài liệu",
    points: [
      "Nội dung được xây dựng dựa trên giáo trình và tài liệu học thuật của môn MLN131.",
      "Mọi trích dẫn từ tài liệu tham khảo đều giữ đúng tinh thần học thuật, không xuyên tạc ngữ nghĩa.",
      "Nhóm thực hiện luôn cập nhật khi có thay đổi từ tài liệu giảng dạy chính thức.",
    ],
  },
  {
    title: "Cam kết về sử dụng công cụ và AI",
    points: [
      "Các công cụ AI chỉ đóng vai trò hỗ trợ tổng hợp, gợi ý diễn đạt và cấu trúc hóa nội dung.",
      "Mọi nội dung do AI gợi ý đều được đối chiếu lại trước khi công bố trên website.",
      "Không sử dụng AI để thay thế tư duy phản biện học thuật hoặc bịa đặt nguồn trích dẫn.",
    ],
  },
  {
    title: "Cam kết về trách nhiệm học thuật",
    points: [
      "Tôn trọng nguyên tắc trung thực học thuật và quyền sở hữu trí tuệ của các nguồn tài liệu.",
      "Chủ động tiếp nhận phản hồi để sửa lỗi nội dung khi phát hiện thiếu chính xác.",
      "Ưu tiên mục tiêu hỗ trợ học tập, không sử dụng nội dung website cho mục đích xuyên tạc kiến thức.",
    ],
  },
];

export default function Commitment() {
  return (
    <div className="bg-white">
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-3">CAM KẾT</p>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">
            Cam Kết <span className="italic text-red-400">Sử Dụng Nội Dung</span>
          </h1>
          <p className="text-gray-400 text-base max-w-2xl leading-relaxed">
            Trang tuyên bố nguyên tắc sử dụng tài liệu, công cụ và AI hỗ trợ trong quá trình xây dựng
            website học tập môn MLN131.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        {commitments.map((item) => (
          <section key={item.title} className="border border-gray-200 bg-white p-6 md:p-8">
            <h2 className="text-sm font-black text-red-700 uppercase tracking-widest mb-4">{item.title}</h2>
            <ul className="space-y-3 text-sm text-gray-700 leading-relaxed">
              {item.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="text-red-700 font-black">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="flex gap-4">
          <Link
            to="/"
            className="flex-1 border-2 border-gray-200 text-gray-700 hover:border-red-700 hover:text-red-700 text-xs font-bold tracking-wider uppercase px-6 py-4 text-center transition-colors"
          >
            ← Trang chủ
          </Link>
          <Link
            to="/about"
            className="flex-1 bg-red-700 hover:bg-red-800 text-white text-xs font-bold tracking-wider uppercase px-6 py-4 text-center transition-colors"
          >
            Xem tổng quan →
          </Link>
        </div>
      </div>
    </div>
  );
}
