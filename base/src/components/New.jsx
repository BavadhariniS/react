import { useState } from "react";
export default function New(){
    let a=10;
    let b=5;
    const [val, setVal]=useState(100)
    function HandleClick() {a++; console.log("inside fn",a);}
    function HandleValAdd() {setVal(val+1)}
    function HandleValMinus() {setVal(val-1)}
    function HandleValReset() {setVal(0)}
    console.log("outside fn",a);

    const [val1, setVal1]=useState(5)
    function Handleclick1() {b++; console.log("inside fn",b);}
    function HandleAdd5() {setVal1(val1+5)}
    function HandleAdd10() {setVal1(val1+10)}
    function HandleMinus5() {setVal1(val1-5)}
    function HandleMinus10() {setVal1(val1-10)}
    console.log("outside fn",b);

    return(
        <div>
            <h1>{a}</h1>
            <h1>val : {val}</h1>
            <button onClick={HandleClick}>Increment</button>
            <button onClick={HandleValAdd}>val Increment</button>
            <button onClick={HandleValMinus}>val decrement</button>
            <button onClick={HandleValReset}>val reset</button>


            <h1>{b}</h1>
            <h1>val1 : {val1}</h1>
                <button onClick={Handleclick1}>button</button>
                <button onClick={HandleAdd5}>Add5</button>
                <button onClick={HandleMinus5}>Minus5</button>
                <button onClick={HandleAdd10}>add10</button>
                <button onClick={HandleMinus10}>minus10</button>

        </div>

    )
}
