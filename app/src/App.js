import logo from './logo.svg';
import './App.css';
import Navbar from './Containers/Navbar';
import Spinner from './Containers/Spinner';
import Filter from './Containers/Filter';
import Cards from './Containers/Cards';
import { filterData,apiUrl } from './data';
import { useEffect, useState } from 'react';
import { toast } from "react-toastify";


function App() {
  const [loading,setLoading] = useState(true);
  const [courses,setCourses] = useState([]);
  const [category,setCategory] = useState(filterData[0].title);
  useEffect( ()=> {
    async function fetching() {
      try{
      const res = await fetch(apiUrl);
      const data = await res.json();

      setCourses(data.data);
      }
      catch(error){
        toast.error("Something Wents wrong");
      }
      setLoading(false);
      
    }
    fetching();
  }
  ,[])

  return (
    <div className='wrapper'>
     <div>
      <Navbar/>
    </div>

    <div>
      <Filter filterData = {filterData} category={category} setCategory={setCategory}/>
    </div>

    <div>
      {
        loading ? <Spinner/> : <Cards courses={courses} category={category}/>
      }
    </div>

   </div>
    
  );
}

export default App;
