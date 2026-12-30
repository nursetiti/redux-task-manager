
import { useSelector } from "react-redux"
import { useState } from "react"
import Task from "./Task"

function ListTask(){
    const lists = useSelector((state) => state.tasks.tasks)
    const [filter, setFilter] = useState("all")

    const filteredTasks = lists.filter((task) => {
        if (filter === "completed") {
            return task.isDone === true
        }

        if (filter === "incomplete") {
            return task.isDone === false
        }

        return true
    })

    return(
        <div>
            <div>
                <button onClick={() => setFilter("all")}>
                    All
                </button>

                <button onClick={() => setFilter("completed")}>
                    Completed
                </button>

                <button onClick={() => setFilter("incomplete")}>
                    Incomplete
                </button>
            </div>

            <ul>
                {filteredTasks.map((list) => (
                    <Task key={list.id} task={list} />
                ))}
            </ul>
        </div>
    )
}

export default ListTask
