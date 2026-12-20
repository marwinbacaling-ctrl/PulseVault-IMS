import { useState, type FormEvent } from 'react'
import { Box, Button, Field, Heading, IconButton, Input, Stack, Text } from '@chakra-ui/react'
import { LuEye, LuEyeOff } from 'react-icons/lu'
import { useNavigate } from 'react-router-dom'
import { signInWithEmail } from '@/utils/supabaseRest'

type LoginValues = { email: string; password: string }

const LOGIN_FIELDS: { name: keyof LoginValues; label: string; type: string; placeholder: string; autoComplete: string }[] = [
    { name: 'email', label: 'Email', type: 'email', placeholder: 'pulsevault.admin@gmail.com', autoComplete: 'email' },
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
                <Stack gap='0.35rem'>
                    <Text
                        fontSize='0.7rem'
                        fontWeight='700'
                        letterSpacing='0.1em'
                        textTransform='uppercase'
                        color='#2563EB'
                    >
                        Operator Access
                    </Text>
                    <Heading fontSize={{ base: '1.375rem', md: '1.5rem' }} fontWeight='700' color='#0F172A' lineHeight='1.25'>
                        Sign in
                    </Heading>
                    <Text fontSize='0.875rem' color='#475569'>
                        Enter your credentials to access PulseVault IMS
                    </Text>
                </Stack>

                <Stack gap='1rem'>
                    {LOGIN_FIELDS.map((field) => {
                        const isPassword = field.name === 'password'
                        const inputType = isPassword && showPassword ? 'text' : field.type
                        return (
                            <Field.Root key={field.name} required>
                                <Field.Label fontSize='0.8125rem' fontWeight='600' color='#0F172A'>
                                    {field.label}
                                </Field.Label>
                                <Box position='relative' w='100%'>
                                    <Input
                                        type={inputType}
                                        value={values[field.name]}
                                        onChange={(e) => handleChange(field.name, e.target.value)}
                                        placeholder={field.placeholder}
                                        autoComplete={field.autoComplete}
                                        h='2.875rem'
                                        borderRadius='lg'
                                        fontSize='0.9375rem'
                                        bg='#F8FAFC'
                                        color='#0F172A'
                                        borderColor='#CBD5E1'
                                        _placeholder={{ color: '#94A3B8' }}
                                        _hover={{ borderColor: '#2563EB', bg: 'white' }}
                                        _focus={{
                                            bg: 'white',
                                            borderColor: '#2563EB',
                                            boxShadow: '0 0 0 3px rgba(37, 99, 235, 0.16)',
                                        }}
                                        pr={isPassword ? '2.75rem' : '0.875rem'}
                                    />
                                    {isPassword && (
                                        <IconButton
                                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                                            variant='ghost'
                                            color='#475569'
                                            borderRadius='md'
                                            _hover={{ bg: '#EFF6FF', color: '#2563EB' }}
                                            size='sm'
                                            position='absolute'
                                            right='0.3rem'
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
                    <Box
                        bg='#FEF2F2'
                        borderWidth='1px'
                        borderColor='#FECACA'
                        borderRadius='lg'
                        px={3.5}
                        py={2.5}
                    >
                        <Text fontSize='0.8125rem' color='#B91C1C' fontWeight='500'>
                            {error}
                        </Text>
                    </Box>
                )}

                <Button
                    type='submit'
                    loading={loading}
                    w='100%'
                    h='2.875rem'
                    borderRadius='lg'
                    bg='linear-gradient(135deg, #0F172A 0%, #2563EB 100%)'
                    color='white'
                    fontSize='0.9375rem'
                    fontWeight='600'
                    boxShadow='0 8px 20px -6px rgba(37, 99, 235, 0.55)'
                    _hover={{
                        bg: 'linear-gradient(135deg, #1E293B 0%, #1D4ED8 100%)',
                    }}
                    _active={{
                        bg: '#0F172A',
                    }}
                >
                    Sign in
                </Button>
            </Stack>
        </Box>
    )
}