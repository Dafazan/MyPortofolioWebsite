import React from 'react'
import { useRouter } from "next/navigation";
import FilmPage from '../newpage/FilmPage';
import web from '@/app/data/web.json'

function Sites() {
  return (
    <div>
      <FilmPage projects={web}/>
    </div>
  )
}

export default Sites
