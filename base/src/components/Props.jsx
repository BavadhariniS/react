
export default function Props() {
  return (
    <div>Props</div>
  )
}

export function Add(props){
  console.log(props);
  
    return (
        <>
        <h1>a = {props.x}</h1>
        <h1>b = {props.b}</h1>
        <h1>a+b ={props.x + props.b}</h1>
        </>
    )
}

export function Add1(props){
  console.log(props);
  const {a,b} = props
    return (
        <>
        <h1>a = {a}</h1>
        <h1>b = {b}</h1>
        <h1>a+b ={a + b}</h1>
        </>
    )
}

export function Add2({a,b}){
    return (
        <>
        <h1>a = {a}</h1>
        <h1>b = {b}</h1>
        <h1>a+b ={a + b}</h1>
        </>
    )
}