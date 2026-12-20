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
            bg='white'
            borderBottom='1px solid'
            borderColor='green.100'
            boxShadow='0 4px 20px -4px rgba(22, 163, 74, 0.12)'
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
                            bg='green.600'
                            color='white'
                            boxShadow='0 0 12px rgba(22, 163, 74, 0.35)'
                        >
                            <BiShieldQuarter size={18} />
                        </Flex>
                        <Text fontWeight='700' fontSize='0.95rem' color='slate.900' letterSpacing='-0.01em'>
                            Staff Vault
                        </Text>
                        <Badge
                            display={{ base: 'none', sm: 'inline-flex' }}
                            colorPalette='green'
                            variant='subtle'
                            size='xs'
                            borderRadius='full'
                            px={2}
                        >
                            EMS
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
                                    color={isActive ? 'green.700' : 'gray.600'}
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
                                        bg: 'green.600',
                                        transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                                        transformOrigin: 'left',
                                        transition: 'transform 0.2s ease-in-out',
                                    }}
                                    _hover={{
                                        color: 'green.700',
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
                    borderColor='red.200'
                    color='red.600'
                    bg='red.50'
                    _hover={{ bg: 'red.100', borderColor: 'red.300' }}
                    onClick={handleLogout}
                >
                    Log out <BiLogOut />
                </Button>
            </Flex>
        </Box>
    )
}