import { useState } from 'react'

export function NavContent() {
  const [searchTerm, setSearchTerm] = useState('')

  console.log(searchTerm)

  return (
    <header className="bg-black w-[1857px] h-[72px] flex justify-around items-center">
      <img src="public/KinoPoickLogo.png" alt="KinoPoickLogo" />
      <input type="search"  placeholder="Search..." className="border border-white/15 px-2 py-1 rounded outline-0 text-white"  value={searchTerm} onChange={e => {
        setSearchTerm(e.target.value)
      }}/>
    </header>
  );
}
