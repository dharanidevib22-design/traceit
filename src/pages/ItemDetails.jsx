import { useForm } from 'react-hook-form'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useReports } from '../context/ReportsContext'

function ItemDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const { reports, addClaim } = useReports()

  const report = reports.find((item) => item.id === id)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  if (!report) {
    return (
      <main>
        <h1>Report not found</h1>
        <p>This report may have been removed or the page was refreshed.</p>
        <Link to="/discover">Back to Discover</Link>
      </main>
    )
  }

  const isOwner = user?.id === report.ownerId

  function onSubmit(data) {
    addClaim(
      report.id,
      user.id,
      user.name || user.email,
      data.message
    )
    reset()
    alert('Your claim request has been submitted.')
  }

  return (
    <main>
      <h1>{report.name}</h1>
      <p><strong>Report type:</strong> {report.type}</p>
      <p><strong>Category:</strong> {report.category}</p>
      <p><strong>Location:</strong> {report.location}</p>
      <p><strong>Date:</strong> {report.date}</p>
      <p><strong>Description:</strong> {report.description}</p>
      <p><strong>Status:</strong> {report.status}</p>
      <p><strong>Reported by:</strong> {report.ownerName}</p>

      {report.type === 'Found' && !isOwner && user && (
        <section>
          <h2>Request this item</h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            <label>
              Tell the owner how you can identify the item
              <textarea
                {...register('message', {
                  required: 'Please add a message',
                  minLength: {
                    value: 10,
                    message: 'Please write at least 10 characters',
                  },
                })}
              />
            </label>

            {errors.message && <p>{errors.message.message}</p>}

            <button type="submit">Submit claim request</button>
          </form>
        </section>
      )}

      {isOwner && <p>You can’t claim your own report.</p>}

      {report.type === 'Lost' && (
        <p>Claim requests are available for found items.</p>
      )}

      {!user && report.type === 'Found' && (
        <p>
          <Link to="/login">Log in</Link> to request a claim.
        </p>
      )}

      <Link to="/discover">Back to Discover</Link>
    </main>
  )
}

export default ItemDetails