
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [seg,setSeg] = useState(5)

  useEffect(() => {
    const id = setInterval(() => {
      setSeg(seg - 1);
    }, 1000);

    if(seg === -1)
      setSeg(5)

    return () => {
        clearInterval(id);
      };
    }, [seg])
  return (
    <>
      <div className='flex flex-col bg-gray-500 rounded-[20px] gap-4 ml-150 p-10'>

        <div className="bg-gray-500">
          <p> {seg}</p>
        </div>

        <div className="bg-red-500 rounded-[50px]" style={{'width':'75px', 'height': '75px'}}></div>
        <div className="bg-yellow-500 rounded-[50px]" style={{'width':'75px', 'height': '75px'}}></div>
        <div className="bg-green-500 rounded-[50px]" style={{'width':'75px', 'height': '75px'}}></div>
      </div>
    </>
  )
}

export default App
