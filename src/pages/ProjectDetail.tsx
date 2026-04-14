import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

type Task = {
    id: number;
    title: string;
    status: string;
    priority: string;
    projectId: string | undefined;
};

const priorityColors: Record<string, string> = {
    high: 'bg-red-100 text-red-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low: 'bg-green-100 text-green-700',
};

const ProjectDetail = () => {
    const { id } = useParams<{ id: string }>();

    const [project, setProject] = useState<any>(null);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [newTask, setNewTask] = useState<string>("");
    const [filter, setFilter] = useState<string>("all");
    const [error, setError] = useState<string | null>(null);

    //  Fetch project + tasks
    useEffect(() => {
        const fetchData = async () => {
            try {
                const projectRes = await API.get(`/projects/${id}`);
                setProject(projectRes.data);

                const taskRes = await API.get(`/tasks?projectId=${id}`);
                setTasks(taskRes.data);
            } catch (err) {
                console.log("Error fetching data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    if (loading) return <p className="p-6">Loading...</p>;

    const createTask = async () => {
        if (!newTask) return;

        try {
            const res = await API.post("/tasks", {
                title: newTask,
                status: "todo",
                priority: "medium",
                projectId: id,
            });
            setTasks([...tasks, res.data]);
            setNewTask("");
            setError(null);
        } catch (err) {
            setError("Failed to create task");
        }
    };

    const toggleStatus = async (task: Task) => {
        const newStatus = task.status === 'todo' ? 'in_progress'
            : task.status === 'in_progress' ? 'done' : 'todo'

        setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: newStatus } : t))

        try {
            await API.patch(`/tasks/${task.id}`, { status: newStatus })
        } catch {
            setTasks(prev => prev.map(t => t.id === task.id ? task : t))
            setError("Failed to update status");
        }
    };

    const deleteTask = async (taskId: number) => {
        try {
            await API.delete(`/tasks/${taskId}`);
            setTasks(tasks.filter((t) => t.id !== taskId));
        } catch (err) {
            setError("Failed to delete task");
        }
    };

    const filteredTasks = tasks.filter((task) =>
        filter === "all" ? true : task.status === filter
    );

    return (
        <div className="p-6">
            {error && (
                <div className="bg-red-50 text-red-700 p-3 rounded mb-4">
                    {error}
                </div>
            )}
            <h1 className="text-2xl font-bold">{project?.name}</h1>
            <p className="text-gray-500 mb-4">{project?.description}</p>

            <h2 className="text-xl font-semibold mb-2">Tasks</h2>

            <div className="mb-4 flex gap-2">
                <button onClick={() => setFilter("all")} className="px-3 py-1 border rounded">
                    All
                </button>
                <button onClick={() => setFilter("todo")} className="px-3 py-1 border rounded">
                    Todo
                </button>
                <button onClick={() => setFilter("in_progress")} className="px-3 py-1 border rounded">
                    In Progress
                </button>
                <button onClick={() => setFilter("done")} className="px-3 py-1 border rounded">
                    Done
                </button>
            </div>

            {filteredTasks.length === 0 && (
                <p className="text-gray-400 text-center py-8">
                    No tasks yet. Add one below.
                </p>
            )}

            {/* ✅ TASK LIST */}
            {filteredTasks.map((task) => (
                <div
                    key={task.id}
                    className="bg-white p-4 rounded shadow mb-2 flex justify-between items-center"
                >
                    <div>
                        <h3 className="font-semibold">{task.title}</h3>

                        <span
                            className={`text-xs px-2 py-1 rounded ${task.status === "done"
                                ? "bg-green-200 text-green-700"
                                : task.status === "in_progress"
                                    ? "bg-yellow-200 text-yellow-700"
                                    : "bg-gray-200 text-gray-700"
                                }`}
                        >
                            {task.status}
                        </span>

                        <span
                            className={`ml-2 text-xs px-2 py-1 rounded ${priorityColors[task.priority] || ""
                                }`}
                        >
                            {task.priority}
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => toggleStatus(task)}
                            className="bg-blue-500 text-white px-2 py-1 rounded text-sm"
                        >
                            Toggle
                        </button>

                        <button
                            onClick={() => deleteTask(task.id)}
                            className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}

            <div className="mb-4 flex gap-2">
                <input
                    type="text"
                    placeholder="Task title"
                    className="border p-2 rounded w-full"
                    value={newTask}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNewTask(e.target.value)
                    }
                />
                <button
                    onClick={createTask}
                    className="bg-blue-500 text-white px-4 rounded"
                >
                    Add Task
                </button>
            </div>
        </div>
    );
};

export default ProjectDetail;