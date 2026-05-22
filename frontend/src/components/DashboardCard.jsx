const DashboardCard = ({ title, value, icon: Icon, trend, trendLabel }) => {
  return (
    <div className="bg-white rounded-xl p-8 shadow-[0_4px_15px_rgba(0,0,0,0.05)] border border-[#e5e7eb] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-all duration-300">
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-[0.95rem] text-[#6b7280] font-medium">{title}</h4>
        {Icon && <Icon size={20} className="text-[#6b7280] opacity-70" />}
      </div>
      <div>
        <div className="text-[2rem] font-bold text-[#111827] mb-2">{value}</div>
        {trend && (
          <div className={`text-[0.85rem] flex gap-2 ${trend.startsWith('+') ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
            <span className="font-semibold">{trend}</span>
            <span className="text-[#6b7280]">{trendLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardCard;
