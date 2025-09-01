import React, {useState} from 'react'

export default function TodoList() {
    const [input, setInput] = useState();
    const [submit, setSubmit] = useState();
    const [output, setOutput] = useState();

    const formInput = (e) => {
        e.preventValue();
        setSubmit(submit);
        setOutput(true);
        setInput("");
        if(input.trim() === ""){
            return;
        }
    }
  return (
    <>
      <div style={{}}>
        <h2>Enter Something</h2>

        <form onSubmit={formInput}>
            <input type="text"
                value={input}
                onchange = {(e) => setInput(e.target.value)}
                placeholder='Type here' 
            />
            <button type='submit'>Submit</button>
        </form>
        {output && (
            <div>
                <h3>List</h3>
                <p>{submit}</p>
            </div>
        )}
      </div>
    </>
  )
}
