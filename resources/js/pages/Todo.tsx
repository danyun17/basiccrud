import React, { useState } from "react";
import Adminlayout from "@/layouts/adminlayout";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import { FaPencilAlt } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";
import { FaTrashCan } from "react-icons/fa6";
import Pagination from "@/components/pagination";
import { Link } from "@inertiajs/react";
import toast from "react-hot-toast";
import { RxCrossCircled } from "react-icons/rx";
import PopupTodo from "@/components/PopupTodo";




const Todo = ({todos}) => {
    console.log(todos);
    const [showConfirm,setShowConfirm] = useState(false);
    const [todoProps,setTodoProps] = useState ({
        id: "",
        name: "",
    });
    const{ flash,errors }=usePage().props;
    console.log(flash.message);
    const [processing, setProcessing] = useState(false);

    const{ data,setData, post,reset}=useForm({
        name:"",
    });
    const storeTodo = (e) =>{
        e.preventDefault();
        router.post("/todo", data,{
            onSuccess:() => {
                reset();
            }
     } )
    };
    {
        flash.message && toast.success(flash.message);
    }
    const handleShowComfirmation = (id, name) => {
        setShowConfirm(true)
        setTodoProps({ id:id, name:name});
    };
   
    const handleComplete = (id,name,isComplete) => {
        setProcessing(true);
        let title = document.getElementById(id);
        title.innerText = "Loading...";
        router.patch(`/Todo/edit-complete/${id}`,{
            is_complete: !isComplete,
        },{
            onSuccess:() => {
                setProcessing(false);
                title.innerText = name;
            }
        });
    };
    return(
       
    <Adminlayout>
    <div className="max-w-4xl mx-auto ">
        <h2 className="font-semibold text-4xl my-8 text-center">Todo APP</h2>
        
       
        <form onSubmit={storeTodo} >
            <div className="mb-6">
<div className="flex gap-4 items-center ">
            <input type="text" placeholder="enter todo here" className="px-4 py-2 rounded-md grow" onChange={(e)=>setData('name', e.target.value)} value={data.name} />
            <button className="py-2 px-4 rounded-md bg-yellow-500">save</button>
            </div>
            <div>
           {errors.name && ( 
            <p className=" text-red-700 text-sm mt-2">{errors.name}</p>
)}
            </div>

            </div>
           
        </form>
        <div className="flex flex-col gap-4">
            {todos.data.map((todo,i) => {
                return (


<div key={i} className={`flex justify-between items-center py-3 px-6 ${todo.is_complete ? 'bg-green-300' : 'bg-red-300'} rounded-md`}>
<h3 id={todo.id}>{todo.name}</h3>

    <div className="flex items-center justify-center gap-2"> {todo.is_complete ? (
        <RxCrossCircled size={20} onClick={() => handleComplete(todo.id,todo.name,todo.is_complete)}/>
    ):(

 <FaRegCheckCircle size={20} onClick={() => handleComplete(todo.id,todo.name,todo.is_complete)} />
    )}
   
        <Link href={`Todo/edit/${todo.id}`}>
            <FaPencilAlt size={17} />
        </Link>
        {" | "}
        <FaTrashCan
  size={20}
  className="cursor-pointer"
  onClick={()=>handleShowComfirmation(todo.id, todo.name)}
/>
{showConfirm && (
  <PopupTodo todoProps={todoProps} setShowConfirm={setShowConfirm} />
)}

        
      
    </div>
</div>

        


                );
            })}
        
</div>
        <div className="mt-8 flex justify-end items-center">
              <Pagination links={todos.links}/>
        </div>
      
        
    </div>    
</Adminlayout>);
 
};
export default Todo;