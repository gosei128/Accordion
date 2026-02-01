import star from "../assets/images/icon-star.svg"
import data from "../data/db"
import plusIcon from "../assets/images/icon-plus.svg"
import { useState } from "react"
import minusIcon from "../assets/images/icon-minus.svg"

const Accordion = () => {
    const [activeId, setActiveId] = useState<number | null>(null);
    const handleClick = (currentId : number) =>{
        setActiveId(currentId === activeId ? null : currentId);
    }
    return (
        <>
            <div className="container rounded-lg p-4 bg-white h-fit desktop:h-[480px] desktop:w-2xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2  w-80 grid grid-cols-1 grid-rows-[auto_fit] desktop:grid-rows-[110px_1fr]">
               <div className="flex items-center desktop:items-start p-4 gap-3">
                    <img src={star} className="w-7 desktop:w-12 " alt=""/>
                    <h1 className="text-2xl desktop:text-6xl font-bold">FAQs</h1>
               </div>
                <div className="grid grid-rows-[auto_auto_auto_auto] desktop:grid-rows-[80px_80px_80px_80px]  items-center">
                    {
                        data && data.length > 0 ?
                            data.map((items : data, index:number)=> {
                                index += 1
                               return (
                                    <div className=" border-b h-fit p-2  border-neutral-200"
                                         onClick={() => handleClick(items.id)}>
                                        <p className="flex items-center justify-between font-semibold text-Purple-950 desktop:text-xl gap-3">{items.question} <img
                                            className={`icon-rotate ${activeId === items.id ? 'active' : ''}`}
                                            src={activeId === items.id ? minusIcon : plusIcon} alt=""/></p>
                                        {
                                            activeId === items.id ?
                                                <p className=" text-Purple-600 text-sm mt-5 overflow-hidden transition-all duration-300 ease-in-out animate-slideDown">{items.answer}</p>
                                                :null
                                        }
                                    </div>
                                )
                            })
                            :null
                    }
                </div>
            </div>
        </>
    );
};

export default Accordion;
