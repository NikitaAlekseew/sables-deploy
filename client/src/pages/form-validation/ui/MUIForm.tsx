import { yupResolver } from "@hookform/resolvers/yup";
import { Container, Box, Typography, Stack, TextField, FormControlLabel, Checkbox, Button } from "@mui/material";
import type { JSX } from "react";
import { useForm } from "react-hook-form";

import * as yup from 'yup'


const schema = yup.object({
    name: yup
      .string()
      .required("Имя обязательно")
      .min(2, "Минимум 2 символа")
      .max(50, "Максимум 50 символов"),
    email: yup
      .string()
      .required("Email обязателен")
      .email("Неверный формат email"),
    password: yup
      .string()
      .required("Пароль обязателен")
      .min(6, "Минимум 6 символов")
      .matches(/[a-z]/, "Минимум 1 строчная буква")
      .matches(/[A-Z]/, "Минимум 1 заглавная буква")
      .matches(/[0-9]/, "Минимум 1 цифра")
      .matches(/[@$!%*?&#]/, "Минимум 1 спецсимвол"),
    confirmPassword: yup
      .string()
      .required("Подтвердите пароль")
      .oneOf([yup.ref("password")], "Пароли должны совпадать"),
    phone: yup
      .string()
      .required("Телефон обязателен")
      .matches(/^\+7\d{10}$/, "Формат: +7XXXXXXXXXX"),
    age: yup
      .number()
      .typeError("Возраст должен быть числом")
      .required("Возраст обязателен")
      .min(18, "Минимум 18 лет")
      .max(100, "Максимум 100 лет"),
    website: yup
      .string()
      .url("Некорректный URL")
      .nullable()
      .notRequired()
      .defined(),
    birthDate: yup
      .string()
      .required("Дата рождения обязательна")
      .test("is-valid-date", "Дата не может быть в будущем", (value) => {
        return value ? new Date(value) <= new Date() : false;
      }),
    terms: yup
      .boolean()
      .oneOf([true], "Необходимо принять условия")
      .notRequired()
      .defined(),
  });


  type FormData = yup.InferType<typeof schema>


function MuiForm(): JSX.Element {

    const {register, handleSubmit, reset, formState: {errors, isSubmitting}} = useForm<FormData>({resolver: yupResolver(schema), mode:'onChange'})

    const onSubmit = (data: FormData) => {
        console.log('Форма отправлена на сервер', data);
        reset();
      };

    return (
        <Container maxWidth="sm">
        <Box mt={5}
        p={4}
        borderRadius={2}
        boxShadow={4}
        bgcolor="background.paper" 
        >
          <Typography variant="h5" gutterBottom color="black">
            Расширенная форма регистрации
          </Typography>
          <form onSubmit={handleSubmit(onSubmit)} >
            <Stack spacing={2}>
              <TextField
                label="Имя"
                {...register("name")}
                error={!!errors.name}
                helperText={errors.name?.message}
              />
  
              <TextField
                label="Email"
                type="email"
                {...register("email")}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
  
              <TextField
                label="Пароль"
                {...register("password")}
                error={!!errors.password}
                helperText={errors.password?.message}
              />
  
              <TextField
                label="Подтвердите пароль"

                {...register("confirmPassword")}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
              />
  
              <TextField
                label="Телефон"
                placeholder="+7XXXXXXXXXX"
                {...register("phone")}
                error={!!errors.phone}
                helperText={errors.phone?.message}
              />
  
              <TextField
                label="Возраст"
                type="number"
                {...register("age")}
                error={!!errors.age}
                helperText={errors.age?.message}
              />
  
              <TextField
                label="Сайт (опционально)"
                {...register("website")}
                error={!!errors.website}
                helperText={errors.website?.message}
              />
  
              <TextField
                label="Дата рождения"
                type="date"
                {...register("birthDate")}
                error={!!errors.birthDate}
                helperText={errors.birthDate?.message}
                InputLabelProps={{ shrink: true }}
              />
  
              <FormControlLabel
               
                control={<Checkbox {...register("terms")} color="primary"/>}
                label={<Typography color="black" >
                Я принимаю условия соглашения
              </Typography>}
              />
              {errors.terms && (
                <Typography color="error" variant="body2" >
                  {errors.terms.message}
                </Typography>
              )}
  
              <Button
                type="submit"
                variant="contained"
                disabled={isSubmitting}
              >
                Зарегистрироваться
              </Button>
            </Stack>
          </form>
        </Box>
      </Container>
    );
}

export default MuiForm;
