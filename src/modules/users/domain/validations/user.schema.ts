import { object, string } from 'yup'

export const userSchema = object({
  name: string().required('Nome e obrigatorio'),
  email: string().email('E-mail invalido').required('E-mail e obrigatorio'),
  password: string()
    .min(6, 'Minimo 6 caracteres')
    .required('Senha e obrigatoria'),
})

export const userEditSchema = object({
  name: string().required('Nome e obrigatorio'),
  email: string().email('E-mail invalido').required('E-mail e obrigatorio'),
  password: string()
    .transform((value) => (value === '' ? undefined : value))
    .min(6, 'Minimo 6 caracteres')
    .optional(),
})
