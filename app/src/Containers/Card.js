import React from 'react'
import Cards from './Cards'
import {FcLike,FcLikePlaceholder} from 'react-icons/fc'
import { toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css';
const Card = ({course,liked,setLiked}) => {
    function clickHandler(){
        if(liked.includes(course.id)){
            setLiked((prev)=> prev.filter((cid)=>cid !== course.id)  )
            toast.warning("Liked removed");
        }else{
            if(liked.length === 0){
                setLiked([course.id]);
                toast.success("Liked successfully");
            }else{
                setLiked((prev)=> [...prev,course.id]);
                toast.success("Liked successfully");
            }
        }
    }

  return (
    <div className='card'>
      <div>
        <img className='img' src={course.image.url}></img>
        
      </div>
      <div>
        <button onClick={clickHandler} className='btn'>{
            liked.includes(course.id)?
            (<FcLike className='likebtn' />):(<FcLikePlaceholder className='likebtn'/>)
        }</button>
      </div>
      <div>
        <h2 className='courseHeading'>{course.title}</h2>
        <p className='courseDesc'>{course.description.substring(0,100)}</p>
      </div>
    </div>
  )
}

export default Card
