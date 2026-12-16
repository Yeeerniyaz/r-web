import { useState, useEffect, useCallback } from 'react';
import {
  ActionIcon,
  Badge,
  Box,
  Button,
  Card,
  Center,
  Container,
  Group,
  Modal,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  Title,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import {
  IconArrowLeft,
  IconChevronLeft,
  IconChevronRight,
  IconMoon,
  IconPhoto,
  IconPhotoOff,
  IconSun,
  IconX,
} from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

import { fetchPortfolio as apiFetchPortfolio } from '../api/axios.js';
import classes from './Storefront.module.css';

const CATEGORIES = [
  { value: 'ALL', label: 'Все работы' },
  { value: 'banners', label: 'Баннеры' },
  { value: 'lightboxes', label: 'Лайтбоксы' },
  { value: 'signboards', label: 'Вывески' },
  { value: '3d-figures', label: 'Объемные фигуры' },
  { value: 'metal-frames', label: 'Металлокаркасы' },
  { value: 'pos-materials', label: 'POS-материалы' },
];

export default function PublicPortfolio() {
  const navigate = useNavigate();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  });

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const loadPortfolio = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await apiFetchPortfolio();
        const data = response.data?.data || response.data || [];
        setItems(data);
      } catch (err) {
        console.error('Ошибка загрузки портфолио:', err);
        setItems([]);
        setError('Не удалось подключиться к серверу. Попробуйте зайти позже.');
      } finally {
        setLoading(false);
      }
    };
    loadPortfolio();
  }, []);

  const getCategoryLabel = (val) => {
    const cat = CATEGORIES.find(
      (c) => c.value === val || c.value.replace('-', '_').toUpperCase() === val
    );
    return cat ? cat.label : val;
  };

  const getFullUrl = (url) => {
    if (!url) return null;
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    const baseUrl = import.meta.env.VITE_API_URL || 'https://api-r.yeee.kz/api';
    const serverUrl = baseUrl.replace(/\/api\/?$/, '');
    return `${serverUrl}${url.startsWith('/') ? '' : '/'}${url}`;
  };

  const getCoverImage = (item) => {
    if (item.imageUrls && item.imageUrls.length > 0) {
      return getFullUrl(item.imageUrls[0]);
    }
    if (item.imageUrl) return getFullUrl(item.imageUrl);
    return null;
  };

  const getAllImages = (item) => {
    if (!item) return [];
    if (item.imageUrls && item.imageUrls.length > 0) {
      return item.imageUrls.map(getFullUrl);
    }
    if (item.imageUrl) return [getFullUrl(item.imageUrl)];
    return [];
  };

  const lightboxImages = getAllImages(selectedItem);

  const handleNext = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === lightboxImages.length - 1 ? 0 : prev + 1
    );
  }, [lightboxImages.length]);

  const handlePrev = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? lightboxImages.length - 1 : prev - 1
    );
  }, [lightboxImages.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedItem) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedItem(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, handleNext, handlePrev]);

  const filteredItems = items
    .filter((item) => {
      if (activeCategory === 'ALL') return true;
      const itemCat = item.category?.toLowerCase().replace('_', '-');
      return itemCat === activeCategory;
    })
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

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
        </Container>
      </Box>

      <Container size="lg" pt={48} pb={32}>
        <Stack gap="xs">
          <Title order={1} style={{ letterSpacing: '-0.02em' }}>
            Галерея работ
          </Title>
          <Text c="dimmed" size="md" maw={560}>
            Реальные проекты, выполненные командой Royal Banners в Алматы — от
            макета до монтажа.
          </Text>
        </Stack>
      </Container>

      <Container size="lg">
        {error && (
          <Text c="red" size="sm" mb="lg">
            {error}
          </Text>
        )}

        <Group gap="xs" mb="xl" wrap="wrap">
          {CATEGORIES.map((cat) => (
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

        {loading ? (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} height={320} radius="sm" />
            ))}
          </SimpleGrid>
        ) : filteredItems.length > 0 ? (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {filteredItems.map((item) => {
              const coverImage = getCoverImage(item);
              const allImages = getAllImages(item);

              return (
                <Card
                  key={item.id}
                  p={0}
                  className={classes.galleryCard}
                  onClick={() => {
                    setSelectedItem(item);
                    setCurrentImageIndex(0);
                  }}
                >
                  <Box style={{ position: 'relative' }}>
                    <img
                      src={coverImage || 'https://placehold.co/600x400?text=No+Image'}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      crossOrigin="anonymous"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/600x400?text=Error';
                      }}
                      className={classes.galleryThumb}
                    />
                    <Badge
                      variant="default"
                      size="xs"
                      style={{ position: 'absolute', top: 10, right: 10 }}
                    >
                      {getCategoryLabel(item.category)}
                    </Badge>
                    {allImages.length > 1 && (
                      <Badge
                        variant="default"
                        size="xs"
                        leftSection={<IconPhoto size={12} stroke={1.5} />}
                        style={{ position: 'absolute', bottom: 10, right: 10 }}
                      >
                        +{allImages.length - 1}
                      </Badge>
                    )}
                  </Box>

                  <Box p="md">
                    <Title order={4} lineClamp={1}>
                      {item.title}
                    </Title>
                    <Text size="sm" c="dimmed" mt={4} lineClamp={2}>
                      {item.description || 'Реализованный проект'}
                    </Text>
                  </Box>
                </Card>
              );
            })}
          </SimpleGrid>
        ) : (
          <Center py={64} style={{ flexDirection: 'column', textAlign: 'center' }}>
            <IconPhotoOff size={36} stroke={1.5} color="var(--mantine-color-dimmed)" />
            <Title order={3} mt="md">
              В этом разделе пока пусто
            </Title>
            <Text c="dimmed" size="sm" mt="xs" maw={400}>
              Выберите другую категорию или посмотрите все работы.
            </Text>
            <Button
              mt="lg"
              variant="default"
              onClick={() => setActiveCategory('ALL')}
            >
              Показать все работы
            </Button>
          </Center>
        )}
      </Container>

      <Modal
        opened={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        fullScreen
        withCloseButton={false}
        transitionProps={{ transition: 'fade', duration: 200 }}
        styles={{
          inner: { padding: 0 },
          content: { backgroundColor: '#101113', color: '#ffffff' },
          body: {
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            padding: 0,
          },
        }}
      >
        {selectedItem && (
          <>
            <Group justify="space-between" align="flex-start" p="md" style={{ flexShrink: 0 }}>
              <Box style={{ maxWidth: '80%' }}>
                <Title order={3} c="white" lineClamp={1}>
                  {selectedItem.title}
                </Title>
                <Text size="xs" c="gray.4">
                  {getCategoryLabel(selectedItem.category)}
                </Text>
                {selectedItem.description && (
                  <Text size="sm" c="gray.3" mt={4} lineClamp={2}>
                    {selectedItem.description}
                  </Text>
                )}
              </Box>
              <ActionIcon
                onClick={() => setSelectedItem(null)}
                size="lg"
                variant="subtle"
                color="gray"
              >
                <IconX size={22} stroke={1.5} color="white" />
              </ActionIcon>
            </Group>

            <Box
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                padding: '0 16px',
              }}
            >
              {lightboxImages.length > 1 && (
                <ActionIcon
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  size="lg"
                  variant="filled"
                  color="dark"
                  style={{ position: 'absolute', left: 16, zIndex: 10 }}
                >
                  <IconChevronLeft size={22} stroke={1.5} />
                </ActionIcon>
              )}

              <img
                src={lightboxImages[currentImageIndex]}
                alt={selectedItem.title}
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/800x600?text=Error';
                }}
                style={{
                  maxWidth: '100%',
                  maxHeight: '75vh',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />

              {lightboxImages.length > 1 && (
                <ActionIcon
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  size="lg"
                  variant="filled"
                  color="dark"
                  style={{ position: 'absolute', right: 16, zIndex: 10 }}
                >
                  <IconChevronRight size={22} stroke={1.5} />
                </ActionIcon>
              )}
            </Box>

            {lightboxImages.length > 1 && (
              <Box
                p="md"
                style={{
                  flexShrink: 0,
                  overflowX: 'auto',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <Group gap="xs" wrap="nowrap">
                  {lightboxImages.map((imgUrl, idx) => (
                    <img
                      key={idx}
                      src={imgUrl}
                      referrerPolicy="no-referrer"
                      crossOrigin="anonymous"
                      onClick={() => setCurrentImageIndex(idx)}
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 4,
                        objectFit: 'cover',
                        cursor: 'pointer',
                        border:
                          currentImageIndex === idx
                            ? '2px solid #ffffff'
                            : '2px solid transparent',
                        opacity: currentImageIndex === idx ? 1 : 0.45,
                      }}
                      alt="Thumbnail"
                    />
                  ))}
                </Group>
              </Box>
            )}
          </>
        )}
      </Modal>
    </Box>
  );
}
