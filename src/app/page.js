import { menu } from "@/content_file/headerMenu";
const home = () => {
  return (
    <div>
      <header className="bg-gray-900 h-[80px] p-5 flex flex-col justify-center items-center sm:flex sm:items-start">
        <div className="text-white font-bold text-[26px]">P.P.SAVANI VIDHYAMANDIR</div>
        <div className="w-full flex justify-center gap-1 sm:flex sm:items-center sm:justify-center">
          {menu.map((menu, index) => (
            <div key={index}>
              <div className="bg-amber-500 p-1 px-2 text-[13px] font-bold sm:text-[15px]">{menu}</div>
            </div>
          ))}
        </div>
      </header>
      <div className="h-[calc(100vh-80px)] w-full bg-[url('/Images/bgImage.png')] bg-cover bg-center bg-no-repeat">
        <div className="bg-black/60 h-full w-full text-amber-50  text-center flex flex-col justify-between items-center">
          <div className="text-2xl sm:text-5xl font-semibold mt-25">
            <p>WELCOME</p>
            <p>To</p>
            <p>P.P.SAVANI VIDHYAMANDIR</p>
            <p>TAPI TALENT SEARCH EXAMINATION 2027</p>
          </div>
          <div className="bg-gray-950/80 w-full">
            <p className="text">Developed by VayuSoftwares</p>
          </div>
        </div>
      </div>
    </div>
  )
}
export default home;