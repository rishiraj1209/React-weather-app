import React, { useState } from 'react'

const Search = ({search,setSearch,handleSearch}) => {
    
  return (
    <div className='flex gap-8 justify-center my-4 w-[100%]'>
      <input 
        type="text"
        className='border outline-0 py-2 px-4 w-[70%] rounded bg-white shadow-black shadow-sm text-xl font-semibold'
        placeholder='Enter City Name' 
        name='weather'
        value={search}
        onChange={(e)=>{setSearch(e.target.value)}}
      />
      <button className='border px-8 py-2 w-[20%] rounded flex justify-center bg-amber-500 shadow-black shadow-sm active:scale-98 active:shadow-none cursor-pointer' onClick={handleSearch}>search</button>
    </div>
  )
}

export default Search
