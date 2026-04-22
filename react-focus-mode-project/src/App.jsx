import { useState } from "react"


function App() {
 
 const[text,setText] = useState('');
 const[click,setClick] = useState(false);

 function resetBtn(){
  setClick(true);
  setText('You lost focus! Input locked.')
 }

 function textShow(){
 
  
    setText('You lost focus! Input locked.');
  
 }

  return (
    <>
      


   <div className="h-screen flex justify-center items-center">


   <div onClick={textShow} className="w-[500px] h-[350px] bg-gray-800 rounded-xl flex flex-col justify-center items-center gap-6 p-8 text-white">


   <div className="font-bold text-2xl">Focus Mode</div>

   <div className="w-full">
    <input className="w-full h-[55px] rounded-md border-1 border-gray-400 pl-2" placeholder="Stay Focused..." type="text" />
   </div>


   <div className="text-red-600 text-xl">{click? '': text}</div>

   <div className="w-full">
    <button onClick={resetBtn} className="w-full h-[65px] bg-green-600 rounded-md text-white text-xl">Reset</button>
   </div>


   </div>

   </div>


    </>
  )
}

export default App
