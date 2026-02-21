import Image from "next/image"
import Link from "next/link"

interface Props {
    title: string,
    image: string
}

const EventCard = ({image, title, location, slug, date, time}: Props) => {
  return (
    <Link href={`/events/${slug}`} id="event-card">
        <Image src={image} width={410} height={300} className="poster" alt={title}/>
        <div className="flex flex-row gap-2">
            <Image src="/icons/pin.svg" width={14} height={14} alt="pin icon"/>
            <p>{location}</p>
        </div>

        <p className="title">{title}</p>

        <div className="datetime">
            <div className="">
                <Image src="/icons/calendar.svg" width={14} height={14} alt="calendar icon"/>
                <p>{date}</p>
            </div>
            <div className="">
                <Image src="/icons/clock.svg" width={14} height={14} alt="time icon"/>
                <p>{time}</p>
            </div>
        </div>
    </Link>
  )
}

export default EventCard