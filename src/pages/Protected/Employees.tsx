import { useEffect, useState } from 'react'
import {
    Badge,
    Box,
    Button,
    Flex,
    Heading,
    HStack,
    Stack,
    Text,
} from '@chakra-ui/react'
import { LuPlus, LuShieldCheck } from 'react-icons/lu'
import EmployeeFormDialog from '@/components/dialogs/EmployeeFormDialog'
import EmployeeTable from '@/components/Employees/EmployeeTable'
import { useEmployees } from '@/hooks/useEmployees'
import type { Employee, EmployeeFormValues } from '@/types/employee'
import { getAuthSession } from '@/utils/supabaseRest'

const encryptPhone = (plainPhone: string): string => {
    const key = import.meta.env.VITE_ENCRYPTION_KEY || 'pulsevault-ims-secret-key-2026'
    const bytes = new TextEncoder().encode(plainPhone.trim())
    const keyBytes = new TextEncoder().encode(key)
    const cipher = Array.from(bytes, (b, i) => b ^ keyBytes[i % keyBytes.length])
    return btoa(String.fromCharCode(...cipher))
}

const validateEmployee = (values: EmployeeFormValues): string | null => {
    if (!values.f_name.trim() || !values.l_name.trim()) return 'First name and last name are required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) return 'Enter a valid email address.'
    if (!/^[0-9+\-\s()]{7,15}$/.test(values.phone.trim())) return 'Enter a valid phone number.'
    return null
}

async function resolveIsAdmin(): Promise<boolean> {
    const session = getAuthSession()
    const email = session?.user?.email
    if (!email) return true

    const baseUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '')
    const apiKey =
        (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ??
        (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined)
    if (!baseUrl || !apiKey) return false

    try {
        const token = session?.access_token || apiKey
        const res = await fetch(
            `${baseUrl}/rest/v1/ems-users?email=eq.${encodeURIComponent(email)}&select=is_admin`,
            {
                headers: {
                    apikey: apiKey,
                    Authorization: `Bearer ${token}`,
                },
            }
        )
        if (!res.ok) return false
        const rows = (await res.json()) as Array<{ is_admin?: boolean }>
        return Boolean(rows[0]?.is_admin)
    } catch {
        return false
    }
}

export default function Employees() {
    const { employees, addEmployee, updateEmployee, deleteEmployee } = useEmployees()
    const [dialogOpen, setDialogOpen] = useState(false)
    const [selected, setSelected] = useState<Employee | null>(null)
    const [isAdmin, setIsAdmin] = useState(true)

    useEffect(() => {
        let active = true
        resolveIsAdmin().then((admin) => {
            if (active) setIsAdmin(admin)
        })
        return () => {
            active = false
        }
    }, [])

    const handleAddClick = () => {
        if (!isAdmin) return
        setSelected(null)
        setDialogOpen(true)
    }

    const handleEditClick = (employee: Employee) => {
        if (!isAdmin) return
        setSelected(employee)
        setDialogOpen(true)
    }

    const handleDeleteClick = (id: string) => {
        if (!isAdmin) return
        void deleteEmployee(id)
    }

    const handleSubmit = async (values: EmployeeFormValues) => {
        if (!isAdmin) return
        const error = validateEmployee(values)
        if (error) throw new Error(error)

        const payload: EmployeeFormValues = {
            ...values,
            f_name: values.f_name.trim(),
            m_name: values.m_name.trim(),
            l_name: values.l_name.trim(),
            ext_name: values.ext_name.trim(),
            email: values.email.trim(),
            phone: encryptPhone(values.phone),
        }

        if (selected) await updateEmployee(selected.id, payload)
        else await addEmployee(payload)
    }

    return (
        <Box minH='calc(100dvh - 3.75rem)' bg='#020617' px={{ base: 4, md: 6 }} py={{ base: 5, md: 7 }}>
            <Stack maxW='1280px' mx='auto' gap='1.25rem'>
                <Flex
                    direction={{ base: 'column', sm: 'row' }}
                    justify='space-between'
                    align={{ base: 'flex-start', sm: 'center' }}
                    gap='0.75rem'
                    bg='linear-gradient(135deg, #0F172A 0%, #172554 100%)'
                    border='1px solid'
                    borderColor='#1E3A8A'
                    p={{ base: 4, md: 5 }}
                    borderRadius='xl'
                >
                    <Stack gap={1}>
                        <HStack gap={2} flexWrap='wrap'>
                            <Heading fontSize={{ base: '1.25rem', md: '1.5rem' }} fontWeight='800' color='#F8FAFC'>
                                Employees
                            </Heading>
                            <Badge
                                bg='rgba(37, 99, 235, 0.22)'
                                color='#93C5FD'
                                border='1px solid'
                                borderColor='rgba(59, 130, 246, 0.45)'
                                borderRadius='full'
                                px={2.5}
                            >
                                {employees.length} {employees.length === 1 ? 'record' : 'records'}
                            </Badge>
                        </HStack>
                        <HStack gap={1.5} color='#93C5FD' fontSize='0.8rem'>
                            <LuShieldCheck />
                            <Text>
                                {isAdmin
                                    ? 'Admin access active: create, edit, and delete enabled with phone encryption.'
                                    : 'Read-only access active: contact an administrator to modify records.'}
                            </Text>
                        </HStack>
                    </Stack>

                    {isAdmin && (
                        <Button
                            size={{ base: 'xs', md: 'sm' }}
                            bg='#2563EB'
                            color='white'
                            _hover={{ bg: '#1D4ED8' }}
                            onClick={handleAddClick}
                        >
                            <LuPlus /> Add Employee
                        </Button>
                    )}
                </Flex>

                <Box
                    bg='#0F172A'
                    border='1px solid'
                    borderColor='#1E293B'
                    borderTop='3px solid'
                    borderTopColor='#3B82F6'
                    p={{ base: 3, md: 5 }}
                    borderRadius='xl'
                >
                    <EmployeeTable
                        employees={employees}
                        onEdit={handleEditClick}
                        onDelete={handleDeleteClick}
                    />
                </Box>

                {dialogOpen && (
                    <EmployeeFormDialog
                        key={selected?.id ?? 'new'}
                        open={dialogOpen}
                        employee={selected}
                        onClose={() => setDialogOpen(false)}
                        onSubmit={handleSubmit}
                    />
                )}
            </Stack>
        </Box>
    )
}