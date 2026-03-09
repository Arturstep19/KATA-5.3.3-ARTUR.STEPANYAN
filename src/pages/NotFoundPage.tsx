import { Container, Title, Text, Button, Paper, Stack } from '@mantine/core';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <Container size="sm" py="xl">
      <Paper shadow="xs" p="xl" withBorder>
        <Stack gap="lg" align="center">
          <Title order={1} c="red">
            Упс! Такой страницы не существует
          </Title>
          
          <Text size="lg" c="dimmed" ta="center">
            Давайте перейдём к началу.
          </Text>
          
          <Button 
            onClick={() => navigate('/vacancies/moscow')} 
            color="blue"
            size="lg"
          >
            На главную
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export default NotFoundPage;