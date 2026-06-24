import React from 'react'

const InputFeild = (props) => {
  return (
    <div className='flex flex-col gap-2'>
        <label className='p-2' htmlFor="">{props.label}</label>
        <input type="text" className='border-2 p-2 rounded ' value={props.value} placeholder={props.placeholder} onChange={props.onChange} />
    </div>
  )
}

export default InputFeild