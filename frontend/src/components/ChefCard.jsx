import { Link } from 'react-router-dom';

const ChefCard = ({ id, name, bio, avatar }) => {
  return (
    <div className="bg-white rounded-xl py-10 px-8 text-center shadow-[0_4px_15px_rgba(0,0,0,0.05)] border border-[#e5e7eb] transition-all duration-300 hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:-translate-y-2 flex flex-col items-center h-full">
      <div className="w-[100px] h-[100px] rounded-full mx-auto mb-6 overflow-hidden border-4 border-[#f3f4f6]">
        <img src={avatar} alt={name} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-[#111827]">{name}</h3>
      <p className="text-[0.9rem] text-[#6b7280] mb-6 flex-1">{bio}</p>
      <div className="w-full mt-auto">
        <Link to={`/chefs/${id}`} className="bg-white text-[#ea580c] p-3 border border-[#ea580c] rounded-xl font-bold text-[0.9rem] transition-all hover:bg-[#ea580c] hover:text-white cursor-pointer no-underline w-full text-center block">
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default ChefCard;
