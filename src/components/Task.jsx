import { useDispatch } from "react-redux"
import { deleteTask, toggleTask} from "../redux/taskSlice"
import { useState } from "react"

function Task({task}){
    const [isEditing, setIsEditing] = useState(false)
    const [editInput, setEditInput] = useState(task.description)
    const dispatch = useDispatch()

    function deleteTaskHandler(){
        dispatch(deleteTask(task.id))
    }

    function toggleHandler(){
        dispatch(toggleTask(task.id))
    }

    function editHandler(){
        setIsEditing(true)
    }
    return(
        <div>
            {isEditing ? <input type="text" value={editInput} onChange={(e) => setEditInput(e.target.value)}/> :
            <div>
            <p>{task.description}</p>
            <button onClick={editHandler}>Edit</button>
            </div>}
            <input type="checkbox" id="complete" onChange={toggleHandler} checked={task.isDone} />
            <button onClick={deleteTaskHandler}>Delete Task</button>
            


        </div>
    )
}
export default Task