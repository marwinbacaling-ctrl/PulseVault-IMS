import { Badge, Box, Button, Flex, HStack, Text } from '@chakra-ui/react'
import { BiLogOut, BiShieldQuarter } from 'react-icons/bi'
import { useLocation, useNavigate } from 'react-router-dom'
import { signOutUser } from '@/utils/supabaseRest'

const NAV_ITEMS = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Employees', path: '/employees' },
    { label: 'Users', path: '/users' },
]

export default function Header() {
    const navigate = useNavigate()
    const { pathname } = useLocation()

    const handleLogout = async () => {
        await signOutUser()
        navigate('/login', { replace: true })
    }

    return (
        <Box
            as='header'
            w='100%'
            h='3.75rem'
            bg='#0F172A'
            borderBottom='1px solid'
            borderColor='#1E293B'
            boxShadow='0 4px 20px -4px rgba(2, 6, 23, 0.45)'
            position='sticky'
            top='0'
            zIndex='20'
            px={{ base: 4, md: 6 }}
        >
            <Flex justify='space-between' align='center' maxW='1280px' mx='auto' h='100%'>
                <HStack gap={{ base: 4, md: 8 }} h='100%'>
                    <HStack gap={2} cursor='pointer' onClick={() => navigate('/dashboard')}>
                        <Flex
                            w='2rem'
                            h='2rem'
                            align='center'
                            justify='center'
                            borderRadius='lg'
                            bg='#2563EB'
                            color='white'
                            boxShadow='0 0 14px rgba(37, 99, 235, 0.45)'
                        >
                            <BiShieldQuarter size={18} />
                        </Flex>
                        <Text fontWeight='800' fontSize='0.95rem' color='#F8FAFC' letterSpacing='-0.01em'>
                            PulseVault
                        </Text>
                        <Badge
                            display={{ base: 'none', sm: 'inline-flex' }}
                            bg='#1E293B'
                            color='#93C5FD'
                            border='1px solid'
                            borderColor='#334155'
                            size='xs'
                            borderRadius='full'
                            px={2}
                        >
                            IMS
                        </Badge>
                    </HStack>

                    <Flex h='100%' align='center' gap={{ base: 2, md: 5 }}>
                        {NAV_ITEMS.map((item) => {
                            const isActive = pathname === item.path
                            return (
                                <Button
                                    key={item.path}
                                    size='sm'
                                    variant='plain'
                                    h='100%'
                                    px={2}
                                    borderRadius='0'
                                    color={isActive ? '#60A5FA' : '#94A3B8'}
                                    fontWeight={isActive ? '700' : '500'}
                                    onClick={() => navigate(item.path)}
                                    position='relative'
                                    _after={{
                                        content: '""',
                                        position: 'absolute',
                                        left: 0,
                                        bottom: 0,
                                        w: '100%',
                                        h: '2.5px',
                                        bg: '#3B82F6',
                                        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                                        transformOrigin: 'left',
                                        transition: 'transform 0.2s ease-in-out',
                                    }}
                                    _hover={{
                                        color: '#F8FAFC',
                                        _after: { transform: 'scaleX(1)' },
                                    }}
                                >
                                    {item.label}
                                </Button>
                            )
                        })}
                    </Flex>
                </HStack>

                <Button
                    size='sm'
                    variant='outline'
                    borderColor='#334155'
                    color='#FCA5A5'
                    bg='rgba(2, 6, 23, 0.55)'
                    _hover={{ bg: 'rgba(239, 68, 68, 0.16)', borderColor: '#F87171' }}
                    onClick={handleLogout}
                >
                    Log out <BiLogOut />
                </Button>
            </Flex>
        </Box>
    )
}