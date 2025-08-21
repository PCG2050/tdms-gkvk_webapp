import React, {useState} from 'react'
import '/src/Components/TrainigProgrammesOrganized/Number.css'

const NumberField = ({ min = 0, step = 1 }) => {
    const [value, setValue] = useState(min);



    const increment = () => {

        setValue(prev => Math.min(prev + step));

    };



    const decrement = () => {

        setValue(prev => Math.max(prev - step), min);

    };



    const handleChange = (e) => {

        const val = parseInt(e.target.value, 10);

        if (!isNaN(val)) setValue(val);

    };



    return (
   

            <div className="number-input">

                <button onClick={decrement} className="decrement">-</button>

                <input

                    type="text"

                    value={value}

                    onChange={handleChange}
                    min = {min}
                    step={step}

                />

                <button onClick={increment} className="increment">+</button>
            </div>)
}

            export default NumberField