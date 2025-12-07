import {useState} from "react";

export default AddItemList;
function AddItemList(){
    const [item, setItem] = useState("");
    const [items, setItems] = useState([]);

    const handleAdd = () =>{
        if(item.trim() === "") return;
        setItems([...items, item]);
        setItem("");
    };
    return(
        <div className="add-item">
            <h2>Add Item to List</h2>
            <input type="text" placeholder="Enter item" value={item} onChange={(e) => setItem(e.target.value)} />

            <button onClick={handleAdd}>Add</button>

             <ul>
        {items.map((val, index) => (
          <li key={index}>{val}</li>
        ))}
      </ul>
        </div>
    );
}