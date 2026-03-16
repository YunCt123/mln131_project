import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type Option = "A" | "B" | "C" | "D";

type QuizQuestion = {
  id: number;
  question: string;
  options: Record<Option, string>;
  correct: Option;
};

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Theo quan điểm của chủ nghĩa Mác – Lênin, giai cấp công nhân là giai cấp:",
    options: {
      A: "Lao động trong lĩnh vực nông nghiệp",
      B: "Lao động trong nền sản xuất công nghiệp hiện đại",
      C: "Lao động trí óc trong xã hội",
      D: "Sở hữu tư liệu sản xuất",
    },
    correct: "B",
  },
  {
    id: 2,
    question: "Giai cấp công nhân ra đời gắn liền với:",
    options: {
      A: "Sự phát triển của nền kinh tế thị trường",
      B: "Sự phát triển của nền đại công nghiệp",
      C: "Sự phát triển của thương mại quốc tế",
      D: "Sự phát triển của nông nghiệp",
    },
    correct: "B",
  },
  {
    id: 3,
    question: "Đặc điểm kinh tế cơ bản của giai cấp công nhân trong xã hội tư bản là:",
    options: {
      A: "Sở hữu tư liệu sản xuất",
      B: "Làm chủ doanh nghiệp",
      C: "Không có tư liệu sản xuất, phải bán sức lao động",
      D: "Là tầng lớp trung lưu",
    },
    correct: "C",
  },
  {
    id: 4,
    question: "Theo chủ nghĩa Mác – Lênin, giai cấp công nhân đại diện cho:",
    options: {
      A: "Quan hệ sản xuất cũ",
      B: "Lực lượng sản xuất tiên tiến",
      C: "Giai cấp thống trị",
      D: "Lực lượng thương mại",
    },
    correct: "B",
  },
  {
    id: 5,
    question: "Khái niệm “sứ mệnh lịch sử của giai cấp công nhân” được hiểu là:",
    options: {
      A: "Vai trò kinh tế của công nhân",
      B: "Nhiệm vụ lịch sử do điều kiện kinh tế – xã hội quy định",
      C: "Nghĩa vụ lao động của công nhân",
      D: "Trách nhiệm cá nhân của công nhân",
    },
    correct: "B",
  },
  {
    id: 6,
    question: "Theo chủ nghĩa Mác – Lênin, sứ mệnh lịch sử của giai cấp công nhân là:",
    options: {
      A: "Phát triển kinh tế tư bản",
      B: "Lật đổ chủ nghĩa tư bản và xây dựng xã hội mới",
      C: "Tăng năng suất lao động",
      D: "Phát triển thương mại",
    },
    correct: "B",
  },
  {
    id: 7,
    question: "Mục tiêu cuối cùng của sứ mệnh lịch sử của giai cấp công nhân là:",
    options: {
      A: "Xây dựng xã hội tư bản phát triển",
      B: "Xây dựng xã hội xã hội chủ nghĩa và cộng sản chủ nghĩa",
      C: "Xây dựng xã hội nông nghiệp",
      D: "Phát triển thương mại toàn cầu",
    },
    correct: "B",
  },
  {
    id: 8,
    question:
      "Nội dung sứ mệnh lịch sử của giai cấp công nhân được thể hiện chủ yếu trên bao nhiêu lĩnh vực?",
    options: {
      A: "2",
      B: "3",
      C: "4",
      D: "5",
    },
    correct: "B",
  },
  {
    id: 9,
    question: "Ba lĩnh vực chủ yếu của sứ mệnh lịch sử của giai cấp công nhân là:",
    options: {
      A: "Kinh tế – chính trị – văn hóa tư tưởng",
      B: "Kinh tế – quân sự – chính trị",
      C: "Chính trị – khoa học – quân sự",
      D: "Kinh tế – thương mại – giáo dục",
    },
    correct: "A",
  },
  {
    id: 10,
    question: "Trong lĩnh vực kinh tế, giai cấp công nhân có nhiệm vụ:",
    options: {
      A: "Phát triển thương mại",
      B: "Xóa bỏ chế độ chiếm hữu tư nhân tư bản chủ nghĩa",
      C: "Mở rộng thị trường",
      D: "Tăng xuất khẩu",
    },
    correct: "B",
  },
  {
    id: 11,
    question: "Trong lĩnh vực chính trị – xã hội, giai cấp công nhân có nhiệm vụ:",
    options: {
      A: "Nắm quyền lực nhà nước",
      B: "Phát triển kinh tế tư bản",
      C: "Phát triển thị trường",
      D: "Phát triển giáo dục",
    },
    correct: "A",
  },
  {
    id: 12,
    question: "Trong lĩnh vực văn hóa – tư tưởng, giai cấp công nhân có nhiệm vụ:",
    options: {
      A: "Xây dựng nền văn hóa mới",
      B: "Phát triển thương mại",
      C: "Mở rộng thị trường",
      D: "Phát triển nông nghiệp",
    },
    correct: "A",
  },
  {
    id: 13,
    question: "Đảng Cộng sản được xem là:",
    options: {
      A: "Tổ chức kinh tế",
      B: "Đội tiên phong của giai cấp công nhân",
      C: "Tổ chức văn hóa",
      D: "Tổ chức xã hội",
    },
    correct: "B",
  },
  {
    id: 14,
    question: "Điều kiện khách quan để giai cấp công nhân thực hiện sứ mệnh lịch sử là:",
    options: {
      A: "Vị trí trong nền sản xuất công nghiệp hiện đại",
      B: "Sự giàu có của công nhân",
      C: "Số lượng dân cư",
      D: "Trình độ thương mại",
    },
    correct: "A",
  },
  {
    id: 15,
    question: "Một trong những đặc điểm giúp giai cấp công nhân có khả năng lãnh đạo cách mạng là:",
    options: {
      A: "Tính tổ chức và kỷ luật cao",
      B: "Tính cá nhân cao",
      C: "Sự giàu có",
      D: "Sự phân tán",
    },
    correct: "A",
  },
  {
    id: 16,
    question: "Theo chủ nghĩa Mác – Lênin, giai cấp công nhân có tính:",
    options: {
      A: "Dân tộc hẹp hòi",
      B: "Quốc tế",
      C: "Thương mại",
      D: "Cá nhân",
    },
    correct: "B",
  },
  {
    id: 17,
    question: "Liên minh cơ bản trong cách mạng xã hội chủ nghĩa là:",
    options: {
      A: "Công nhân – trí thức",
      B: "Công nhân – nông dân",
      C: "Nông dân – trí thức",
      D: "Công nhân – thương nhân",
    },
    correct: "B",
  },
  {
    id: 18,
    question: "Theo lý luận Mác – Lênin, cách mạng xã hội chủ nghĩa do giai cấp nào lãnh đạo?",
    options: {
      A: "Giai cấp nông dân",
      B: "Giai cấp công nhân",
      C: "Giai cấp tư sản",
      D: "Giai cấp tiểu tư sản",
    },
    correct: "B",
  },
  {
    id: 19,
    question: "Trong thời đại ngày nay, giai cấp công nhân cần:",
    options: {
      A: "Nâng cao trình độ khoa học – kỹ thuật",
      B: "Giảm sản xuất",
      C: "Chỉ làm việc thủ công",
      D: "Không cần học tập",
    },
    correct: "A",
  },
  {
    id: 20,
    question: "Vai trò lịch sử của giai cấp công nhân gắn liền với:",
    options: {
      A: "Sự phát triển của nền đại công nghiệp",
      B: "Sự phát triển của nông nghiệp",
      C: "Sự phát triển của thương mại",
      D: "Sự phát triển của du lịch",
    },
    correct: "A",
  },
];

export default function Quiz() {
  const [answers, setAnswers] = useState<Record<number, Option | undefined>>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeQuestionId, setActiveQuestionId] = useState(1);

  const answeredCount = useMemo(
    () => Object.values(answers).filter((value) => value !== undefined).length,
    [answers]
  );

  const score = useMemo(
    () =>
      quizQuestions.reduce((total, question) => {
        if (answers[question.id] === question.correct) {
          return total + 1;
        }
        return total;
      }, 0),
    [answers]
  );

  const activeQuestion = useMemo(
    () => quizQuestions.find((question) => question.id === activeQuestionId) ?? quizQuestions[0],
    [activeQuestionId]
  );

  const activeQuestionIndex = useMemo(
    () => quizQuestions.findIndex((question) => question.id === activeQuestion.id),
    [activeQuestion.id]
  );

  function handleSelect(questionId: number, option: Option) {
    if (submitted) {
      return;
    }

    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  }

  function handleSubmit() {
    setSubmitted(true);
  }

  function handleRetry() {
    setAnswers({});
    setSubmitted(false);
    setActiveQuestionId(1);
  }

  function goToPreviousQuestion() {
    if (activeQuestionIndex <= 0) {
      return;
    }

    setActiveQuestionId(quizQuestions[activeQuestionIndex - 1].id);
  }

  function goToNextQuestion() {
    if (activeQuestionIndex >= quizQuestions.length - 1) {
      return;
    }

    setActiveQuestionId(quizQuestions[activeQuestionIndex + 1].id);
  }

  return (
    <div className="bg-white">
      <div className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-widest text-red-400 uppercase mb-3">TRẮC NGHIỆM</p>
          <h1 className="font-serif text-4xl md:text-5xl font-black mb-4">
            Quiz <span className="italic text-red-400">20 Câu Hỏi</span>
          </h1>
          <p className="text-gray-400 text-base max-w-2xl leading-relaxed">
            Củng cố kiến thức về giai cấp công nhân và sứ mệnh lịch sử theo quan điểm của chủ nghĩa
            Mác – Lênin.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
          <section className="space-y-6 order-2 lg:order-1">
            <div className="border border-gray-200 bg-gray-50 p-5">
              <p className="text-xs font-black uppercase tracking-widest text-red-700 mb-2">Hướng dẫn nhanh</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                Chọn số câu ở khung bên phải để chuyển nhanh. Mỗi lần chỉ cần tập trung 1 câu, không
                phải kéo dài toàn bộ trang.
              </p>
            </div>

            {submitted && (
              <div className="border border-green-200 bg-green-50 p-5">
                <p className="text-sm text-green-800 leading-relaxed">
                  Bạn làm đúng <strong>{score}/20</strong> câu. {score === 20
                    ? "Xuất sắc! Bạn đã trả lời đúng toàn bộ câu hỏi."
                    : "Nhấn vào từng số câu bên phải để xem lại đáp án đúng/sai."}
                </p>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="mt-4 border border-green-700 text-green-700 hover:bg-green-700 hover:text-white text-xs font-bold tracking-wider uppercase px-4 py-2 transition-colors"
                >
                  Làm lại
                </button>
              </div>
            )}

            <section className="border border-gray-200 p-6 bg-white">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-sm font-black text-gray-900 leading-relaxed">
                  Câu {activeQuestion.id}. {activeQuestion.question}
                </h2>
                <span className="shrink-0 text-xs font-bold text-gray-500">
                  {activeQuestionIndex + 1}/20
                </span>
              </div>

              <div className="space-y-2">
                {(Object.entries(activeQuestion.options) as [Option, string][]).map(
                  ([optionKey, optionText]) => {
                    const checked = answers[activeQuestion.id] === optionKey;
                    const showCorrect = submitted && optionKey === activeQuestion.correct;
                    const showWrong =
                      submitted && checked && optionKey !== activeQuestion.correct;

                    return (
                      <label
                        key={optionKey}
                        className={`flex gap-3 items-start border p-3 transition-colors ${
                          showCorrect
                            ? "border-green-500 bg-green-50"
                            : showWrong
                            ? "border-red-500 bg-red-50"
                            : checked
                            ? "border-red-300 bg-red-50"
                            : "border-gray-200 hover:border-gray-300"
                        } ${submitted ? "cursor-default" : "cursor-pointer"}`}
                      >
                        <input
                          type="radio"
                          name={`question-${activeQuestion.id}`}
                          checked={checked}
                          onChange={() => handleSelect(activeQuestion.id, optionKey)}
                          disabled={submitted}
                          className="mt-1"
                        />
                        <span className="text-sm text-gray-700 leading-relaxed">
                          <strong>{optionKey}.</strong> {optionText}
                        </span>
                      </label>
                    );
                  }
                )}
              </div>

              {submitted && (
                <p
                  className={`mt-4 text-sm font-bold ${
                    answers[activeQuestion.id] === activeQuestion.correct
                      ? "text-green-700"
                      : "text-red-700"
                  }`}
                >
                  {answers[activeQuestion.id] === activeQuestion.correct
                    ? "Đúng"
                    : `Sai. Đáp án đúng là ${activeQuestion.correct}. ${activeQuestion.options[activeQuestion.correct]}`}
                </p>
              )}

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={goToPreviousQuestion}
                  disabled={activeQuestionIndex === 0}
                  className="border border-gray-300 text-gray-700 hover:border-red-700 hover:text-red-700 text-xs font-bold tracking-wider uppercase px-4 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ← Câu trước
                </button>
                <button
                  type="button"
                  onClick={goToNextQuestion}
                  disabled={activeQuestionIndex === quizQuestions.length - 1}
                  className="bg-red-700 text-white hover:bg-red-800 text-xs font-bold tracking-wider uppercase px-4 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Câu tiếp →
                </button>
              </div>
            </section>
          </section>

          <aside className="order-1 lg:order-2 lg:sticky lg:top-20 space-y-4">
            <div className="border border-gray-200 bg-white p-4">
              <p className="text-xs font-black uppercase tracking-widest text-red-700 mb-3">
                Điều hướng câu hỏi
              </p>
              <div className="grid grid-cols-5 gap-2">
                {quizQuestions.map((question) => {
                  const selected = answers[question.id];
                  const isActive = question.id === activeQuestion.id;
                  const isCorrect = selected === question.correct;

                  return (
                    <button
                      key={question.id}
                      type="button"
                      onClick={() => setActiveQuestionId(question.id)}
                      className={`h-9 text-xs font-bold border transition-colors ${
                        submitted
                          ? isCorrect
                            ? "border-green-500 bg-green-100 text-green-800"
                            : selected
                            ? "border-red-500 bg-red-100 text-red-800"
                            : "border-gray-300 bg-white text-gray-500"
                          : isActive
                          ? "border-red-700 bg-red-700 text-white"
                          : selected
                          ? "border-red-300 bg-red-50 text-red-700"
                          : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      {question.id}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-gray-100 pt-4 space-y-3">
                <div className="text-sm text-gray-700">
                  Đã trả lời: <strong>{answeredCount}/20</strong>
                </div>

                {submitted ? (
                  <div className="text-sm font-bold text-green-700">Điểm: {score}/20</div>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="w-full bg-red-700 hover:bg-red-800 text-white text-xs font-bold tracking-wider uppercase px-4 py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={answeredCount < quizQuestions.length}
                  >
                    Nộp bài
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>

        <div className="flex gap-4 mt-8">
          <Link
            to="/historical-mission"
            className="flex-1 border-2 border-gray-200 text-gray-700 hover:border-red-700 hover:text-red-700 text-xs font-bold tracking-wider uppercase px-6 py-4 text-center transition-colors"
          >
            ← Sứ mệnh lịch sử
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