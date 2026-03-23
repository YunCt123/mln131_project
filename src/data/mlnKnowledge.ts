export const MLN_KNOWLEDGE_TEXT = `
Môn MLN131 tập trung vào Triết học Mác - Lênin, trong đó nhấn mạnh vai trò của giai cấp công nhân và sứ mệnh lịch sử của giai cấp này.

Giai cấp công nhân là tập đoàn xã hội ổn định, hình thành và phát triển cùng nền đại công nghiệp hiện đại.
Trong xã hội tư bản, công nhân không sở hữu tư liệu sản xuất, phải bán sức lao động và bị bóc lột giá trị thặng dư.

Sứ mệnh lịch sử của giai cấp công nhân bao gồm:
1) Kinh tế: giải phóng lực lượng sản xuất và xây dựng quan hệ sản xuất mới.
2) Chính trị - xã hội: lật đổ ách thống trị tư sản và xây dựng nhà nước của nhân dân lao động.
3) Văn hóa - tư tưởng: xây dựng nền tảng tư tưởng Mác - Lênin và phát triển văn hóa tiến bộ.

Điều kiện khách quan:
- Địa vị kinh tế - xã hội của công nhân trong nền sản xuất hiện đại.
- Tính tổ chức, kỷ luật và tinh thần cách mạng.

Điều kiện chủ quan:
- Nâng cao trình độ học vấn, kỹ năng, năng lực khoa học công nghệ của công nhân.
- Vai trò lãnh đạo của Đảng Cộng sản.
- Liên minh công nhân - nông dân và đoàn kết các lực lượng lao động.
`;

export const MLN_FAQ: Array<{ keywords: string[]; answer: string }> = [
  {
    keywords: ["giai cấp công nhân", "khái niệm", "đặc điểm"],
    answer:
      "Theo chủ nghĩa Mác - Lênin, giai cấp công nhân là lực lượng lao động gắn với nền đại công nghiệp, không sở hữu tư liệu sản xuất trong xã hội tư bản và phải bán sức lao động."
  },
  {
    keywords: ["sứ mệnh", "sứ mệnh lịch sử", "nhiệm vụ"],
    answer:
      "Sứ mệnh lịch sử của giai cấp công nhân thể hiện trên 3 phương diện: kinh tế, chính trị - xã hội và văn hóa - tư tưởng để xây dựng xã hội mới."
  },
  {
    keywords: ["điều kiện khách quan", "khách quan"],
    answer:
      "Điều kiện khách quan gồm địa vị kinh tế - xã hội của công nhân và những phẩm chất chính trị - xã hội được hình thành trong sản xuất công nghiệp hiện đại."
  },
  {
    keywords: ["điều kiện chủ quan", "chủ quan"],
    answer:
      "Điều kiện chủ quan gồm sự phát triển của chính giai cấp công nhân, vai trò lãnh đạo của Đảng Cộng sản, và liên minh với các lực lượng lao động khác."
  }
];

export function answerFromLocalKnowledge(question: string): string | null {
  const normalized = question.toLowerCase();

  const match = MLN_FAQ.find((item) => item.keywords.some((k) => normalized.includes(k)));
  return match?.answer ?? null;
}
