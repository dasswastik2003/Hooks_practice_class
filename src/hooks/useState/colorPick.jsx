import React, {useState} from 'react'

export default function ColorPick() {

    const [color, setColor] = useState("Red"); // initial value using useState---red
    const colors = [
        {label: "Red", value: "#ff0000"},
        {label: "Green", value: "#00ff00"},
        {label: "Blue", value: "#0000ff"},
        {label: "Yellow", value: "#ffff00"},
    ];

    const onChangeFun = (e) => {
        setColor(e.target.value);
    }
    console.log(color, "color");
    
  return (
    <>
      <select value={color} onChange={onChangeFun}>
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
