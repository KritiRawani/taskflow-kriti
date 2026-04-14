import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

// ✅ Add type for project
type Project = {
    id: number;
    name: string;
    description?: string;
};

const Projects = () => {
    // ✅ add types
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    // ✅ STEP 22 (state for new project)
    const [newProject, setNewProject] = useState<string>("");

    // 📡 Fetch projects
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const res = await API.get("/projects");
                setProjects(res.data);
            } catch (err) {
                console.log("Error fetching projects");
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);

    // ✅ STEP 22 (create project function)
    const createProject = async () => {
        if (!newProject) return;

        try {
            const res = await API.post("/projects", {
                name: newProject,
                description: "",
            });

            setProjects([...projects, res.data]);
            setNewProject("");
        } catch (err) {
            alert("Failed to create project");
        }
    };

    const navigate = useNavigate();

    return (
        <div className="p-6">
            {/* ✅ Title */}
            <h1 className="text-2xl font-bold mb-4">Projects</h1>

            {/* ✅ STEP 22 (Input + Add Button) */}
            <div className="mb-4 flex gap-2">
                <input
                    type="text"
                    placeholder="Project name"
                    className="border p-2 rounded w-full"
                    value={newProject}
                    // ✅ typed event
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setNewProject(e.target.value)
                    }
                />
                <button
                    onClick={createProject}
                    className="bg-green-500 text-white px-4 rounded"
                >
                    Add
                </button>
            </div>

            {/* ✅ Loading State */}
            {loading ? (
                <p>Loading...</p>
            ) : (
                <>
                    {/* ✅ STEP 20 (Empty State) */}
                    {projects.length === 0 && (
                        <p className="text-gray-500">No projects found</p>
                    )}

                    {/* ✅ STEP 19 (Project Cards UI) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                onClick={() => navigate(`/projects/${project.id}`)}
                                className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
                            >
                                <h2 className="text-lg font-semibold">{project.name}</h2>
                                <p className="text-gray-500 text-sm">
                                    {project.description || "No description"}
                                </p>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Projects;