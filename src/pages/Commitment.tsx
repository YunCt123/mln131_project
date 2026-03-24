import { Link } from "react-router-dom";

const toolsUsed = [
  {
    icon: "🤖",
    title: "AI hỗ trợ lập trình",
    points: [
      "Sử dụng AI để gợi ý cấu trúc component, tối ưu giao diện và tăng tốc xử lý lỗi code.",
      "Mã nguồn do AI đề xuất luôn được nhóm đọc lại, chỉnh sửa và kiểm thử trước khi đưa vào dự án.",
      "AI chỉ là công cụ hỗ trợ, không thay thế việc hiểu logic và kiến trúc ứng dụng của nhóm.",
    ],
  },
  {
    icon: "🔎",
    title: "Gemini tìm kiếm tài liệu và nguồn",
    points: [
      "Sử dụng Gemini để tìm tài liệu nền tảng, từ khóa học thuật và nguồn tham khảo liên quan môn MLN131.",
      "Ưu tiên các nguồn có độ tin cậy cao như giáo trình, bài giảng chính thức và tài liệu học thuật.",
      "Mọi thông tin thu thập từ Gemini đều được đối chiếu chéo trước khi sử dụng trên website.",
    ],
  },
  {
    icon: "✅",
    title: "Quy trình kiểm chứng nội dung",
    points: [
      "Mỗi nội dung đều trải qua bước rà soát ngữ nghĩa để tránh sai lệch so với tài liệu gốc.",
      "Khi có nhiều nguồn khác nhau, nhóm sẽ ưu tiên nguồn chính thống và cập nhật mới nhất.",
      "Nội dung website hướng tới hỗ trợ học tập, minh bạch về công cụ đã sử dụng trong quá trình thực hiện.",
    ],
  },
];

export default function Commitment() {
  return (
    <div className="bg-white">
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-3">PHƯƠNG TIỆN SỬ DỤNG</p>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">
            Công Cụ <span className="italic text-red-400">Hỗ Trợ Thực Hiện</span>
          </h1>
          <p className="text-gray-400 text-base max-w-2xl leading-relaxed">
            Trang mô tả các phương tiện nhóm đã sử dụng để xây dựng website, bao gồm AI hỗ trợ code,
            Gemini cho tìm kiếm tài liệu và quy trình kiểm chứng nguồn tham khảo.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-8">
        {toolsUsed.map((item) => (
          <section key={item.title} className="border border-gray-200 bg-white p-6 md:p-8">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-lg"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <h2 className="text-sm font-black text-red-700 uppercase tracking-widest">{item.title}</h2>
            </div>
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
