// You are required to build a React component that displays a list of items with checkboxes and a “Select All” checkbox at the top.

// Requirements
// Display a list of items (e.g., fruits, users, tasks, etc.), each with an individual checkbox.

// Display a “Select All” checkbox above the list.

// When the “Select All” checkbox is checked:

// 	All individual checkboxes should become checked.

// When the “Select All” checkbox is unchecked:

// 	All individual checkboxes should become unchecked.

// When an individual checkbox is toggled:

// 	The “Select All” checkbox should automatically reflect the correct state:

// 		Checked if all individual checkboxes are selected.

// 		Unchecked if any checkbox is unselected.

// The component should update the UI in real time based on user interaction.


import React, { useState } from 'react'
let arr = ["Apple", "Banana", "Mongo","kk"]
const Mock = () => {
let n=arr.length
    const [tick, setTick] = useState(new Array(n).fill(false));

    const handlAll = (e) => {
        setTick(new Array(n).fill(e.target.checked));
    }

    const handleOne = (idx) => {
        // tick[idx]=!tick[idx] 
        let newTick = tick.map((el, id) => idx == id ? !el : el);
        setTick(newTick);

    }
    return (
        <div>
            <label>
                <input type='checkbox' checked={tick.every(Boolean)} onChange={handlAll} /> Select All
            </label>
            <br />
            {arr.map((item, idx) => {
                return (
                    <label key={idx}>
                        <br />
                        <input type='checkbox' checked={tick[idx]} onChange={() => handleOne(idx)} /> {item}
                    </label>

                )
            })}

        </div>
    )
}

export default Mock