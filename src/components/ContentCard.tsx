import { Link } from "react-router-dom";

interface ContentCardProps {
  title: string;
  description: string;
  icon?: string;
  link?: string;
  linkText?: string;
}

export default function ContentCard({ title, description, icon, link, linkText = "XEM CHI TIẾT →" }: ContentCardProps) {
  return (
    <div className="relative overflow-hidden bg-white border border-gray-200 p-6 hover:bg-gray-50 transition-colors">
      {icon && <span className="text-3xl mb-4 block text-red-700">{icon}</span>}
      <h3 className="text-xs font-black text-gray-900 mb-3 uppercase tracking-wide leading-tight">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-6">{description}</p>
      {link && (
        <Link to={link} className="text-xs font-bold text-red-700 hover:text-red-900 tracking-wider">
          {linkText}
        </Link>
      )}
      {icon && (
        <span className="absolute -bottom-4 -right-4 text-9xl opacity-[0.04] select-none pointer-events-none">
          {icon}
        </span>
      )}
    </div>
  );
}
