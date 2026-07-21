import React, { useState } from 'react'
import "./App.css"
import { ToastContainer, toast } from 'react-toastify';

function App() {

  const [link, setLink] = useState<string>('');
  const [apiUrl, setApiUrl] = useState<string>('https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=element');
  const [image, setImage] = useState<boolean>(false);

  const generateQr = (e: React.ChangeEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setTimeout((): void => {
      setApiUrl(`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${link}`);
      setImage(true);
      setLink("");
      toast.success("QR generated", {
        pauseOnHover: false,
        hideProgressBar: false,
        autoClose: 800
      });
    }, 500);
    return;
  }

  const downloadQr = (): void => {
    const a = document.createElement("a");
    a.href = apiUrl;
    a.download = "QR-generated";
    a.target = "_blank";
    a.click();
    a.remove();
    return;
  }

  return(
    <div className='min-h-screen bg-gray-800 flex justify-center items-center'>
      <form onSubmit={generateQr} className='h-fit w-85 bg-white p-4 rounded-lg gap-4 flex flex-col'>
          <div className='w-full'>
          <h1 className='text-black font-bold text-[15px] tracking-wide'>Enter your text or URL</h1>
          </div>
          <input onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLink(e.target.value)} value={link} type="url" required placeholder='twitter.com' className='w-full border-2 border-gray-500 outline-none p-3 rounded' />
          {
            image? <div className='p-4 border border-black rounded w-full flex items-center transition-transform hover:scale-101 justify-center cursor-pointer' onClick={downloadQr}>
              <img src={apiUrl} className='h-60' />
            </div> : null
          }
          <button className='bg-indigo-600 text-white p-4 rounded w-full hover:bg-indigo-700 cursor-pointer'>Generate QR Code</button>
      </form>
      <ToastContainer />
    </div>
  )
}

export default App;