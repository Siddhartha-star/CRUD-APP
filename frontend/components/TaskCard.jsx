export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="task-card">
      <h3 className="text-xl font-semibold text-[#00eaff] mb-2">{task.title}</h3>
      <p className="text-gray-200 mb-3">{task.description}</p>
      <p className="text-sm text-gray-400 mb-4">
        Created: {new Date(task.createdAt).toLocaleString()}
      </p>
      <div className="flex justify-end">
        <button onClick={() => onEdit(task)} className="task-btn">
          Edit
        </button>
        <button onClick={() => onDelete(task._id)} className="task-btn bg-red-500 hover:bg-red-600">
          Delete
        </button>
      </div>
    </div>
  );
}
