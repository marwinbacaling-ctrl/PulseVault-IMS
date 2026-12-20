import { useEffect, useState } from 'react'
import {
    Badge,
    Box,
    Button,
    Flex,
    Heading,
    HStack,
    SimpleGrid,
    Stack,
    Text,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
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

const emeraldGlow = keyframes`
  0%, 100% {
    box-shadow: 0 8px 24px -8px rgba(22, 163, 74, 0.16), 0 0 0 1px rgba(34, 197, 94, 0.35);
  }
  50% {
    box-shadow: 0 12px 30px -6px rgba(22, 163, 74, 0.30), 0 0 0 1.5px rgba(22, 163, 74, 0.70);
  }
`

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
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
    if (!baseUrl || !anonKey) {
        throw new Error('Missing Supabase env variables')
    }

    const res = await fetch(`${baseUrl}/rest/v1/${encodeURIComponent(table)}?select=*`, {
        headers: {
            apikey: anonKey,
            Authorization: `Bearer ${anonKey}`,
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
            icon: <BiGroup size={22} />,
        },
        {
            label: 'System Accounts',
            value: loading ? '...' : totalUsers,
            subtext: `${adminCount} administrator${adminCount === 1 ? '' : 's'}`,
            icon: <BiUserCheck size={22} />,
        },
        {
            label: 'Phone Encryption',
            value: 'AES / XOR',
            subtext: 'Client-side key protection active',
            icon: <BiLockAlt size={22} />,
        },
        {
            label: 'Access Control',
            value: 'RBAC + RLS',
            subtext: 'Supabase row-level policies enabled',
            icon: <BiCheckShield size={22} />,
        },
    ]

    return (
        <Stack w='100%' gap='1.5rem'>
            <Flex
                direction={{ base: 'column', md: 'row' }}
                justify='space-between'
                align={{ base: 'flex-start', md: 'center' }}
                gap={4}
                bg='white'
                p={{ base: 5, md: 6 }}
                borderRadius='2xl'
                animation={`${emeraldGlow} 4s ease-in-out infinite`}
            >
                <Stack gap={1}>
                    <HStack gap={2}>
                        <Badge colorPalette='green' variant='solid' borderRadius='full' px={2.5}>
                            Staff Vault System
                        </Badge>
                        <Badge
                            colorPalette={offlineMode ? 'orange' : 'green'}
                            variant='subtle'
                            borderRadius='full'
                            px={2.5}
                        >
                            {offlineMode ? 'Local Preview Mode' : 'Supabase Connected'}
                        </Badge>
                    </HStack>
                    <Heading fontSize={{ base: '1.35rem', md: '1.75rem' }} fontWeight='700' color='gray.900'>
                        Operations & Security Dashboard
                    </Heading>
                    <Text fontSize='0.9rem' color='gray.600'>
                        Manage encrypted employee records, system user roles, and access governance.
                    </Text>
                </Stack>

                <HStack gap={3} flexWrap='wrap'>
                    <Button
                        size='sm'
                        bg='green.600'
                        color='white'
                        _hover={{ bg: 'green.700' }}
                        onClick={() => navigate('/employees')}
                    >
                        <BiPlus /> Manage Employees
                    </Button>
                    <Button
                        size='sm'
                        variant='outline'
                        borderColor='green.300'
                        color='green.700'
                        bg='green.50'
                        _hover={{ bg: 'green.100' }}
                        onClick={() => navigate('/users')}
                    >
                        <BiUserPlus /> Manage Users
                    </Button>
                </HStack>
            </Flex>

            <SimpleGrid columns={{ base: 1, sm: 2, lg: 4 }} gap='1.25rem'>
                {stats.map((stat) => (
                    <Box
                        key={stat.label}
                        bg='white'
                        p={5}
                        borderRadius='xl'
                        animation={`${emeraldGlow} 4.5s ease-in-out infinite`}
                        transition='transform 0.2s ease'
                        _hover={{ transform: 'translateY(-2px)' }}
                    >
                        <Flex justify='space-between' align='center' mb={3}>
                            <Text fontSize='0.8rem' fontWeight='600' color='gray.500' textTransform='uppercase' letterSpacing='0.04em'>
                                {stat.label}
                            </Text>
                            <Flex
                                w='2.25rem'
                                h='2.25rem'
                                align='center'
                                justify='center'
                                borderRadius='lg'
                                bg='green.50'
                                color='green.600'
                            >
                                {stat.icon}
                            </Flex>
                        </Flex>
                        <Text fontSize='1.75rem' fontWeight='700' color='gray.900' lineHeight='1.2'>
                            {stat.value}
                        </Text>
                        <Text fontSize='0.8rem' color='green.700' mt={1.5} fontWeight='500'>
                            {stat.subtext}
                        </Text>
                    </Box>
                ))}
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, lg: 2 }} gap='1.25rem'>
                <Box
                    bg='white'
                    p={6}
                    borderRadius='xl'
                    animation={`${emeraldGlow} 5s ease-in-out infinite`}
                >
                    <Flex justify='space-between' align='center' mb={4}>
                        <Heading fontSize='1.05rem' fontWeight='700' color='gray.900'>
                            Recent Employee Directory
                        </Heading>
                        <Button
                            size='xs'
                            variant='ghost'
                            color='green.700'
                            _hover={{ bg: 'green.50' }}
                            onClick={() => navigate('/employees')}
                        >
                            View all <BiRightArrowAlt />
                        </Button>
                    </Flex>

                    {employees.length === 0 ? (
                        <Box
                            p={6}
                            borderRadius='lg'
                            bg='green.50'
                            border='1px dashed'
                            borderColor='green.300'
                            textAlign='center'
                        >
                            <Text fontSize='0.875rem' color='gray.700' fontWeight='500'>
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
                                        bg='gray.50'
                                        border='1px solid'
                                        borderColor='green.100'
                                    >
                                        <Box>
                                            <Text fontSize='0.9rem' fontWeight='600' color='gray.900'>
                                                {displayName}
                                            </Text>
                                            <Text fontSize='0.78rem' color='gray.600'>
                                                {emp.position || 'Staff'}
                                            </Text>
                                        </Box>
                                        <Badge colorPalette='green' variant='subtle' borderRadius='full' px={2.5}>
                                            {emp.department || 'General'}
                                        </Badge>
                                    </Flex>
                                )
                            })}
                        </Stack>
                    )}
                </Box>

                <Box
                    bg='white'
                    p={6}
                    borderRadius='xl'
                    animation={`${emeraldGlow} 5s ease-in-out infinite`}
                >
                    <Heading fontSize='1.05rem' fontWeight='700' color='gray.900' mb={4}>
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
                                bg='green.50'
                                border='1px solid'
                                borderColor='green.100'
                                align='flex-start'
                            >
                                <Box color='green.600' mt={0.5}>
                                    <BiCheckShield size={18} />
                                </Box>
                                <Box>
                                    <Text fontSize='0.875rem' fontWeight='600' color='gray.900'>
                                        {item.title}
                                    </Text>
                                    <Text fontSize='0.78rem' color='gray.600'>
                                        {item.desc}
                                    </Text>
                                </Box>
                            </Flex>
                        ))}
                    </Stack>
                </Box>
            </SimpleGrid>
        </Stack>
    )
}