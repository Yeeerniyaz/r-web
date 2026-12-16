import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ActionIcon,
  Affix,
  Alert,
  Badge,
  Box,
  Button,
  Card,
  Center,
  Container,
  Group,
  Image,
  Modal,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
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
  IconChevronLeft,
  IconChevronRight,
  IconMoon,
  IconPhoto,
  IconPhotoOff,
  IconSun,
  IconX,
} from '@tabler/icons-react';

import { fetchPortfolio } from '../api/axios.js';
import classes from './Storefront.module.css';

const CATEGORY_META = {
  banners: {
    title: 'Баннеры',
    desc: 'Примеры широкоформатной и интерьерной печати.',
  },
  lightboxes: {
    title: 'Лайтбоксы',
    desc: 'Галерея световых коробов различной сложности.',
  },
  signboards: {
    title: 'Вывески',
    desc: 'Фасадные и интерьерные вывески.',
  },
  '3d-figures': {
    title: 'Объемные фигуры',
    desc: 'Реализованные проекты объемных световых и несветовых букв.',
  },
  'metal-frames': {
    title: 'Металлокаркасы',
    desc: 'Несущие конструкции и сварочные работы.',
  },
  'pos-materials': {
    title: 'POS-материалы',
    desc: 'Оформление витрин, ролл-апы и промо-столы.',
  },
};

export default function Category() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [scroll, scrollTo] = useWindowScroll();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  });

  const currentMeta = CATEGORY_META[id] || {
    title: 'Наши работы',
    desc: 'Галерея выполненных проектов',
  };

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedItem, setSelectedItem] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchCategoryItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetchPortfolio();
        const allItems = response.data.data || response.data || [];

        const filteredItems = allItems.filter((item) => {
          const itemCat = item.category?.toLowerCase().replace('_', '-');
          return itemCat === id;
        });
        setItems(filteredItems);
      } catch (err) {
        console.error('Ошибка загрузки галереи:', err);
        setError('Не удалось загрузить галерею работ. Попробуйте позже.');
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryItems();
  }, [id]);

  const getFullUrl = (url) => {
    if (!url) return null;
    if (url.startsWith('http') || url.startsWith('data:')) return url;
    const baseUrl = import.meta.env.VITE_API_URL || 'https://api-r.yeee.kz/api';
    const serverUrl = baseUrl.replace(/\/api\/?$/, '');
    return `${serverUrl}${url.startsWith('/') ? '' : '/'}${url}`;
  };

  const getAllImages = (item) => {
    if (!item) return [];
    if (item.imageUrls && item.imageUrls.length > 0) {
      return item.imageUrls.map(getFullUrl);
    }
    if (item.imageUrl) return [getFullUrl(item.imageUrl)];
    return [];
  };

  const getCoverImage = (item) => {
    if (item.imageUrls && item.imageUrls.length > 0) {
      return getFullUrl(item.imageUrls[0]);
    }
    if (item.imageUrl) return getFullUrl(item.imageUrl);
    return null;
  };

  const images = getAllImages(selectedItem);

  const handleNext = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const handlePrev = useCallback(() => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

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
          <Badge variant="default" size="sm" w="fit-content">
            Категория
          </Badge>
          <Title order={1} style={{ letterSpacing: '-0.02em' }}>
            {currentMeta.title}
          </Title>
          <Text c="dimmed" size="md" maw={560}>
            {currentMeta.desc}
          </Text>
        </Stack>
      </Container>

      {error && (
        <Container size="lg" mb="lg">
          <Alert
            icon={<IconPhotoOff size={16} stroke={1.5} />}
            title="Ошибка загрузки"
            color="red"
            variant="light"
          >
            {error}
          </Alert>
        </Container>
      )}

      <Container size="lg">
        {loading ? (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} height={300} radius="sm" />
            ))}
          </SimpleGrid>
        ) : items.length > 0 ? (
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {items.map((item) => {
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
                    <Image
                      src={coverImage}
                      h={240}
                      alt={item.title}
                      fallbackSrc="https://placehold.co/600x400?text=No+Image"
                    />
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
                      {item.description || 'Описание отсутствует'}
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
              Работы пока не добавлены
            </Title>
            <Text c="dimmed" size="sm" mt="xs" maw={400}>
              В данной категории еще нет загруженных проектов.
            </Text>
            <Button mt="lg" variant="default" onClick={() => navigate('/portfolio')}>
              Смотреть все работы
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
                {selectedItem.description && (
                  <Text size="sm" c="gray.4">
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
                flexGrow: 1,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: '0 16px',
              }}
            >
              {images.length > 1 && (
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

              <Image
                src={images[currentImageIndex]}
                alt={selectedItem.title}
                fallbackSrc="https://placehold.co/800x600?text=Error"
                style={{
                  maxHeight: '78vh',
                  maxWidth: '100%',
                  objectFit: 'contain',
                }}
              />

              {images.length > 1 && (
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

            {images.length > 1 && (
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
                  {images.map((imgUrl, idx) => (
                    <Image
                      key={idx}
                      src={imgUrl}
                      w={56}
                      h={56}
                      radius="sm"
                      onClick={() => setCurrentImageIndex(idx)}
                      style={{
                        objectFit: 'cover',
                        cursor: 'pointer',
                        border:
                          currentImageIndex === idx
                            ? '2px solid #ffffff'
                            : '2px solid transparent',
                        opacity: currentImageIndex === idx ? 1 : 0.45,
                      }}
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
