import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  desc: string;
}

export default function FeatureCard({ icon, title, desc }: FeatureCardProps) {
  return (
    <div className="group p-6 rounded-2xl border-2 border-black bg-white transition-all duration-200 shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
      
      {/* Icon */}
      <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl border-2 border-black bg-yellow-200">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold mb-2 text-black">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-700 text-sm leading-relaxed font-medium">
        {desc}
      </p>
    </div>
  );
}