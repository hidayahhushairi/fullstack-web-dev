import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
 
function TaskManager() {
   const [tasks, setTasks] = useState(["Eat breakfast", "Take a shower", "Walk a dog"]);
   const [newTask, setNewTask] = useState(""); //initial value set to empty string

   const [category, setCategory] = useState(["Completed", "Completed", "Active"]);
   const [newCategory, setNewCategory] = useState("");
  
   const [filter, setFilter] = useState("All");

   // initial value confirm alert to false
   const [alert, setAlert] = useState({ show: false, index: null, task: "" });

 const filteredTasks = tasks
    .map((task, index) => ({ task, category: category[index], index }))
    .filter(item => (filter === "All" ? true : item.category === filter));

function handleTaskChange(event){
  setNewTask(event.target.value);
}

function handleCategoryChange(event){
  setNewCategory(event.target.value);  
}
 
function handleFilterChange(event){
  setFilter(event.target.value);
}

function addTask(event){
  event.preventDefault(); //prevent form default submit(page reload and state resets to initial value/ value appear and gone, tak masuk into list)
    if(newTask.trim() !== "" && newCategory !==""){
      setTasks(t => [...t, newTask]);
      setCategory(c =>[...c, newCategory]);
      setNewTask("");
      setNewCategory("");
    }
}

// confirm alert delete
  function confirmAlert(index, taskName) {
    setAlert({ show: true, index, task: taskName });
  }

  // cancel alert delete
  function cancelAlert() {
    setAlert({ show: false, index: null, task: "" });
  }

  // delete task after confirm alert
  function removeTaskConfirmed() {
    if (alert.index === null) return;
    const updatedTasks = tasks.filter((_, i) => i !== alert.index);
    const updatedCategories = category.filter((_, i) => i !== alert.index);
    setTasks(updatedTasks);
    setCategory(updatedCategories);
    cancelAlert();
  }
 
   return (
     <div className="task-manager">
      <Navbar/>
       <h2>Task Manager App</h2>
       <form onSubmit={addTask}>
        
        <div>
          <input
              type="text"
              placeholder="Add new task"
              value={newTask}
              onChange={handleTaskChange}
          />
              
          <label>
              <select
                id="dropdown"
                value={newCategory}
                onChange={handleCategoryChange}
                required
              >
                <option value="" disabled>-- Category --</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </select>
          </label>

          <button 
              className="add-button"
              type="submit">
              Add
          </button>
        </div>
          <div className="filter-section">
              <label>Filter By:
               <select
                 id="filter-dropdown"
                 value={filter}
                 onChange={handleFilterChange}
               >
            
                  
                 <option value="All">All</option>
                 <option value="Active">Active</option>
                 <option value="Completed">Completed</option>
               </select>
           </label>
        </div>

      <div>
        <ul>
          {filteredTasks.map(({task, index, category:cgy}) => 
            <li key = {index }>

              <span className="text" 
                style={cgy === "Completed" ? {textDecoration: 'line-through'} : {}}>{task}</span>
              <span className={`ctg ctg-${category[index]?.toLowerCase()}`}>{category[index] ?? "-"} </span>
                
              <button
                className = "delete-button"
                type="button"
                onClick = {() => confirmAlert(index, task)}
              >Delete
              </button> 
            </li>
          )} 
      </ul>
    </div>
  </form>  
        {alert.show && (
        <div className="confirm-overlay">
          <div className="confirm-box">
            <p className="confirm-title">Delete task:</p>
            <p className="confirm-task">{alert.task}</p>
            <div className="confirm-actions">
              <button
                className="confirm-btn confirm-yes"
                onClick={removeTaskConfirmed}
              >
                Yes, delete
              </button>
               <button
                className="confirm-btn confirm-cancel"
                onClick={cancelAlert}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
)
}
 export default TaskManager;