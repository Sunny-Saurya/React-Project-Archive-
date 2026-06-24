import React from 'react'

const Button = (props) => {
  return (
    <div className='flex justify-center gap-4 cursor-pointer'>
        <button className={props.className}>
            {props.name}
        </button>
    </div>
  )
}

export default Button