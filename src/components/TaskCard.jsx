function TaskCard({ task }) {
  return (
    <div className="border rounded p-4 shadow hover:shadow-lg transition">
      <h2 className="font-semibold">{task.title}</h2>

      <p
        className={`text-sm mt-1 ${
          task.completed ? "text-green-600" : "text-orange-600"
        }`}
      >
        {task.completed ? "Completed" : "Pending"}
      </p>

      <input
        type="checkbox"
        checked={task.completed}
        readOnly
        className="mt-2"
      />
    </div>
  );
}

export default TaskCard;