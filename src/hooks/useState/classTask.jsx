// Turn a light bulb on and off using useState.


import React, { useState } from 'react'
import imgTwo from "../../images/bulb2.jpg"
import imgOne from "../../images/bulb.jpg"




export default function ClassTask() {
    const [bulb, setBulb] = useState(false);

    // console.log(bulb);
    const bulbOn = () => {
        setBulb(!bulb);
    }

    return (
        <>
            <div>

                <img src={bulb ? imgOne : imgTwo}
                    style={{
                        height: "150px",
                        width: "150px",
                        marginBottom: "30px",
                        display: "flex",
                        justifyContent: "center"
                    }}

                />
                {/* <div
                    style={{
                        height: "100px",
                        width: "100px",
                        borderRadius: "50%",
                        backgroundColor: bulb ? "yellow" : "grey"
                    }}
                ></div> */}
                <button onClick={bulbOn}>
                    {bulb ? "turn off" : "turn on"}
                </button>
            </div>
            {/* <button onClick={bulbOff}>Off</button> */}

        </>
    )
}
