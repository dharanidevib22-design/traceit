import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Profile() {
  const { user, updateUser } = useAuth()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  })

  useEffect(() => {
    if (user) {
      reset({
        name: user.name || '',
        email: user.email || '',
      })
    }
  }, [user, reset])

  if (!user) {
    return (
      <main>
        <h1>Profile</h1>
        <p>Please log in to view your profile.</p>
        <Link to="/login">Go to Login</Link>
      </main>
    )
  }

  function onSubmit(data) {
    updateUser({
      name: data.name,
      email: data.email.trim().toLowerCase(),
    })
    alert('Profile updated.')
  }

  return (
    <main>
      <h1>Your Profile</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label>
          Name
          <input
            {...register('name', { required: 'Name is required' })}
          />
        </label>
        {errors.name && <p>{errors.name.message}</p>}

        <label>
          Email
          <input
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
        </label>
        {errors.email && <p>{errors.email.message}</p>}

        <button type="submit">Save profile</button>
      </form>
    </main>
  )
}

export default Profile