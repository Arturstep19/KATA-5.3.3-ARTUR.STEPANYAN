import { Container, Title, Text, Paper, Stack } from '@mantine/core';

const AboutPage = () => {
  return (
    <Container size="lg" py="xl">
      <Paper shadow="xs" p="xl" withBorder>
        <Stack gap="lg">
          <Title order={1}>Обо мне</Title>
          <Text size="lg">
            Привет! Я - Frontend-разработчик. 
            Пишу приложения на React + TypeScript + Redux Toolkit.
          </Text>
        </Stack>
      </Paper>
    </Container>
  );
};

export default AboutPage;