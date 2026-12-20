import { Badge, Table, Text } from '@chakra-ui/react'
import { USER_FIELDS, type AppUser } from '@/types/user'

interface UserTableProps {
    users: AppUser[]
}

export default function UserTable({ users }: UserTableProps) {
    if (users.length === 0) {
        return (
            <Text fontSize='0.875rem' color='gray.600' py='2rem' textAlign='center'>
                No users found.
            </Text>
        )
    }

    return (
        <Table.ScrollArea borderWidth='1px' borderColor='green.200' borderRadius='lg' bg='white'>
            <Table.Root size={{ base: 'sm', md: 'md' }} interactive bg='white'>
                <Table.Header bg='green.100'>
                    <Table.Row bg='green.100' borderBottomWidth='1px' borderColor='green.200'>
                        {USER_FIELDS.map((col) => (
                            <Table.ColumnHeader
                                key={col.key}
                                bg='green.100'
                                color='green.950'
                                whiteSpace='nowrap'
                                fontSize='0.8125rem'
                                fontWeight='700'
                            >
                                {col.label}
                            </Table.ColumnHeader>
                        ))}
                        <Table.ColumnHeader
                            bg='green.100'
                            color='green.950'
                            whiteSpace='nowrap'
                            fontSize='0.8125rem'
                            fontWeight='700'
                        >
                            Role
                        </Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>
                <Table.Body bg='white'>
                    {users.map((u) => (
                        <Table.Row
                            key={u.id}
                            bg='white'
                            _hover={{ bg: 'green.50' }}
                            borderBottomWidth='1px'
                            borderColor='gray.100'
                        >
                            {USER_FIELDS.map((col) => (
                                <Table.Cell
                                    key={col.key}
                                    bg='transparent'
                                    whiteSpace='nowrap'
                                    fontSize='0.875rem'
                                    color='gray.900'
                                >
                                    {u[col.key] || '—'}
                                </Table.Cell>
                            ))}
                            <Table.Cell bg='transparent' whiteSpace='nowrap'>
                                <Badge
                                    size='sm'
                                    colorPalette={u.is_admin ? 'green' : 'gray'}
                                    variant='subtle'
                                    borderRadius='full'
                                    px={2.5}
                                >
                                    {u.is_admin ? 'Admin' : 'Non-Admin'}
                                </Badge>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table.Root>
        </Table.ScrollArea>
    )
}