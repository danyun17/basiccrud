import React, { PropsWithChildren } from "react";
import { Link, usePage } from "@inertiajs/react";
import { Toaster } from "react-hot-toast";

type AdminLayoutProps = PropsWithChildren;

const Adminlayout = ({ children }: AdminLayoutProps) => {
    const {auth} = usePage().props;
const {component} = usePage();
    return (
        <>
        <div><Toaster/></div>
            <header className="bg-white text-black py-10">
                <div className="container mx-auto">
                    <div className="flex justify-between items-center">

                        <h2 className="font-bold text-2x1">Todo</h2>
                    <nav className="justify-between items-center grow ml-36" >
                       <div className="flex gap-6 items-center justify-start">
                       <Link 
  href="/dashboard"  
  className={`${component === "dashboard" ? "font-semibold text-indigo-500" : ""}`}
>
  dashboard
</Link>

<Link 
  href="/todo" 
  className={`${component === "todo" ? "font-semibold text-indigo-500" : ""}`}
>
  todo
</Link>

                        </div>
                        <div>
                           
                        </div>
                    </nav>
                    </div>
                    
                </div>

              
               



            </header>
            <main>
                <div className="container mx-auto">{children}</div>
            </main>
        </>
    );
};

export default Adminlayout;
