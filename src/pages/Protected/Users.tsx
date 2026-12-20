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
import UserFormDialog from '@/components/dialogs/UserFormDialog'
import UserTable from '@/components/Users/UserTable'
import { useUsers } from '@/hooks/useUsers'
import type { UserFormValues } from '@/types/user'
import { getAuthSession } from '@/utils/supabaseRest'

const validateUser = (values: UserFormValues): string | null => {
    if (!values.full_name.trim()) return 'Full name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) return 'Enter a valid email address.'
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

export default function Users() {
    const { users, addUser } = useUsers()
    const [dialogOpen, setDialogOpen] = useState(false)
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

    const handleAddUser = async (values: UserFormValues) => {
        const error = validateUser(values)
        if (error) throw new Error(error)

        await addUser({
            ...values,
            full_name: values.full_name.trim(),
            email: values.email.trim(),
        })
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
                                Users
                            </Heading>
                            <Badge
                                bg='rgba(37, 99, 235, 0.22)'
                                color='#93C5FD'
                                border='1px solid'
                                borderColor='rgba(59, 130, 246, 0.45)'
                                borderRadius='full'
                                px={2.5}
                            >
                                {users.length} {users.length === 1 ? 'account' : 'accounts'}
                            </Badge>
                        </HStack>
                        <HStack gap={1.5} color='#93C5FD' fontSize='0.8rem'>
                            <LuShieldCheck />
                            <Text>
                                {isAdmin
                                    ? 'Admin access active: provision and review system accounts.'
                                    : 'Standard user view: account creation is restricted to administrators.'}
                            </Text>
                        </HStack>
                    </Stack>

                    {isAdmin && (
                        <Button
                            size={{ base: 'xs', md: 'sm' }}
                            bg='#2563EB'
                            color='white'
                            _hover={{ bg: '#1D4ED8' }}
                            onClick={() => setDialogOpen(true)}
                        >
                            <LuPlus /> Add User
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
                    <UserTable users={users} />
                </Box>

                {dialogOpen && isAdmin && (
                    <UserFormDialog
                        open={dialogOpen}
                        user={null}
                        onClose={() => setDialogOpen(false)}
                        onSubmit={handleAddUser}
                    />
                )}
            </Stack>
        </Box>
    )
}