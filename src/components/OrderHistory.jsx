import React, { useState } from 'react'

function OrderHistory({
    svg,
    cinema,
    tgl,
    jam,
    seats,
    title,
    statusPayment,
    statusTicket,
    total,
    barCode,
    category,
    count,
}) {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <div className='bg-white rounded-2xl w-full p-8'>
            <figure className='scale-150 relative left-6 mb-2 w-fit'>{svg}</figure>
            <p className='text-gray-700 py-2'>{tgl} - {jam}</p>
            <h2 className='text-3xl font-semibold'>{title}</h2>
            <hr className='my-8 border-gray-100 border w-[150%] right-8' />
            {
                statusPayment
                    ? <button className='w-full py-4 mb-3  bg-[#00BA8833]/80 text-[#00BA88] font-bold tracking-wider rounded-xl mt-3'>Ticket in active</button>
                    : <button className='w-full py-4 mb-3 bg-[#6E719133]/80 text-[#6E7191] font-bold tracking-wider rounded-xl mt-3'>Ticket used</button>
            }
            {
                statusPayment
                    ? <button className='w-full py-4  bg-[#1D4ED833]/80 text-[#E82C2C] font-bold tracking-wider rounded-xl mt-3'>Paid</button>
                    : <button className='w-full py-4 bg-[#E82C2C33]/80 text-[#E82C2C] font-bold tracking-wider rounded-xl mt-3'>Not Paid</button>
            }
            <button onClick={() => setIsOpen(!isOpen)}
                className='w-full flex justify-center mt-8 text-2xl text-gray-400 '>Show Details
                <div
                    id="button"
                    className="flex flex-col cursor-pointer"
                >
                    <svg className={`rounded-full transition-all duration-700 ${isOpen ? "rotate-0" : "-rotate-180"
                        }`} xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg>
                </div>
            </button>
            <section className={`${isOpen && statusPayment ? 'block' : 'hidden'}`}>
                <h2 className='font-semibold text-xl my-8 '>Ticket Information</h2>
                <figure>
                    {barCode}
                </figure>
                <nav className='my-8 font-semibold'>
                    <section className='flex justify-between mb-5'>
                        <div>
                            <h3 className='mb-1 text-gray-500'>Category</h3>
                            <p className='text-lg'>{category}</p>
                        </div>
                        <div>
                            <h3 className='mb-1 text-gray-500'>Time</h3>
                            <p className='text-lg'>{jam}</p>
                        </div>
                        <div>
                            <h3 className='mb-1 text-gray-500'>Seats</h3>
                            <p className='text-lg'>{seats}</p>
                        </div>
                    </section>
                    <section className='flex justify-between'>
                        <div>
                            <h3 className='mb-1 text-gray-500'>Movie</h3>
                            <p className='text-lg truncate max-w-33 over'>{title}</p>
                        </div>
                        <div>
                            <h3 className='mb-1 text-gray-500'>Date</h3>
                            <p className='text-lg'>{tgl}</p>
                        </div>
                        <div className=''>
                            <h3 className='mb-1 text-gray-500'>Count</h3>
                            <p className='text-lg'>{count} pcs</p>
                        </div>
                    </section>
                </nav>
                <h3 className='text-xl'>Total</h3>
                <p className='text-3xl font-bold mt-3'>${total}.00</p>
            </section>
        </div>
    )
}

export default OrderHistory