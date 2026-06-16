import React from 'react'
import Childcomp from './childcomponent'


const ParentComp = () => {
  return (
    <>
    <h1>ParentComp</h1>
   <Childcomp name="Nourin" dept="IT"></Childcomp>
    </>
  )
}

export default ParentComp