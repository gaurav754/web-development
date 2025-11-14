import { useState } from 'react';
import { useSearchParams } from 'react-router-dom'

const QueryInfo = () => {
    const [searchParam, setParam] = useSearchParams();
    const [info , setInfo] = useState("");
    const QueryHandling = () => {
        switch(searchParam.get("q")){
            case "java" : {
                return(
                    <h1>This is Java</h1>
                )
            }
            case "python" : {
                return(
                    <h1>This is Python</h1>
                )
            }
            default : {
                return (
                    <h1>This is not Valid</h1>
                )
            }
        }
        
    }
    return (
    <div>
      {QueryHandling()}
      <input value={info} onChange={(e) => setInfo(e.target.value)}></input>
      <button className='btn btn-warning' onClick={()=>(setParam({q:info}))}>Click</button>
    </div>
  );
}

const Query = () => {
  return (
    <div>
        <QueryInfo/>
        
    </div>
  )
}

export default Query