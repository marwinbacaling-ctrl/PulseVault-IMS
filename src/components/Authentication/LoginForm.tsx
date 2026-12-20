import { useState, type FormEvent } from 'react'
import { Box, Button, Field, Heading, IconButton, Input, Stack, Text } from '@chakra-ui/react'
import { LuEye, LuEyeOff } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'
import { signInWithEmail } from '@/utils/supabaseRest'

type LoginValues = { email: string; password: string }

const LOGIN_FIELDS: { name: keyof LoginValues; label: string; type: string; placeholder: string; autoComplete: string }[] = [
    { name: 'email', label: 'Email', type: 'email', placeholder: 'name@company.com', autoComplete: 'email' },
    { name: 'password', label: 'Password', type: 'password', placeholder: 'Enter your password', autoComplete: 'current-password' },
]

export default function LoginForm() {
    const navigate = useNavigate()
    const [values, setValues] = useState<LoginValues>({ email: '', password: '' })
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (name: keyof LoginValues, value: string) => {
        if (error) setError('')
        setValues((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        if (!values.email.trim() || !values.password) {
            setError('Please enter your email and password.')
            return
        }
        setLoading(true)
        const result = await signInWithEmail(values.email.trim(), values.password)
        setLoading(false)
        if (!result.ok) {
            setError(result.error || 'Sign in failed.')
            return
        }
        navigate('/dashboard', { replace: true })
    }

    return (
        <Box as='form' onSubmit={handleSubmit} w='100%' bg='transparent'>
            <Stack gap='1.25rem'>
                <Stack gap='0.25rem'>
                    <Heading fontSize={{ base: '1.375rem', md: '1.5rem' }} fontWeight='700' color='gray.900' lineHeight='1.3'>
                        Sign in
                    </Heading>
                    <Text fontSize='0.875rem' color='gray.600'>
                        Enter your credentials to access Staff Vault
                    </Text>
                </Stack>

                <Stack gap='1rem'>
                    {LOGIN_FIELDS.map((field) => {
                        const isPassword = field.name === 'password'
                        const inputType = isPassword && showPassword ? 'text' : field.type
                        return (
                            <Field.Root key={field.name} required>
                                <Field.Label fontSize='0.875rem' fontWeight='600' color='gray.800'>
                                    {field.label}
                                </Field.Label>
                                <Box position='relative' w='100%'>
                                    <Input
                                        type={inputType}
                                        value={values[field.name]}
                                        onChange={(e) => handleChange(field.name, e.target.value)}
                                        placeholder={field.placeholder}
                                        autoComplete={field.autoComplete}
                                        h='2.75rem'
                                        fontSize='0.9375rem'
                                        bg='white'
                                        color='gray.900'
                                        borderColor='green.200'
                                        _placeholder={{ color: 'gray.400' }}
                                        _hover={{ borderColor: 'green.400' }}
                                        _focus={{ borderColor: 'green.600', boxShadow: '0 0 0 1px #16a34a' }}
                                        pr={isPassword ? '2.75rem' : '0.875rem'}
                                    />
                                    {isPassword && (
                                        <IconButton
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            variant='ghost'
                                            color='gray.600'
                                            _hover={{ bg: 'green.50', color: 'green.700' }}
                                            size='sm'
                                            position='absolute'
                                            right='0.25rem'
                                            top='50%'
                                            transform='translateY(-50%)'
                                            onClick={() => setShowPassword((prev) => !prev)}
                                        >
                                            {showPassword ? <LuEyeOff /> : <LuEye />}
                                        </IconButton>
                                    )}
                                </Box>
                            </Field.Root>
                        )
                    })}
                </Stack>

                {error && (
                    <Box bg='red.50' borderWidth='1px' borderColor='red.200' borderRadius='md' px={3} py={2}>
                        <Text fontSize='0.8125rem' color='red.700' fontWeight='500'>
                            {error}
                        </Text>
                    </Box>
                )}

                <Button
                    type='submit'
                    loading={loading}
                    w='100%'
                    h='2.75rem'
                    bg='green.600'
                    color='white'
                    fontSize='0.9375rem'
                    fontWeight='600'
                    _hover={{ bg: 'green.700' }}
                    _active={{ bg: 'green.800' }}
                >
                    Sign in
                </Button>
            </Stack>
        </Box>
    )
}