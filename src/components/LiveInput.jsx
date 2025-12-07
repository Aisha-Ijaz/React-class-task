import {useState} from 'react';

export default LiveInput;
function LiveInput(){
    const [text, setText] = useState("");
    return(
        <div className='live-input'>
            <h2>Live Input Text</h2>
            <input type="text" placeholder='Type text' value={text} onChange={(e)=> setText(e.target.value)} />

            <p>You Typed: {text}</p>
        </div> 
    );
}