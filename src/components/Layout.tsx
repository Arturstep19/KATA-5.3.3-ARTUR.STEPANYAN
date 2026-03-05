import { Outlet, NavLink } from 'react-router-dom';
import { Container, Group, Text, Badge } from '@mantine/core';

export const Layout = () => {
  return (
    <>
      <Group 
        justify="space-between" 
        p="md" 
        style={{ 
          borderBottom: '1px solid #eee',
          position: 'sticky',
          top: 0,
          backgroundColor: 'white',
          zIndex: 100
        }}
      >
        <Group gap="xs">
          <Text fw={700} size="xl">FrontEnd</Text>
          <Badge color="blue" size="lg">FE</Badge>
        </Group>
        
        <Group gap="lg">
          <NavLink 
            to="/vacancies/moscow"
            style={({ isActive }) => ({
              color: isActive ? 'blue' : 'gray',
              fontWeight: isActive ? 'bold' : 'normal',
              textDecoration: 'none'
            })}
          >
            Вакансии FE
          </NavLink>
          
          <NavLink 
            to="/about"
            style={({ isActive }) => ({
              color: isActive ? 'blue' : 'gray',
              fontWeight: isActive ? 'bold' : 'normal',
              textDecoration: 'none'
            })}
          >
            Обо мне
          </NavLink>
        </Group>
      </Group>
      
      <Container size="lg" py="xl">
        <Outlet />
      </Container>
    </>
  );
};