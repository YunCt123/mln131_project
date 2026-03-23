import { motion } from "framer-motion";

type GroupMember = {
  name: string;
  role: string;
  contribution: string;
  avatarSeed: string;
};

const members: GroupMember[] = [
  {
    name: "Trịnh Đức Anh",
    role: "Trưởng nhóm",
    contribution: "Điều phối nội dung và định hướng thiết kế tổng thể.",
    avatarSeed: "anh"
  },
  {
    name: "Nguyễn Thanh Mai",
    role: "Thành viên",
    contribution: "Nghiên cứu tài liệu triết học và tổng hợp nội dung.",
    avatarSeed: "mai"
  },
  {
    name: "Trần Công Tường",
    role: "Thành viên",
    contribution: "Triển khai giao diện và hoàn thiện trải nghiệm người dùng.",
    avatarSeed: "tường"
  },
  {
    name: "Hoàng Minh Đạt",
    role: "Thành viên",
    contribution: "Kiểm thử, rà soát chất lượng và tối ưu luồng học tập.",
    avatarSeed: "đạt"
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 }
  }
};

function avatarUrl(seed: string) {
  return `https://api.dicebear.com/9.x/shapes/svg?seed=${encodeURIComponent(seed)}&backgroundType=solid&backgroundColor=fef2f2,e5e7eb,fee2e2`;
}

export default function GroupMembersSection() {
  return (
    <section>
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-sm font-black text-red-700 uppercase tracking-widest whitespace-nowrap">
          THÀNH VIÊN NHÓM
        </h2>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.article
          className="md:col-span-2 border border-red-200 bg-red-50 p-6"
          variants={itemVariants}
          whileHover={{ y: -4 }}
        >
          <p className="text-xs font-black uppercase tracking-wider text-red-700 mb-2">MLN131 Project Team</p>
          <h3 className="text-xl font-serif font-black text-gray-900 mb-2">Kho Lưu Trữ Triết Học Mác - Lênin</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            Nhóm thực hiện tập trung xây dựng trải nghiệm học tập trực quan, dễ tiếp cận, giúp sinh viên nắm chắc
            nội dung về giai cấp công nhân và sứ mệnh lịch sử theo tinh thần chủ nghĩa Mác - Lênin.
          </p>
        </motion.article>

        {members.map((member) => (
          <motion.article
            key={member.name}
            className="border border-gray-200 bg-white p-5 hover:bg-gray-50 transition-colors"
            variants={itemVariants}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-start gap-4">
              <img
                src={avatarUrl(member.avatarSeed)}
                alt={member.name}
                loading="lazy"
                className="w-16 h-16 rounded-full border border-gray-200 bg-gray-100 shrink-0"
              />
              <div>
                <h4 className="text-sm font-black text-gray-900 uppercase tracking-wide">{member.name}</h4>
                <p className="text-xs font-bold text-red-700 uppercase tracking-wider mt-1">{member.role}</p>
                <p className="text-sm text-gray-600 leading-relaxed mt-3">{member.contribution}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
