import React from 'react'
import { useRouter } from "next/navigation";
import FilmPage from '../newpage/FilmPage';
import films from '@/app/data/films.json'

function Films() {
  return (
    <div>
      <FilmPage projects={films}/>
    </div>
  )
}

export default Films
