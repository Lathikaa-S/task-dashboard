import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function TaskDetail() {
  const { id } = useParams();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then(res => res.json())
      .then(data => {
        setTask(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!task) return <p className="p-6">Task not found</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-2">Task Detail</h1>
      <p><strong>ID:</strong> {task.id}</p>
      <p><strong>User ID:</strong> {task.userId}</p>
      <p><strong>Title:</strong> {task.title}</p>
      <p>
        <strong>Status:</strong>{" "}
        {task.completed ? "Completed" : "Pending"}
      </p>

      <Link to="/tasks" className="text-blue-600 underline mt-4 inline-block">
        ← Back to Tasks
      </Link>
    </div>
  );
}

export default TaskDetail;