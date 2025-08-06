import React, { useState } from "react";
import Adminlayout from "@/layouts/adminlayout";
import { router, usePage } from "@inertiajs/react";
import { useForm } from "@inertiajs/react";

const Edit = ({todo}) => {
    const { data, setData, post } = useForm({
        name: todo.name,
       
      });
  
    const{ flash,errors }=usePage().props;
    const [processing, setProcessing] = useState(false);
    const handleUpdate = (e) => {
        e.preventDefault();
        setProcessing(true);
        router.post(`/Todo/edit/${todo.id}`, {
            _method: 'patch',
            name: data.name,
        });
    
    
    };
    return ( <Adminlayout>
    <div className="max-w-4xl mx-auto ">
        <h2 className="font-semibold text-4xl my-8 text-center">Edit todo :{todo.name}</h2>
        {flash.message && (
             <div className="py-2 px-4 rounded-md bg-green-300 text-center mb-6">
                {flash.message}
             </div>
        )}
       
        <form onSubmit={handleUpdate} >
            <div className="mb-6">
<div className="flex gap-4 items-center ">
            <input type="text" placeholder="enter todo here" className="px-4 py-2 rounded-md grow" value={data.name} onChange={(e)=>setData('name', e.target.value)} />
            <button className="py-2 px-4 rounded-md bg-yellow-500">{processing ? 'loading...' : 'UPDATE'}</button>
            </div>
            <div>
           {errors.name && ( 
            <p className=" text-red-700 text-sm mt-2">{errors.name}</p>
)}
            </div>

            </div>
           
        </form>
       
      
        
    </div>    
</Adminlayout>)
}

export default Edit;