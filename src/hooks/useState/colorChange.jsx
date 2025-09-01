// Create a button that displays seven different colors when clicked one by one


import React, {useState} from 'react'

export default function ColorChange() {
    const [color, setColor] = useState("Red");
    const colors = [
        {label: "Red", value: "#c71313ff"},
        {label: "Blue", value: "#1325c7ff"},
        {label: "Yellow", value: "#d7ee0dff"},
        {label: "Green", value: " #37c713ff"},
        {label: "Grey", value: "#a8a6a6ff"},
        {label: "Sky", value: "#066964ff"},
        {label: "Beige", value: "#e41db9ff"},

    ]
    const onChnageColor = (e) => {
        setColor(e.target.value);
    }
    console.log(color, "color");
    
  return (
    <>
      <select value={color} onChange={onChnageColor}>
        {colors.map((color) => {
            return <option value={color.label}>{color.label}</option>
        })}
      </select>
      <div
        style={{
            backgroundColor: color,
            height: "100px",
            width: "100px",
            marginTop: "20px",
            display: "flex",
            justifyContent: "center"
        }}
      ></div>
    </>
  )
}
