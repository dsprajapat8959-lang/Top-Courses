import React from 'react'

const Filter = (props) => {
    const filterData = props.filterData;
    const category = props.category;
    const setCategory = props.setCategory;
    function clickHandler(title){
        setCategory(title);
    }
        
  return (
    <div className='filterContainer'>
    {
        filterData.map( (data) => (
            <button onClick={()=> clickHandler(data.title)} className='filter' key={data.id} category={category} >{data.title}</button>
            
        ))
    }
      
    </div>
  )
}

export default Filter
