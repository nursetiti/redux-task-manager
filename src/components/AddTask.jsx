import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";

function AddTask() {
    const dispatch = useDispatch();
    const [inputText, setInputText] = useState("");

    function handleAddTask() {
        if (!inputText.trim()) return;

        dispatch(addTask(inputText));

        setInputText("");
    }

    return (
        <div>
            <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Write a task"/>

            <button onClick={handleAddTask}>Add</button>
        </div>


    );
}

export default AddTask;