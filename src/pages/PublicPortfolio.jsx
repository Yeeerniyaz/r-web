import { useState } from 'react';
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Card,
  Container,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import {
  IconArrowLeft,
  IconBrandTiktok,
  IconBrandWhatsapp,
  IconMoon,
  IconSun,
} from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

import {
  TIKTOK_URL,
  WORK_VIDEOS,
  buildWhatsAppUrl,
} from '../data/catalog.js';
import classes from './Storefront.module.css';

const FILTER_CATEGORIES = [
  { value: 'ALL', label: 'Все видео' },
  { value: 'signboards', label: 'Вывески' },
  { value: '3d-figures', label: 'Объемные буквы' },
  { value: 'lightboxes', label: 'Лайтбоксы' },
  { value: 'banners', label: 'Баннеры' },
  { value: 'metal-frames', label: 'Производство' },
];

export default function PublicPortfolio() {
  const navigate = useNavigate();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  });

  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredVideos =
    activeCategory === 'ALL'
      ? WORK_VIDEOS
      : WORK_VIDEOS.filter((v) => v.category === activeCategory);

  return (
    <Box bg="var(--mantine-color-body)" mih="100vh" pb={64}>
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
                  'Здравствуйте! Посмотрел(а) ваши работы и хочу уточнить цену.'
                )}
                target="_blank"
                rel="noreferrer"
                size="xs"
                className={classes.primaryCta}
                leftSection={<IconBrandWhatsapp size={15} stroke={1.5} />}
              >
                Узнать цену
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
        <Group justify="space-between" align="flex-end" wrap="wrap" gap="md">
          <Stack gap="xs">
            <Title
              order={1}
              className={classes.brandHeading}
              style={{ letterSpacing: '-0.02em' }}
            >
              Видео наших работ
            </Title>
            <Text c="dimmed" size="md" maw={560}>
              Реальные проекты, выполненные командой Royal Banners в Алматы — от
              производства в цеху до монтажа на фасаде.
            </Text>
          </Stack>
          <Button
            component="a"
            href={TIKTOK_URL}
            target="_blank"
            rel="noreferrer"
            variant="default"
            leftSection={<IconBrandTiktok size={16} stroke={1.5} />}
          >
            @royal.banners в TikTok
          </Button>
        </Group>
      </Container>

      <Container size="lg">
        <Group gap="xs" mb="xl" wrap="wrap">
          {FILTER_CATEGORIES.map((cat) => (
            <Button
              key={cat.value}
              size="xs"
              variant={activeCategory === cat.value ? 'filled' : 'default'}
              className={
                activeCategory === cat.value ? classes.primaryCta : undefined
              }
              onClick={() => setActiveCategory(cat.value)}
            >
              {cat.label}
            </Button>
          ))}
        </Group>

        <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing="md">
          {filteredVideos.map((video) => (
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
