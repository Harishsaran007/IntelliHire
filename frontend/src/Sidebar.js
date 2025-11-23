import React, {useEffect,useState} from 'react'
//import axios from "axios";
import './Sidebar.css'

const Sidebar = ({isOpen}) => {

    const [history, setHistory] = useState([]);

    useEffect(()=>{
        //axios.get("http://localhost:/api/history")
        //    .then(res=> setHistory(res.data))
        //    .catch(err => console.error(err))
    },[]);

  return (
    <div>
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <h2 className='sidebar-title'>app</h2>
        <ul className='sidebar-list'>
            {history.map((item) =>(
                <li key = {item._id} className='sidebar-item'>
                    <strong>{item.action}</strong>
                    <div className='sidebar-time'>
                        {new Date(item.timestamp).toLocaleString()}
                    </div>
                </li>
                
            ))}
            <li>sd</li>
        </ul>
      </div>
    </div>
  )
}

export default Sidebar
