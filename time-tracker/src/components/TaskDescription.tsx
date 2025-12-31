interface TaskDescriptionProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
  }
  
  export const TaskDescription = ({
    value,
    onChange,
    disabled = false,
  }: TaskDescriptionProps) => {
    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Описание задачи
        </label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="Над чем вы работаете?"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
        />
      </div>
    );
  };