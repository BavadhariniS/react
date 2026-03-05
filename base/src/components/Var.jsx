export default function Var(){
    const name="fruits"
const fruits=["apple","orange","Grapes"]
return(<>
<h1>list of {name}</h1>
<h1>{fruits[0]}</h1>
<h1>{fruits[1]}</h1>
<h1>{fruits[2]}</h1>
{
    fruits.map((val)=>(
        <button>{val}</button>
    ))
}
</>)
}