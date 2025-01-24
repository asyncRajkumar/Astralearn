
const ProfileNavbar = ({setActiveNav,activeNav}) => { 

    return (
        <div className='rounded-lg p-1 my-6'>
            <div className="flex items-center gap-4 overflow-x-auto my-1" style={{scrollbarWidth:"none"}}>
            <button onClick={()=>setActiveNav('myinfo')} className={`py-2 px-6 text-sm font-bold text-pretty rounded-xl hover:bg-blue-600 hover:text-white shadow-md ${activeNav==='myinfo' ? 'bg-blue-500 text-white':'bg-white'}`}>MyInfo</button>           
            <button onClick={()=>setActiveNav('followers')} className={`py-2 px-6 text-sm font-bold text-pretty rounded-xl hover:bg-blue-600 hover:text-white shadow-md ${activeNav==='followers' ? 'bg-blue-500 text-white':'bg-white'}`}>Followers</button>            
            <button onClick={()=>setActiveNav('courses')} className={`py-2 px-6 text-sm font-bold text-pretty rounded-xl hover:bg-blue-600 hover:text-white shadow-md ${activeNav==='courses' ? 'bg-blue-500 text-white':'bg-white'}`}>Courses</button>
            <button onClick={()=>setActiveNav('chats')} className={`py-2 px-6 text-sm font-bold text-pretty rounded-xl hover:bg-blue-600 hover:text-white shadow-md ${activeNav==="chats" ? 'bg-blue-500 text-white':'bg-white'}`}>{"Let's chat"}</button>
            </div>
        </div>
    );
};
export default ProfileNavbar;
