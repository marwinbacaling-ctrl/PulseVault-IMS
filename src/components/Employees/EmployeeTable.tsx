import { Button, HStack, Table, Text } from '@chakra-ui/react'
import { LuPencil, LuTrash2 } from 'react-icons/lu'
import { EMPLOYEE_FIELDS, type Employee } from '@/types/employee'

interface EmployeeTableProps {
    employees: Employee[]
    onEdit: (employee: Employee) => void
    onDelete: (id: string) => void
}

export default function EmployeeTable({ employees, onEdit, onDelete }: EmployeeTableProps) {
    if (employees.length === 0) {
        return (
            <Text fontSize='0.875rem' color='gray.600' py='2rem' textAlign='center'>
                No employees found.
            </Text>
        )
    }

    return (
        <Table.ScrollArea borderWidth='1px' borderColor='green.200' borderRadius='lg' bg='white'>
            <Table.Root
                size={{ base: 'sm', md: 'md' }}
                interactive
                css={{
                    '& thead, & thead tr, & th': {
                        backgroundColor: '#dcfce7 !important',
                        color: '#052e16 !important',
                        borderColor: '#bbf7d0 !important',
                    },
                    '& tbody tr': {
                        backgroundColor: '#ffffff !important',
                    },
                    '& tbody tr:hover': {
                        backgroundColor: '#f0fdf4 !important',
                    },
                    '& tbody td': {
                        color: '#111827 !important',
                        borderColor: '#f3f4f6 !important',
                    },
                }}
            >
                <Table.Header>
                    <Table.Row>
                        {EMPLOYEE_FIELDS.map((col) => (
                            <Table.ColumnHeader key={col.key} whiteSpace='nowrap' fontSize='0.8125rem' fontWeight='700'>
                                {col.label}
                            </Table.ColumnHeader>
                        ))}
                        <Table.ColumnHeader textAlign='right' whiteSpace='nowrap' fontSize='0.8125rem' fontWeight='700'>
                            Actions
                        </Table.ColumnHeader>
                    </Table.Row>
                </Table.Header>
                <Table.Body>
                    {employees.map((emp) => (
                        <Table.Row key={emp.id}>
                            {EMPLOYEE_FIELDS.map((col) => (
                                <Table.Cell key={col.key} whiteSpace='nowrap' fontSize='0.875rem'>
                                    {emp[col.key] || '—'}
                                </Table.Cell>
                            ))}
                            <Table.Cell textAlign='right' whiteSpace='nowrap'>
                                <HStack justify='flex-end' gap='0.5rem'>
                                    <Button
                                        size='xs'
                                        variant='outline'
                                        colorPalette='green'
                                        borderColor='green.300'
                                        color='green.800'
                                        _hover={{ bg: 'green.50' }}
                                        onClick={() => onEdit(emp)}
                                    >
                                        <LuPencil /> Update
                                    </Button>
                                    <Button
                                        size='xs'
                                        variant='subtle'
                                        colorPalette='red'
                                        onClick={() => onDelete(emp.id)}
                                    >
                                        <LuTrash2 /> Delete
                                    </Button>
                                </HStack>
                            </Table.Cell>
                        </Table.Row>
                    ))}
                </Table.Body>
            </Table.Root>
        </Table.ScrollArea>
    )
}