import './index.css'

const EventItem = props => {
  const {eventDetails, getRegistrationStatus, isActive} = props
  const {id, imageUrl, name, location} = eventDetails

  const onClickRegistrationStatus = () => {
    getRegistrationStatus(id)
  }

  return (
    <li className="event-item-container">
      <button
        type="button"
        className={`${isActive ? 'active-event-button' : 'event-button'}`}
        onClick={onClickRegistrationStatus}
      >
        <img src={imageUrl} alt="event" className="event-img" />
      </button>
      <p className="event-name">{name}</p>
      <p className="event-location">{location}</p>
    </li>
  )
}

export default EventItem
