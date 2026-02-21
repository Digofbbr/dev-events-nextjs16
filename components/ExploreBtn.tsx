'use client'
import Image from 'next/image'

const ExploreBtn = () => {

  const goToEvents = () => {

  }

  return (
    <button type='button' id="explore-btn" className='mt-7 mx-auto' onClick={() => goToEvents()}>
        <a href="#events">Explore Events</a>
        <Image src="/icons/arrow-down.svg" width={24} height={24} alt="arrow-down" />
    </button>
  )
}

export default ExploreBtn