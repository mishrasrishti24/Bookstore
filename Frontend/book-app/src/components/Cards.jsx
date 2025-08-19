import React from 'react'


function Cards({item}) {
  return (
    <>
    <div className='mt-4'>
        <div className="card bg-base-100 w-92 p-3 shadow-sm hover:scale-105 duration-200 dark:bg-slate-900 dark:text-white dark:border">
  <figure>
    <img
      src={item.image}
      alt="book" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{item.name}
        <div className='badge badge-secondary'>{item.category}</div>
    </h2>
    <p>{item.tittle}</p>
    <div className="card-actions  justify-between">
        <div className='badge badge-outline'>${item.price}</div>
      <div className='  cursor-pointer px-3 py-1  rounded -full-1g  border border-[2px] hover:bg-pink-500 duration-200 hover:text-white-500 duration-200 p-2 '>Buy Now</div>
    </div>
  </div>
</div>
    </div>
    </>
  )
}

export default Cards