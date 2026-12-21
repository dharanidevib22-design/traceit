import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import { useReports } from '../context/ReportsContext'

function ReportItem() {
  const { user } = useAuth()
  const { addReport } = useReports()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  function onSubmit(data) {
  if (!user) {
    alert('Please register or log in before submitting a report.')
    return
  }

  addReport({
    ...data,
    ownerId: user.id,
    ownerName: user.name || user.email,
  })

  alert('Your report has been submitted.')
}

  return (
    <main>
      <h1>Report an Item</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label>
          Report type
          <select {...register('type', { required: 'Choose lost or found' })}>
            <option value="">Choose one</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>
        </label>
        {errors.type && <p>{errors.type.message}</p>}

        <label>
          Item name
          <input {...register('name', { required: 'Item name is required' })} />
        </label>
        {errors.name && <p>{errors.name.message}</p>}

        <label>
          Category
          <select
            {...register('category', { required: 'Choose a category' })}
          >
            <option value="">Choose a category</option>
            <option value="Electronics">Electronics</option>
            <option value="Bags">Bags</option>
            <option value="Keys">Keys</option>
            <option value="Documents">Documents</option>
            <option value="Other">Other</option>
          </select>
        </label>
        {errors.category && <p>{errors.category.message}</p>}

        <label>
          Location
          <input
            {...register('location', { required: 'Location is required' })}
          />
        </label>
        {errors.location && <p>{errors.location.message}</p>}

        <label>
          Date
          <input
            type="date"
            {...register('date', { required: 'Date is required' })}
          />
        </label>
        {errors.date && <p>{errors.date.message}</p>}

        <label>
          Description
          <textarea
            {...register('description', {
              required: 'Description is required',
              minLength: {
                value: 10,
                message: 'Please enter at least 10 characters',
              },
            })}
          />
        </label>
        {errors.description && <p>{errors.description.message}</p>}

        <button type="submit">Submit report</button>
      </form>
      <p><Link to="/discover">View reports in Discover</Link></p>
    </main>
  )
}

export default ReportItem