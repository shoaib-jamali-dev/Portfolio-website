import React from 'react'

const Button = ({name,url}) => {
  return (
    <div>
      <button className='cursor-pointer px-4 py-2 bg-white shadow-sm rounded-3xl hover:bg-black hover:text-white duration-300'><a href={url}>{name}</a></button>
    </div>
  )
}

export default Button
