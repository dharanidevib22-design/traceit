import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Register() {
  const { setUser } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  function onSubmit(data) {
    setUser({
      name: data.name,
      email: data.email,
    })

    alert(`Registered as ${data.email}`)
  }

  return (
    <main>
      <h1>Register for TraceIt</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <label>
          Name
          <input
            type="text"
            {...register('name', { required: 'Name is required' })}
          />
        </label><br/><br/>
        {errors.name && <p>{errors.name.message}</p>}

        <label>
          Email
          <input
            type="email"
            {...register('email', { required: 'Email is required' })}
          />
        </label><br/><br/>
        {errors.email && <p>{errors.email.message}</p>}

        <label>
          Password
          <input
            type="password"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters',
              },
            })}
          />
        </label><br/><br/>
        {errors.password && <p>{errors.password.message}</p>}

        <button type="submit">Register</button>
      </form>
      <p>
  After registering, <Link to="/report">continue to report an item</Link>.
</p>
    </main>
  )
}

export default Register