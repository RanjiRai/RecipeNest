import { UploadCloud } from 'lucide-react';

const UploadBox = ({ label, onUpload }) => {
  return (
    <div className="mb-[1.125rem]">
      {label && <label className="block text-[0.875rem] font-medium text-[#374151] mb-[0.4rem]">{label}</label>}
      <div className="border-[1.5px] border-dashed border-[#d1d5db] rounded-lg py-8 px-6 flex flex-col items-center justify-center text-center bg-[#f9fafb] cursor-pointer relative transition-colors duration-150 hover:border-[#f97316]">
        <UploadCloud size={32} className="text-[#f97316] mb-2" />
        <p className="text-[0.8125rem] font-medium text-[#374151] m-0 mb-[0.2rem]">Click to upload or drag and drop</p>
        <span className="text-[0.75rem] text-[#9ca3af]">SVG, PNG, JPG or GIF (max. 800x400px)</span>
        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={onUpload} accept="image/*" />
      </div>
    </div>
  );
};

export default UploadBox;
