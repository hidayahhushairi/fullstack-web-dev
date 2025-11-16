//  Create a TaskList component:
// Use useState to store an array of tasks (e.g. "Buy milk", "Walk dog")
// Use .map() to render them as list items
// If empty, show "You have no tasks"

// Bonus: Add a checkbox next to each task

import { useState } from "react";

function TaskList() {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Buy milk", done: false },
        { id: 2, text: "Walk dog", done: false }
    ]);

    const toggleDone = (taskId) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, done: !t.done } : t));
    };

    if (tasks.length === 0) {
        return <p>You have no tasks</p>;
    }

    const anyChecked = tasks.some(t => t.done);
    const allChecked = tasks.every(t => t.done);

    return (
        <>
            {allChecked ? (<h2>All tasks checked</h2>) : anyChecked ? (<h2>Some tasks checked</h2>) 
            : (<h2>You have no task checked</h2>)}

            <div>
                <ul>
                    {tasks.map(task => (
                        <li key={task.id}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={task.done}
                                    onChange={() => toggleDone(task.id)}
                                />
                                {" "}{task.text}
                            </label>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}

export default TaskList;