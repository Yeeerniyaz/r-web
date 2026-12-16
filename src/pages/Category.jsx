import { useParams, useNavigate } from 'react-router-dom';
import {
  ActionIcon,
  Affix,
  Badge,
  Box,
  Button,
  Card,
  Container,
  Group,
  List,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
  Transition,
  rem,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import { useWindowScroll } from '@mantine/hooks';
import {
  IconArrowLeft,
  IconArrowUp,
  IconBrandTiktok,
  IconBrandWhatsapp,
  IconCheck,
  IconMoon,
  IconSun,
} from '@tabler/icons-react';

import {
  CATEGORIES,
  TIKTOK_URL,
  WORK_VIDEOS,
  buildWhatsAppUrl,
} from '../data/catalog.js';
import classes from './Storefront.module.css';

export default function Category() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scroll, scrollTo] = useWindowScroll();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  });

  const currentCategory =
    CATEGORIES.find((c) => c.id === id) || {
      id: 'all',
      title: 'Наружная реклама',
      shortDesc: 'Изготовление и монтаж рекламных конструкций в Алматы.',
      leadTime: '1–5 дней',
      services: [
        'Бесплатный выезд на замер по Алматы',
        'Разработка макета и подбор материалов',
        'Собственное производство и монтаж под ключ',
      ],
    };

  const matchingVideos = WORK_VIDEOS.filter((v) => v.category === id);
  const videosToShow = matchingVideos.length > 0 ? matchingVideos : WORK_VIDEOS.slice(0, 3);

  return (
    <Box bg="var(--mantine-color-body)" mih="100vh" pb={64}>
      <Affix position={{ bottom: rem(20), right: rem(20) }} zIndex={50}>
        <Transition transition="slide-up" mounted={scroll.y > 300}>
          {(transitionStyles) => (
            <ActionIcon
              style={transitionStyles}
              variant="default"
              size="lg"
              aria-label="Вернуться наверх"
              onClick={() => scrollTo({ y: 0 })}
            >
              <IconArrowUp size={18} stroke={1.5} />
            </ActionIcon>
          )}
        </Transition>
      </Affix>

      <Box component="header" className={classes.header}>
        <Container size="lg" h={64}>
          <Group justify="space-between" align="center" h="100%">
            <Button
              variant="subtle"
              color="gray"
              size="sm"
              leftSection={<IconArrowLeft size={16} stroke={1.5} />}
              onClick={() => navigate('/')}
            >
              На главную
            </Button>
            <Group gap="xs">
              <Button
                component="a"
                href={buildWhatsAppUrl(
                  `Здравствуйте! Хочу узнать цену на направление «${currentCategory.title}».`
                )}
                target="_blank"
                rel="noreferrer"
                size="xs"
                className={classes.primaryCta}
                leftSection={<IconBrandWhatsapp size={15} stroke={1.5} />}
              >
                Цена в WhatsApp
              </Button>
              <ActionIcon
                variant="default"
                size="md"
                onClick={() =>
                  setColorScheme(computedColorScheme === 'dark' ? 'light' : 'dark')
                }
                aria-label="Переключить тему"
              >
                {computedColorScheme === 'dark' ? (
                  <IconSun size={16} stroke={1.5} />
                ) : (
                  <IconMoon size={16} stroke={1.5} />
                )}
              </ActionIcon>
            </Group>
          </Group>
        </Container>
      </Box>

      <Container size="lg" pt={48} pb={32}>
        <Stack gap="sm">
          <Group gap="xs">
            <Badge variant="default" size="sm">
              Направление
            </Badge>
            <Badge variant="default" size="sm">
              Срок: {currentCategory.leadTime}
            </Badge>
          </Group>
          <Title
            order={1}
            className={classes.brandHeading}
            style={{ letterSpacing: '-0.02em' }}
          >
            {currentCategory.title}
          </Title>
          <Text c="dimmed" size="md" maw={600}>
            {currentCategory.shortDesc}
          </Text>
        </Stack>
      </Container>

      <Container size="lg">
        <Paper p="lg" className={classes.subtleSurface} mb="xl">
          <Group justify="space-between" align="flex-start" wrap="wrap" gap="lg">
            <Box style={{ flex: 1, minWidth: 260 }}>
              <Title order={3} mb="sm" className={classes.brandHeading}>
                Что мы изготавливаем
              </Title>
              <List
                spacing="xs"
                size="sm"
                icon={
                  <ThemeIcon size={18} radius="sm" variant="default">
                    <IconCheck size={12} stroke={1.8} />
                  </ThemeIcon>
                }
              >
                {currentCategory.services.map((service, idx) => (
                  <List.Item key={idx}>{service}</List.Item>
                ))}
              </List>
            </Box>

            <Stack gap="xs" maw={320}>
              <Text size="sm" fw={500} className={classes.brandHeading}>
                Расчет стоимости
              </Text>
              <Text size="xs" c="dimmed" lh={1.5}>
                Точная цена зависит от размеров и материалов. Напишите нам в
                WhatsApp — рассчитаем смету за несколько минут.
              </Text>
              <Button
                component="a"
                href={buildWhatsAppUrl(
                  `Здравствуйте! Хочу узнать цену на «${currentCategory.title}».`
                )}
                target="_blank"
                rel="noreferrer"
                className={classes.primaryCta}
                leftSection={<IconBrandWhatsapp size={16} stroke={1.5} />}
              >
                Узнать цену в WhatsApp
              </Button>
            </Stack>
          </Group>
        </Paper>

        <Group justify="space-between" align="center" mb="md" wrap="wrap">
          <Title order={2} className={classes.brandHeading}>
            Видео наших работ
          </Title>
          <Group gap="xs">
            <Button
              variant="default"
              size="xs"
              onClick={() => navigate('/portfolio')}
            >
              Все видео
            </Button>
            <Button
              component="a"
              href={TIKTOK_URL}
              target="_blank"
              rel="noreferrer"
              variant="default"
              size="xs"
              leftSection={<IconBrandTiktok size={14} stroke={1.5} />}
            >
              TikTok
            </Button>
          </Group>
        </Group>

        <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing="md">
          {videosToShow.map((video) => (
            <Card key={video.id} p={0} className={classes.videoCard}>
              <Box className={classes.videoWrapper}>
                <video
                  src={video.src}
                  poster={video.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className={classes.videoPlayer}
                />
              </Box>
              <Box p="md">
                <Badge variant="default" size="xs" mb={6}>
                  {video.categoryLabel}
                </Badge>
                <Text fw={500} size="sm" className={classes.brandHeading}>
                  {video.title}
                </Text>
              </Box>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
