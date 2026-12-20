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
import { keyframes } from '@emotion/react'
import { LuPlus, LuShieldCheck } from 'react-icons/lu'
import UserFormDialog from '@/components/dialogs/UserFormDialog'
import UserTable from '@/components/Users/UserTable'
import { useUsers } from '@/hooks/useUsers'
import type { UserFormValues } from '@/types/user'
import { getAuthSession } from '@/utils/supabaseRest'

const emeraldGlow = keyframes`
  0%, 100% {
    box-shadow: 0 8px 24px -8px rgba(22, 163, 74, 0.16), 0 0 0 1px rgba(34, 197, 94, 0.35);
  }
  50% {
    box-shadow: 0 12px 30px -6px rgba(22, 163, 74, 0.30), 0 0 0 1.5px rgba(22, 163, 74, 0.70);
  }
`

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
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
    if (!baseUrl || !anonKey) return false

    try {
        const token = session?.access_token || anonKey
        const res = await fetch(
            `${baseUrl}/rest/v1/ems-users?email=eq.${encodeURIComponent(email)}&select=is_admin`,
            {
                headers: {
                    apikey: anonKey,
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
        <Stack w='100%' gap='1.25rem'>
            <Flex
                direction={{ base: 'column', sm: 'row' }}
                justify='space-between'
                align={{ base: 'flex-start', sm: 'center' }}
                gap='0.75rem'
                bg='white'
                p={{ base: 4, md: 5 }}
                borderRadius='xl'
                animation={`${emeraldGlow} 4s ease-in-out infinite`}
            >
                <Stack gap={1}>
                    <HStack gap={2}>
                        <Heading fontSize={{ base: '1.25rem', md: '1.5rem' }} fontWeight='700' color='gray.900'>
                            Users
                        </Heading>
                        <Badge colorPalette='green' variant='subtle' borderRadius='full' px={2.5}>
                            {users.length} {users.length === 1 ? 'account' : 'accounts'}
                        </Badge>
                    </HStack>
                    <HStack gap={1.5} color='green.700' fontSize='0.8rem'>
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
                        bg='green.600'
                        color='white'
                        _hover={{ bg: 'green.700' }}
                        onClick={() => setDialogOpen(true)}
                    >
                        <LuPlus /> Add User
                    </Button>
                )}
            </Flex>

            <Box
                bg='white'
                p={{ base: 3, md: 5 }}
                borderRadius='xl'
                animation={`${emeraldGlow} 4.5s ease-in-out infinite`}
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
    )
}