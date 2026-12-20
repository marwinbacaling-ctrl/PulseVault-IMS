import { Box, Flex } from '@chakra-ui/react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Header from '@/components/Layout/Header'
import { getAuthSession } from '@/utils/supabaseRest'

const BYPASS_AUTH = false

export default function ProtectedLayout() {
    const location = useLocation()
    const session = getAuthSession()

    if (!BYPASS_AUTH && !session?.access_token) {
        return <Navigate to='/login' replace state={{ from: location }} />
    }

    return (
        <Flex
            direction='column'
            minH='100vh'
            w='100%'
            bg='#f4faf6'
            color='#0f172a'
        >
            <Header />
            <Box as='main' flex='1' w='100%' maxW='1280px' mx='auto' p={{ base: 4, md: 6 }}>
                <Outlet />
            </Box>
        </Flex>
    )
}