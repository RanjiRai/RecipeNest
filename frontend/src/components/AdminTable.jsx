import { Edit, Trash2 } from 'lucide-react';

const AdminTable = ({ columns, data, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead className="bg-[#f9fafb]">
          <tr>
            {columns.map((col, index) => (
              <th key={index} className="px-6 py-4 text-xs font-bold text-[#6b7280] uppercase tracking-wider">{col.header}</th>
            ))}
            {(onEdit || onDelete) && <th className="px-6 py-4 text-right text-xs font-bold text-[#6b7280] uppercase tracking-wider">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#f3f4f6]">
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-[#fafafa] [&:last-child_td]:border-b-0">
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-[#374151]">
                    {col.render ? col.render(row) : row[col.accessor]}
                  </td>
                ))}
                {(onEdit || onDelete) && (
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                    <div className="flex items-center gap-2 justify-end">
                      {onEdit && (
                        <button className="p-2 text-[#6b7280] hover:text-[#ea580c] hover:bg-[#fff7ed] rounded-lg transition-all" onClick={() => onEdit(row)}>
                          <Edit size={18} />
                        </button>
                      )}
                      {onDelete && (
                        <button className="p-2 text-[#6b7280] hover:text-[#ef4444] hover:bg-[#fef2f2] rounded-lg transition-all" onClick={() => onDelete(row)}>
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr className="group hover:bg-[#fafafa] transition-colors">
              <td colSpan={columns.length + (onEdit || onDelete ? 1 : 0)} className="text-center py-4 border-b border-[#f3f4f6] text-[#374151] text-[0.875rem] align-middle">
                No records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTable;
