import { Badge, Box, Flex, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { LuLock, LuShieldCheck } from 'react-icons/lu'
import LoginForm from '@/components/Authentication/LoginForm'

const emeraldPulse = keyframes`
  0%, 100% {
    box-shadow: 0 20px 45px -12px rgba(22, 163, 74, 0.18), 0 0 0 1px rgba(34, 197, 94, 0.35);
  }
  50% {
    box-shadow: 0 24px 55px -10px rgba(22, 163, 74, 0.32), 0 0 0 1.5px rgba(22, 163, 74, 0.75);
  }
`

export default function Login() {
    return (
        <Flex
            w='100%'
            minH='100dvh'
            align='center'
            justify='center'
            position='relative'
            overflow='hidden'
            bg='linear-gradient(135deg, #f0fdf4 0%, #ffffff 48%, #ecfdf5 100%)'
            px='1rem'
            py='2rem'
        >
            <Box
                position='absolute'
                top='-120px'
                right='-120px'
                w='340px'
                h='340px'
                borderRadius='full'
                bg='radial-gradient(circle, rgba(34, 197, 94, 0.16) 0%, rgba(255, 255, 255, 0) 70%)'
                pointerEvents='none'
            />
            <Box
                position='absolute'
                bottom='-140px'
                left='-120px'
                w='380px'
                h='380px'
                borderRadius='full'
                bg='radial-gradient(circle, rgba(16, 185, 129, 0.14) 0%, rgba(255, 255, 255, 0) 70%)'
                pointerEvents='none'
            />

            <Stack w='100%' maxW='440px' gap={5} zIndex={1}>
                <Stack align='center' textAlign='center' gap={2}>
                    <Flex
                        w='52px'
                        h='52px'
                        borderRadius='2xl'
                        bg='green.600'
                        color='white'
                        align='center'
                        justify='center'
                        boxShadow='0 10px 24px -6px rgba(22, 163, 74, 0.45)'
                    >
                        <LuShieldCheck size={28} />
                    </Flex>

                    <HStack gap={2} justify='center'>
                        <Heading size='xl' fontWeight='800' color='gray.900' letterSpacing='-0.02em'>
                            Staff Vault
                        </Heading>
                        <Badge
                            bg='green.900'
                            color='green.200'
                            borderRadius='full'
                            px={2.5}
                            py={0.5}
                            fontSize='0.7rem'
                            fontWeight='700'
                            letterSpacing='0.06em'
                        >
                            EMS
                        </Badge>
                    </HStack>

                    <Text fontSize='0.875rem' color='gray.600' maxW='340px'>
                        Secure Employee Management & Encrypted Directory Portal
                    </Text>
                </Stack>

                <Box
                    bg='white'
                    borderRadius='2xl'
                    p={{ base: 5, sm: 7 }}
                    animation={`${emeraldPulse} 4.5s ease-in-out infinite`}
                    css={{
                        '& label': {
                            color: '#1f2937',
                            fontWeight: '600',
                        },
                        '& input': {
                            backgroundColor: '#ffffff',
                            color: '#111827',
                            borderColor: '#bbf7d0',
                        },
                        '& input:focus': {
                            borderColor: '#16a34a',
                            boxShadow: '0 0 0 1px #16a34a',
                        },
                    }}
                >
                    <LoginForm />
                </Box>

                <HStack justify='center' gap={1.5} color='green.800' fontSize='0.75rem' fontWeight='500'>
                    <LuLock size={13} />
                    <Text>Protected by Supabase Auth, RBAC & Field-Level Encryption</Text>
                </HStack>
            </Stack>
        </Flex>
    )
}