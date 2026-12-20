import { Badge, Box, Flex, Heading, HStack, Stack, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { LuLock, LuShieldCheck } from 'react-icons/lu'
import LoginForm from '@/components/Authentication/LoginForm'

const steelPulse = keyframes`
  0%, 100% {
    box-shadow: 0 20px 45px -12px rgba(15, 23, 42, 0.16), 0 0 0 1px rgba(37, 99, 235, 0.25);
  }
  50% {
    box-shadow: 0 24px 55px -10px rgba(37, 99, 235, 0.28), 0 0 0 1.5px rgba(37, 99, 235, 0.65);
  }
`

export default function Login() {
  return (
    <Flex
      w="100%"
      minH="100dvh"
      align="center"
      justify="center"
      position="relative"
      overflow="hidden"
      bg="linear-gradient(135deg, #F1F5F9 0%, #FFFFFF 52%, #EFF6FF 100%)"
      px="1rem"
      py="2rem"
    >
      <Box
        position="absolute"
        top="-120px"
        right="-120px"
        w="340px"
        h="340px"
        borderRadius="full"
        bg="radial-gradient(circle, rgba(37, 99, 235, 0.14) 0%, rgba(255, 255, 255, 0) 70%)"
        pointerEvents="none"
      />
      <Box
        position="absolute"
        bottom="-140px"
        left="-120px"
        w="380px"
        h="380px"
        borderRadius="full"
        bg="radial-gradient(circle, rgba(15, 23, 42, 0.12) 0%, rgba(255, 255, 255, 0) 70%)"
        pointerEvents="none"
      />

      <Stack w="100%" maxW="440px" gap={5} zIndex={1}>
        <Stack align="center" textAlign="center" gap={2}>
          <Flex
            w="52px"
            h="52px"
            borderRadius="2xl"
            bg="#2563EB"
            color="white"
            align="center"
            justify="center"
            boxShadow="0 10px 24px -6px rgba(37, 99, 235, 0.4)"
          >
            <LuShieldCheck size={28} />
          </Flex>

          <HStack gap={2} justify="center">
            <Heading size="xl" fontWeight="800" color="#0F172A" letterSpacing="-0.02em">
              PulseVault
            </Heading>
            <Badge
              bg="#0F172A"
              color="#BFDBFE"
              borderRadius="full"
              px={2.5}
              py={0.5}
              fontSize="0.7rem"
              fontWeight="700"
              letterSpacing="0.06em"
            >
              IMS
            </Badge>
          </HStack>

          <Text fontSize="0.875rem" color="#475569" maxW="340px">
            Inventory Management System &amp; Encrypted Operations Portal
          </Text>
        </Stack>

        <Box
          bg="white"
          borderRadius="2xl"
          p={{ base: 5, sm: 7 }}
          animation={`${steelPulse} 4.5s ease-in-out infinite`}
          css={{
            '& label': {
              color: '#0F172A',
              fontWeight: '600',
            },
            '& input': {
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              borderColor: '#CBD5E1',
            },
            '& input:focus': {
              borderColor: '#2563EB',
              boxShadow: '0 0 0 1px #2563EB',
            },
          }}
        >
          <LoginForm />
        </Box>

        <HStack justify="center" gap={1.5} color="#334155" fontSize="0.75rem" fontWeight="500">
          <LuLock size={13} />
          <Text>Protected by Supabase Auth, RBAC &amp; Field-Level Encryption</Text>
        </HStack>
      </Stack>
    </Flex>
  )
}