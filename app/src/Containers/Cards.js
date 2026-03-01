import React from 'react'
import Card from './Card';
import {useState} from 'react';

const Cards = (props) => {
    const courses = props.courses;
    const category = props.category;
    const [liked,setLiked] = useState([]);
    
   
      function getCourses() {
        if(category === "All"){
        let allCourses = [];
        Object.values(courses).forEach((courseCategory)=>{
          courseCategory.forEach((course)=>{
            allCourses.push(course);
          })
       
        })
         return allCourses;
         }
        else{
         return courses[category];
      }
      
    }
      
    
  return (
    <div className='CardsContainer'>
      {
     getCourses().map((course)=>(
        <Card className="Cards" key={course.id} course={course} liked={liked} setLiked={setLiked} />
      ))
        
      }
    </div>
  
)}

export default Cards;
