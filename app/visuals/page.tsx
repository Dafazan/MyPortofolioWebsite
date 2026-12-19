import React from 'react'
import { useRouter } from "next/navigation";
import FilmPage from '../newpage/FilmPage';
import vis from '@/app/data/visual.json'

function Visuals() {
  return (
    <div>
      <FilmPage projects={vis}/>
    </div>
  )
}

export default Visuals
