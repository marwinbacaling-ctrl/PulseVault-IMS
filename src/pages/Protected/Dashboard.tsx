import { useEffect, useState } from 'react'
import {
    Badge,
    Box,
    Button,
    Flex,
    Grid,
    Heading,
    HStack,
    SimpleGrid,
    Stack,
    Text,
} from '@chakra-ui/react'
import {
    BiCheckShield,
    BiGroup,
    BiLockAlt,
    BiPlus,
    BiRightArrowAlt,
    BiUserCheck,
    BiUserPlus,
} from 'react-icons/bi'
import { useNavigate } from 'react-router-dom'

interface EmployeeRow {
    id: string
    department?: string
    position?: string
    full_name?: string
    first_name?: string
    last_name?: string
}

interface UserRow {
    id: string
    email?: string
    is_admin?: boolean
}

async function fetchTableRows<T>(table: string): Promise<T[]> {
    const baseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '')
    const apiKey =
        (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ??
        (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)
    if (!baseUrl || !apiKey) {
        throw new Error('Missing Supabase env variables')
    }

    const res = await fetch(`${baseUrl}/rest/v1/${encodeURIComponent(table)}?select=*`, {
        headers: {
            apikey: apiKey,
            Authorization: `Bearer ${apiKey}`,
        },
    })

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
    }

    return (await res.json()) as T[]
}

export default function Dashboard() {
    const navigate = useNavigate()
    const [employees, setEmployees] = useState<EmployeeRow[]>([])
    const [users, setUsers] = useState<UserRow[]>([])
    const [loading, setLoading] = useState(true)
    const [offlineMode, setOfflineMode] = useState(false)

    useEffect(() => {
        let active = true

        async function loadMetrics() {
            setLoading(true)
            try {
                const [empRows, usrRows] = await Promise.all([
                    fetchTableRows<EmployeeRow>('ems-employees'),
                    fetchTableRows<UserRow>('ems-users'),
                ])

                if (!active) return
                setEmployees(empRows)
                setUsers(usrRows)
                setOfflineMode(false)
            } catch {
                if (active) setOfflineMode(true)
            } finally {
                if (active) setLoading(false)
            }
        }

        loadMetrics()
        return () => {
            active = false
        }
    }, [])

    const totalEmployees = employees.length
    const totalUsers = users.length
    const adminCount = users.filter((u) => u.is_admin).length
    const uniqueDepartments = new Set(
        employees.map((e) => (e.department ?? '').trim()).filter(Boolean)
    ).size

    const stats = [
        {
            label: 'Total Employees',
            value: loading ? '...' : totalEmployees,
            subtext: `${uniqueDepartments} active department${uniqueDepartments === 1 ? '' : 's'}`,
            icon: <BiGroup size={20} />,
        },
        {
            label: 'System Accounts',
            value: loading ? '...' : totalUsers,
            subtext: `${adminCount} administrator${adminCount === 1 ? '' : 's'}`,
            icon: <BiUserCheck size={20} />,
        },
        {
            label: 'Phone Encryption',
            value: 'AES / XOR',
            subtext: 'Client-side key protection active',
            icon: <BiLockAlt size={20} />,
        },
        {
            label: 'Access Control',
            value: 'RBAC + RLS',
            subtext: 'Supabase row-level policies enabled',
            icon: <BiCheckShield size={20} />,
        },
    ]

    return (
        <Box minH='calc(100dvh - 3.75rem)' bg='#020617' px={{ base: 4, md: 6 }} py={{ base: 5, md: 7 }}>
            <Stack maxW='1280px' mx='auto' gap={5}>
                <Flex
                    direction={{ base: 'column', lg: 'row' }}
                    justify='space-between'
                    align={{ base: 'flex-start', lg: 'center' }}
                    gap={4}
                    bg='linear-gradient(135deg, #0F172A 0%, #172554 100%)'
                    border='1px solid'
                    borderColor='#1E3A8A'
                    borderRadius='xl'
                    p={{ base: 5, md: 6 }}
                >
                    <Stack gap={1.5}>
                        <HStack gap={2} flexWrap='wrap'>
                            <Badge bg='#2563EB' color='white' borderRadius='sm' px={2.5} py={0.5}>
                                PulseVault IMS
                            </Badge>
                            <Badge
                                bg={offlineMode ? 'rgba(245, 158, 11, 0.16)' : 'rgba(59, 130, 246, 0.2)'}
                                color={offlineMode ? '#FCD34D' : '#93C5FD'}
                                border='1px solid'
                                borderColor={offlineMode ? 'rgba(245, 158, 11, 0.4)' : 'rgba(59, 130, 246, 0.4)'}
                                borderRadius='sm'
                                px={2.5}
                                py={0.5}
                            >
                                {offlineMode ? 'Local Preview Mode' : 'Supabase Connected'}
                            </Badge>
                        </HStack>
                        <Heading fontSize={{ base: '1.35rem', md: '1.75rem' }} fontWeight='800' color='#F8FAFC' letterSpacing='-0.02em'>
                            Operations &amp; Security Dashboard
                        </Heading>
                        <Text fontSize='0.875rem' color='#94A3B8'>
                            Manage encrypted employee records, system user roles, and access governance.
                        </Text>
                    </Stack>

                    <HStack gap={3} flexWrap='wrap'>
                        <Button
                            size='sm'
                            bg='#2563EB'
                            color='white'
                            _hover={{ bg: '#1D4ED8' }}
                            onClick={() => navigate('/employees')}
                        >
                            <BiPlus /> Manage Employees
                        </Button>
                        <Button
                            size='sm'
                            variant='outline'
                            borderColor='#334155'
                            color='#E2E8F0'
                            bg='#0F172A'
                            _hover={{ bg: '#1E293B', borderColor: '#3B82F6' }}
                            onClick={() => navigate('/users')}
                        >
                            <BiUserPlus /> Manage Users
                        </Button>
                    </HStack>
                </Flex>

                <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap={4}>
                    {stats.map((stat) => (
                        <Box
                            key={stat.label}
                            bg='#0F172A'
                            border='1px solid'
                            borderColor='#1E293B'
                            borderTop='3px solid'
                            borderTopColor='#3B82F6'
                            borderRadius='lg'
                            p={5}
                            transition='border-color 0.2s ease, transform 0.2s ease'
                            _hover={{ borderColor: '#3B82F6', transform: 'translateY(-2px)' }}
                        >
                            <Flex justify='space-between' align='center' mb={3}>
                                <Text fontSize='0.72rem' fontWeight='700' color='#94A3B8' textTransform='uppercase' letterSpacing='0.08em'>
                                    {stat.label}
                                </Text>
                                <Flex
                                    w='2.15rem'
                                    h='2.15rem'
                                    align='center'
                                    justify='center'
                                    borderRadius='md'
                                    bg='rgba(37, 99, 235, 0.16)'
                                    color='#60A5FA'
                                >
                                    {stat.icon}
                                </Flex>
                            </Flex>
                            <Text fontSize='1.75rem' fontWeight='800' color='#F8FAFC' lineHeight='1.15'>
                                {stat.value}
                            </Text>
                            <Text fontSize='0.78rem' color='#64748B' mt={1.5}>
                                {stat.subtext}
                            </Text>
                        </Box>
                    ))}
                </SimpleGrid>

                <Grid templateColumns={{ base: '1fr', lg: '1.25fr 1fr' }} gap={5}>
                    <Box
                        bg='#0F172A'
                        border='1px solid'
                        borderColor='#1E293B'
                        borderRadius='xl'
                        p={6}
                    >
                        <Flex justify='space-between' align='center' mb={4} pb={3} borderBottom='1px solid' borderColor='#1E293B'>
                            <Heading fontSize='1rem' fontWeight='700' color='#F8FAFC'>
                                Recent Employee Directory
                            </Heading>
                            <Button
                                size='xs'
                                variant='ghost'
                                color='#60A5FA'
                                _hover={{ bg: '#1E293B', color: '#93C5FD' }}
                                onClick={() => navigate('/employees')}
                            >
                                View all <BiRightArrowAlt />
                            </Button>
                        </Flex>

                        {employees.length === 0 ? (
                            <Box
                                p={6}
                                borderRadius='lg'
                                bg='#020617'
                                border='1px dashed'
                                borderColor='#334155'
                                textAlign='center'
                            >
                                <Text fontSize='0.875rem' color='#94A3B8' fontWeight='500'>
                                    {offlineMode
                                        ? 'Database unreachable on current network — open Employees to inspect UI and validation.'
                                        : 'No employee records yet. Click Manage Employees to add your first record.'}
                                </Text>
                            </Box>
                        ) : (
                            <Stack gap={2.5}>
                                {employees.slice(0, 4).map((emp) => {
                                    const displayName =
                                        emp.full_name ||
                                        [emp.first_name, emp.last_name].filter(Boolean).join(' ') ||
                                        'Unnamed Employee'
                                    return (
                                        <Flex
                                            key={emp.id}
                                            justify='space-between'
                                            align='center'
                                            p={3}
                                            borderRadius='lg'
                                            bg='#020617'
                                            border='1px solid'
                                            borderColor='#1E293B'
                                        >
                                            <Box>
                                                <Text fontSize='0.9rem' fontWeight='600' color='#F8FAFC'>
                                                    {displayName}
                                                </Text>
                                                <Text fontSize='0.78rem' color='#64748B'>
                                                    {emp.position || 'Staff'}
                                                </Text>
                                            </Box>
                                            <Badge bg='rgba(37, 99, 235, 0.2)' color='#93C5FD' borderRadius='md' px={2.5}>
                                                {emp.department || 'General'}
                                            </Badge>
                                        </Flex>
                                    )
                                })}
                            </Stack>
                        )}
                    </Box>

                    <Box
                        bg='#0F172A'
                        border='1px solid'
                        borderColor='#1E293B'
                        borderRadius='xl'
                        p={6}
                    >
                        <Heading fontSize='1rem' fontWeight='700' color='#F8FAFC' mb={4} pb={3} borderBottom='1px solid' borderColor='#1E293B'>
                            Vault Security Checklist
                        </Heading>
                        <Stack gap={3}>
                            {[
                                {
                                    title: 'Authenticated Session Guard',
                                    desc: 'Protected routes restrict unauthorized access to employee and user records.',
                                },
                                {
                                    title: 'Role-Based Access Control (RBAC)',
                                    desc: 'Administrators hold full CRUD privileges; standard users are restricted to read-only views.',
                                },
                                {
                                    title: 'Sensitive Field Encryption',
                                    desc: 'Employee contact numbers are encrypted before storage and decrypted on authorized render.',
                                },
                                {
                                    title: 'Strict Input Sanitization',
                                    desc: 'Client-side validation blocks malformed emails, names, and phone formats prior to API calls.',
                                },
                            ].map((item) => (
                                <Flex
                                    key={item.title}
                                    gap={3}
                                    p={3}
                                    borderRadius='lg'
                                    bg='#020617'
                                    border='1px solid'
                                    borderColor='#1E293B'
                                    align='flex-start'
                                >
                                    <Box color='#3B82F6' mt={0.5}>
                                        <BiCheckShield size={18} />
                                    </Box>
                                    <Box>
                                        <Text fontSize='0.875rem' fontWeight='600' color='#F8FAFC'>
                                            {item.title}
                                        </Text>
                                        <Text fontSize='0.78rem' color='#94A3B8'>
                                            {item.desc}
                                        </Text>
                                    </Box>
                                </Flex>
                            ))}
                        </Stack>
                    </Box>
                </Grid>
            </Stack>
        </Box>
    )
}