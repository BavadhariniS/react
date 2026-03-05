import { useState} from "react"
import Input from './utils/Input';

const staticFormData={
    name:"",
    email:"",
    country:"",
    phone:""
}

export default function Signup(){

    const [formValue,setFormValue]= useState(staticFormData)
    const handleChange =(e)=>{console.log(e.target);
        const {name,value}=e.target
        setFormValue((prev)=>(
        {...prev,[name]:value}))
    }

    function handleClick(){
        console.log(formValue)
    }
    return(
    <form className="form">
        <Input
        name={"Name"}
        type={"text"}
        id={"name"}
        mandatory={true}
        value={formValue.name}
        onChange={handleChange}
        />
        <Input
        name={"Email Address"}
        type={"email"}
        id={"email"}
        mandatory={true}
        value={formValue.name}
        onChange={handleChange}
        />
        <Input
        name={"country"}
        type={"text"}
        id={"country"}
        mandatory={true}
        value={formValue.name}
        onChange={handleChange}
        />
        <Input
        name={"Phone"}
        type={"number"}
        id={"number"}
        mandatory={true}
        value={formValue.name}
        onChange={handleChange}
        />

        <button onClick={handleClick}>Sign Up</button>
    </form>
    )
}