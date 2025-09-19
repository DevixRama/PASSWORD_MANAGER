import React, { useEffect, useState } from 'react'

function SavePassword() {

  const [showBtn, setShowBtn] = useState(false)
  const [url, setUrl] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [secureCollection, setSecureCollection] = useState([])
  const [showPassword, setShowPassword] = useState(false)

  const submitHandler = () => {
    console.log("work");
    const newEntry = { url, username, password }
    const updateCollection = [...secureCollection, newEntry]
    setSecureCollection(updateCollection)

    localStorage.setItem("secureCollection", JSON.stringify(updateCollection))
    setUrl('')
    setUsername('')
    setPassword('')
  }

  const deleteHandler = () => {
    localStorage.removeItem("secureCollection")
    setSecureCollection([])
  }


  useEffect(() => {
    const collection = JSON.parse(localStorage.getItem("secureCollection"))
    if (collection) setSecureCollection(collection)
  }, [])



  return (
    <div className="md:flex h-[85vh] justify-between gap-6 bg-[#e9edc9] text-[#344e41] p-6">


      <div className="p-6 md:w-2/5 bg-[#e9edc9] rounded shadow-md">
        <h2 className="text-2xl font-bold mb-8 text-[#588157]">Add New Password</h2>

        <div className="mb-4">
          <input onChange={(e) => setUrl(e.target.value)} value={url} type="text" placeholder="Enter website URL" className="w-full px-3 py-2 focus:outline-none" />
        </div>

        <div className="mb-4">
          <input onChange={(e) => setUsername(e.target.value)} value={username} type="text" placeholder="Enter username" className="w-full px-3 py-2 focus:outline-none" />
        </div>

        <div className="mb-6 relative">
          <input onChange={(e) => setPassword(e.target.value)} value={password} type={showBtn ? 'text' : 'password'} placeholder="Enter password" className="w-full px-3 py-2 focus:outline-none" />
          {
            showBtn
              ? <i onClick={() => setShowBtn(!showBtn)} className="bx bx-eye absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-[#588157]"></i>
              : <i onClick={() => setShowBtn(!showBtn)} className="bx  bx-eye-slash absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-[#588157]"></i>
          }
        </div>
        <button onClick={submitHandler} className="w-full px-4 py-2 bg-[#588157] text-[#e9edc9] font-semibold rounded hover:opacity-90 mb-2">Save Password</button>
      </div>



      <div className="p-6 md:w-3/5 bg-[#e9edc9] rounded shadow-md">
        <div className='flex justify-between items-center mb-4'>
          <h2 className="text-2xl font-bold mb-4 text-[#588157]">Saved Passwords</h2>
          <div className='flex items-center gap-4'>
            <button onClick={deleteHandler} className="w-fit px-4 py-2 bg-red-500 text-[#e9edc9] font-semibold rounded hover:opacity-90">Delete All</button>
            <button className='text-sm ml-2 p-2 h-12 w-12 text-white bg-lime-600 rounded-full' onClick={() => setShowPassword(!showPassword)} >{showPassword ? 'hide' : 'show'}</button>
          </div>
        </div>

        <div className="bg-white rounded p-4">

          <div className="flex justify-between items-center mb-3 p-3 font-bold border-b border-gray-300">
            <span>Website URL</span>
            <span>Username</span>
            <span>Password</span>
          </div>

          {
            secureCollection.length > 0
              ?
              secureCollection.map((item, idx) => {
                return (<div key={idx} className="flex justify-between items-center p-2 rounded">
                  <span>{item.url}</span>
                  <span>{item.username}</span>
                  <span>
                    {
                      showPassword
                        ? item.password
                        : '•'.repeat(item.password.length)
                    }
                  </span>
                </div>)
              })

              : <div className='text-md text-gray-700 px-3 py-2'> No Saved Password Yet! </div>
          }


        </div>
      </div>
    </div>
  )
}

export default SavePassword





