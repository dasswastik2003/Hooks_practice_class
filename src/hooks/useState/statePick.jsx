import React, { useState } from 'react'

export default function StatePick() {
    const [country, setCountry] = useState();
    const countries = [
        { countryName: "India", capitalCity: "New Delhi" },
        { countryName: "Argentina", capitalCity: "Buenos Aires" },
        { countryName: "Brazil", capitalCity: "Brasilia " },
        { countryName: "France", capitalCity: "Paris " },
        { countryName: "Italy", capitalCity: "Rome " },
    ];

    const onPickCity = (event) => {
        const selectedCountry = countries.find(
            (c) => c.countryName === event.target.value
        )
        setCountry(selectedCountry);
        
        if(selectedCountry){
            console.log(`The capital of ${selectedCountry.countryName} is ${selectedCountry.capitalCity}.`);
        }
    }
    

    return (
        <>
            <select onChange={onPickCity}>
                {countries.map((c) => {
                    return <option key={c.countryName} value={c.countryName}>{c.countryName}</option>
                })}
            </select>
            {country && (
                <div>
                    The capital of <strong>{country.countryName}</strong> is{" "}
                    <strong>{country.capitalCity}</strong>.
                </div>
            )}
        </>
    )
}
