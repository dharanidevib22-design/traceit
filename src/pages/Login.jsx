import {useForm} from 'react-hook-form'
import { useAuth } from "../context/AuthContext"

//const { setUser } = useAuth()

function Login()
{
const { setUser } = useAuth()

const {
    register,
    handleSubmit,
    formState:{errors},
} = useForm()

function onSubmit(data) {
    setUser({ email: data.email })
    alert(`Logged in as ${data.email}`)
  }

//function handleSubmit(event) {
  //event.preventDefault()

  //const formData = new FormData(event.currentTarget)
  //const email = formData.get('email')

  //setUser({ email })
  //alert(`Logged in as ${email}`)
//}

    return(
        <main>
            <h1>Login in to TraceIt</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
            
                <label>
                    Email
                    <input type="email"{...register('email', { required: 'Email is required' })}/>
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
        <button type="submit">Login</button> 
     </form>
    </main>
    )
}


export default Login