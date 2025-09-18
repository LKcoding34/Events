import './index.css'

const ActiveEventRegistrationDetails = props => {
  const {registrationStatus} = props

  const noActiveEvent = () => (
    <p className="not-Active-event-view-heading">
      Click on an event, to view its registration details
    </p>
  )

  const yetToRegister = () => (
    <>
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
        alt="yet to register"
        className="register-image"
      />
      <p className="register-description">
        A live performance brings so much to your relationship with dance.
        Seeing dance live can often make you fall totally in love with this
        beautiful art form.
      </p>
      <button type="button" className="register-button">
        Register Here
      </button>
    </>
  )

  const registered = () => (
    <>
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
        alt="registered"
        className="registered-image"
      />
      <h1 className="registered-description">
        You have already registered for the event
      </h1>
    </>
  )

  const registrationsClosed = () => (
    <>
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
        alt="registrations closed"
        className="registrations-closed-image"
      />
      <h1 className="registrations-closed-heading">
        Registrations Are Closed Now!
      </h1>
      <p className="registrations-closed-description">
        Stay tuned. We will reopen
        <br /> the registrations soon!
      </p>
    </>
  )

  const renderView = () => {
    switch (registrationStatus) {
      case 'YET_TO_REGISTER':
        return yetToRegister()
      case 'REGISTERED':
        return registered()
      case 'REGISTRATIONS_CLOSED':
        return registrationsClosed()
      default:
        return noActiveEvent()
    }
  }
  return <div className="active-event-container">{renderView()}</div>
}

export default ActiveEventRegistrationDetails
