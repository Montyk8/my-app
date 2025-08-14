import { memo, useState, useEffect } from 'react'

function FavoriteButton() {
 const [isFavorite, setIsFavorite] = useState(false)

 useEffect(() => {
  console.log("Hello World !")
 }, [isFavorite]);

 return (
   <button
     className={`z-60 px-[5px] h-[26px] flex items-center justify-between rounded-[9px] border-[1px] border-transparent ${
       isFavorite
         ? "bg-black"
         : "bg-transparent border-4 border-red-100 px-[5px] hover:bg-white/50"
     }`}
     onClick={() => setIsFavorite(!isFavorite)}
   >
     {isFavorite ? "❤️" : "♡"}
   </button>
 );
}

export default memo(FavoriteButton)