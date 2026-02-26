import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup'
import MuiForm from './MUIForm';
import { useAppDispatch } from '@/app/store';
import { registerThunk } from '@/features/auth';
import { useNavigate } from 'react-router';


const shemaValidation = yup.object({
    name: yup.string().required('Поле обязательно'),
    email: yup.string().email('Введите корректный email').required(),
    password: yup.string().required(),
    confirmPassword: yup.string().required(),
})

type FormData = yup.InferType<typeof shemaValidation>

function FormValidationPage() {
    const navigate = useNavigate()

    const dispatch = useAppDispatch()

    const {register, handleSubmit, formState: { errors }} = useForm<FormData>({
        mode: 'onSubmit',
        resolver: yupResolver(shemaValidation)
    })


    const onSubmit = async (data: FormData) => {
        console.log('Submit Form', data)

        try {
            await dispatch(
                registerThunk(
                    {
                        login: data.name,
                        email: data.email,
                        password: data.password,
                    }
                )
            ).unwrap()

            navigate('/')
        } catch (error) {
            console.log('error', error)
        }
       
        
    }

    return (
        <>
            <h1>Простая форма валидации</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
                <input type="text" {...register('name')} placeholder='Имя пользователя'/>
                <p>{errors.name?.message}</p>
                <input type="text" {...register('email')} placeholder='Email'/>
                <p>{errors.email?.message}</p>
                <input type="text" {...register('password')} placeholder='Password' />
                <p>{errors.password?.message}</p>
                <input type="text" {...register('confirmPassword')} placeholder='confirmPassword'/>
                <p>{errors.confirmPassword?.message}</p>
                <input type='submit' value={'Отправить'}/>
            </form>

            <MuiForm />
        </>  
    );
}

export default FormValidationPage;
