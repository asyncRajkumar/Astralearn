const ProfileSeeking = () => {
  return (
    <div className="bg-white">
        <h1 className='w-full p-2 flex justify-center items-center rounded-lg text-pretty bg-blue-500 text-white font-bold text-xl'>I Am Interested In</h1>
        <div className='bg-white p-2 items-center flex gap-6 my-6 shadow-md'>
            <p className='text-2xl flex items-center justify-center'>📖</p><h1 className='text-pretty flex-1 cursor-pointer hover:scale-y-105 hover:text-blue-600'>Full stack development</h1><p className='cursor-pointer'>🗑️</p>
        </div>

        <div className='bg-white p-2 items-center flex gap-6 my-6 shadow-md'>
            <p className='text-2xl flex items-center justify-center'>📖</p><h1 className='text-pretty flex-1 cursor-pointer hover:scale-y-105 hover:text-blue-600'>Upsc</h1><p className='cursor-pointer'>🗑️</p>
        </div>
        <div className='bg-white p-2 items-center flex gap-6 my-6 shadow-md'>
            <p className='text-2xl flex items-center justify-center'>📖</p><h1 className='text-pretty flex-1 cursor-pointer hover:scale-y-105 hover:text-blue-600'>Date Analytics</h1><p className='cursor-pointer'>🗑️</p>
        </div>
        <div className='bg-white p-2 items-center flex gap-6 my-6 shadow-md'>
            <p className='text-2xl flex items-center justify-center'>📖</p><h1 className='text-pretty flex-1 cursor-pointer hover:scale-y-105 hover:text-blue-600'>App development</h1><p className='cursor-pointer'>🗑️</p>
        </div>
        <div className='bg-white p-2 items-center flex gap-6 my-6 shadow-md'>
            <p className='text-2xl flex items-center justify-center'>📖</p><h1 className='text-pretty flex-1 cursor-pointer hover:scale-y-105 hover:text-blue-600'>Gate 2025</h1><p className='cursor-pointer'>🗑️</p>
        </div>

        <h1 className='w-full p-2 flex justify-center items-center rounded-2xl text-pretty bg-red-500 text-white font-bold text-lg'>Add More</h1>

    </div>
  )
}

export default ProfileSeeking