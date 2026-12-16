import { useState } from 'react';
import {
  Accordion,
  ActionIcon,
  Affix,
  Anchor,
  Badge,
  Box,
  Button,
  Card,
  Checkbox,
  Container,
  Divider,
  Grid,
  Group,
  Paper,
  Select,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Textarea,
  TextInput,
  Title,
  Transition,
  rem,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import { useWindowScroll } from '@mantine/hooks';
import { useNavigate } from 'react-router-dom';
import {
  IconArrowRight,
  IconArrowUp,
  IconArrowUpRight,
  IconBrandInstagram,
  IconBrandTiktok,
  IconBrandWhatsapp,
  IconBulb,
  IconCube,
  IconMoon,
  IconPhone,
  IconPhoto,
  IconSun,
  IconTags,
  IconTools,
  IconTypography,
} from '@tabler/icons-react';

import {
  CATEGORIES,
  FAQ_ITEMS,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  PROCESS_STEPS,
  STATS,
  TIKTOK_URL,
  WORK_VIDEOS,
  buildWhatsAppUrl,
} from '../data/catalog.js';
import classes from './Storefront.module.css';

const CATEGORY_ICONS = {
  banners: IconPhoto,
  lightboxes: IconBulb,
  signboards: IconTypography,
  '3d-figures': IconCube,
  'metal-frames': IconTools,
  'pos-materials': IconTags,
};

export default function Home() {
  const navigate = useNavigate();
  const [scroll, scrollTo] = useWindowScroll();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  });

  const toggleColorScheme = () => {
    setColorScheme(computedColorScheme === 'dark' ? 'light' : 'dark');
  };

  // WhatsApp Quote Builder state
  const [quoteType, setQuoteType] = useState('Вывески');
  const [quoteSize, setQuoteSize] = useState('');
  const [needMount, setNeedMount] = useState(true);
  const [needDesign, setNeedDesign] = useState(false);
  const [quoteNote, setQuoteNote] = useState('');

  // Contact WhatsApp form state
  const [contactName, setContactName] = useState('');
  const [contactService, setContactService] = useState('Вывески');
  const [contactComment, setContactComment] = useState('');

  const handleOpenQuoteWhatsApp = (e) => {
    e.preventDefault();
    const parts = [
      'Здравствуйте! Хочу узнать цену в Royal Banners.',
      `Направление: ${quoteType}`,
    ];
    if (quoteSize.trim()) parts.push(`Размеры / количество: ${quoteSize.trim()}`);
    const extras = [];
    if (needMount) extras.push('нужен монтаж');
    if (needDesign) extras.push('нужен дизайн-макет');
    if (extras.length > 0) parts.push(`Дополнительно: ${extras.join(', ')}`);
    if (quoteNote.trim()) parts.push(`Комментарий: ${quoteNote.trim()}`);

    window.open(buildWhatsAppUrl(parts.join('\n')), '_blank', 'noopener,noreferrer');
  };

  const handleOpenContactWhatsApp = (e) => {
    e.preventDefault();
    const parts = ['Здравствуйте! Пишу с сайта Royal Banners.'];
    if (contactName.trim()) parts.push(`Имя: ${contactName.trim()}`);
    if (contactService) parts.push(`Интересует: ${contactService}`);
    if (contactComment.trim()) parts.push(`Детали: ${contactComment.trim()}`);

    window.open(buildWhatsAppUrl(parts.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <Box bg="var(--mantine-color-body)" mih="100vh">
      <Affix position={{ bottom: rem(20), right: rem(20) }} zIndex={50}>
        <Transition transition="slide-up" mounted={scroll.y > 400}>
          {(transitionStyles) => (
            <ActionIcon
              style={transitionStyles}
              variant="default"
              size="lg"
              aria-label="Наверх"
              onClick={() => scrollTo({ y: 0 })}
            >
              <IconArrowUp size={18} stroke={1.5} />
            </ActionIcon>
          )}
        </Transition>
      </Affix>

      {/* Header */}
      <Box component="header" className={classes.header}>
        <Container size="lg" h={64}>
          <Group justify="space-between" align="center" h="100%" wrap="nowrap">
            <Group
              gap="xs"
              style={{ cursor: 'pointer' }}
              onClick={() => scrollTo({ y: 0 })}
            >
              <Box className={classes.brandMark}>
                <img src="/assets/logo.svg" alt="Royal Banners" />
              </Box>
              <Text
                fw={600}
                size="sm"
                className={classes.brandHeading}
                style={{ letterSpacing: '-0.01em' }}
              >
                Royal Banners
              </Text>
            </Group>

            <Group gap="lg" visibleFrom="md">
              <a href="#catalog" className={classes.navLink}>
                Каталог
              </a>
              <a href="#videos" className={classes.navLink}>
                Видео работ
              </a>
              <a href="#quote" className={classes.navLink}>
                Узнать цену
              </a>
              <a
                href="/portfolio"
                className={classes.navLink}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/portfolio');
                }}
              >
                Все работы
              </a>
              <a href="#contacts" className={classes.navLink}>
                Контакты
              </a>
            </Group>

            <Group gap="xs" wrap="nowrap">
              <Anchor
                href={PHONE_HREF}
                c="var(--mantine-color-text)"
                fw={500}
                size="sm"
                underline="never"
                visibleFrom="sm"
                className={classes.mono}
              >
                {PHONE_DISPLAY}
              </Anchor>
              <Button
                component="a"
                href={buildWhatsAppUrl('Здравствуйте! Хочу уточнить цену на наружную рекламу.')}
                target="_blank"
                rel="noreferrer"
                size="xs"
                className={classes.primaryCta}
                leftSection={<IconBrandWhatsapp size={15} stroke={1.5} />}
              >
                WhatsApp
              </Button>
              <ActionIcon
                variant="default"
                size="md"
                onClick={toggleColorScheme}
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

      {/* Hero */}
      <Container size="lg" py={{ base: 56, md: 92 }}>
        <Grid gutter={{ base: 32, md: 48 }} align="end">
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Stack gap="lg">
              <Group gap="xs">
                <Badge variant="default" size="sm">
                  Алматы
                </Badge>
                <Text size="xs" c="dimmed">
                  Собственное производство наружной рекламы
                </Text>
              </Group>

              <Title
                order={1}
                className={classes.brandHeading}
                style={{
                  fontSize: 'clamp(34px, 5vw, 56px)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.08,
                }}
              >
                Вывески, лайтбоксы и баннеры под ключ
              </Title>

              <Text size="lg" c="dimmed" maw={600} lh={1.6}>
                Проектируем, изготавливаем в собственном цеху и монтируем
                наружную рекламу в Алматы. Бесплатный выезд на замер, расчет
                стоимости в WhatsApp и гарантия 12 месяцев.
              </Text>

              <Group gap="sm" mt="xs">
                <Button
                  component="a"
                  href={buildWhatsAppUrl(
                    'Здравствуйте! Хочу узнать цену на изготовление наружной рекламы.'
                  )}
                  target="_blank"
                  rel="noreferrer"
                  size="md"
                  className={classes.primaryCta}
                  leftSection={<IconBrandWhatsapp size={18} stroke={1.5} />}
                >
                  Узнать цену в WhatsApp
                </Button>
                <Button
                  size="md"
                  variant="default"
                  onClick={() =>
                    document
                      .getElementById('videos')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  rightSection={<IconArrowRight size={16} stroke={1.5} />}
                >
                  Видео наших работ
                </Button>
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper p="lg" className={classes.brandBanner}>
              <Stack gap="sm">
                <Text size="xs" c="gray.4" fw={500}>
                  Расчет цены и консультация
                </Text>
                <Anchor
                  href={PHONE_HREF}
                  fw={600}
                  size="lg"
                  c="white"
                  underline="never"
                  className={classes.mono}
                >
                  {PHONE_DISPLAY}
                </Anchor>
                <Divider color="rgba(255,255,255,0.16)" />
                <Group justify="space-between">
                  <Text size="xs" c="gray.4">
                    Прайс и смета
                  </Text>
                  <Text size="xs" fw={500} c="white">
                    По запросу в WhatsApp
                  </Text>
                </Group>
                <Group justify="space-between">
                  <Text size="xs" c="gray.4">
                    TikTok
                  </Text>
                  <Anchor
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noreferrer"
                    size="xs"
                    c="white"
                  >
                    @royal.banners
                  </Anchor>
                </Group>
                <Group justify="space-between">
                  <Text size="xs" c="gray.4">
                    Instagram
                  </Text>
                  <Anchor
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    size="xs"
                    c="white"
                  >
                    @royal.banners.almaty
                  </Anchor>
                </Group>
              </Stack>
            </Paper>
          </Grid.Col>
        </Grid>
      </Container>

      {/* Metrics Strip */}
      <Box className={`${classes.section} ${classes.subtleSurface}`}>
        <Container size="lg">
          <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="lg">
            {STATS.map((stat, idx) => (
              <Box key={idx} className={classes.metricCell}>
                <Text
                  fw={600}
                  className={`${classes.mono} ${classes.brandHeading}`}
                  style={{
                    fontSize: 'clamp(22px, 2.8vw, 30px)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                  }}
                >
                  {stat.count}
                </Text>
                <Text size="sm" c="dimmed" mt={6}>
                  {stat.text}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Catalog */}
      <Box id="catalog" className={classes.section} py={{ base: 56, md: 80 }}>
        <Container size="lg">
          <Group justify="space-between" align="flex-end" mb="xl" wrap="wrap">
            <Stack gap={4}>
              <Title
                order={2}
                className={classes.brandHeading}
                style={{ letterSpacing: '-0.02em' }}
              >
                Направления производства
              </Title>
              <Text size="sm" c="dimmed">
                Изготавливаем рекламные конструкции любой сложности под ваш фасад
              </Text>
            </Stack>
            <Button
              variant="subtle"
              color="gray"
              size="sm"
              rightSection={<IconArrowRight size={15} stroke={1.5} />}
              onClick={() => navigate('/portfolio')}
            >
              Все видео работ
            </Button>
          </Group>

          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || IconPhoto;
              return (
                <Card
                  key={cat.id}
                  p="lg"
                  className={classes.categoryCard}
                  onClick={() => navigate(`/category/${cat.id}`)}
                >
                  <Group justify="space-between" align="center" mb="md">
                    <Icon
                      size={20}
                      stroke={1.5}
                      className={classes.brandHeading}
                    />
                    <Group gap="xs">
                      <Badge variant="default" size="xs">
                        {cat.leadTime}
                      </Badge>
                      <IconArrowUpRight
                        size={16}
                        stroke={1.5}
                        color="var(--mantine-color-dimmed)"
                      />
                    </Group>
                  </Group>
                  <Title order={3} mb={6} className={classes.brandHeading}>
                    {cat.title}
                  </Title>
                  <Text size="sm" c="dimmed" lh={1.55}>
                    {cat.shortDesc}
                  </Text>
                </Card>
              );
            })}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Video Showcase from TikTok */}
      <Box
        id="videos"
        className={`${classes.section} ${classes.subtleSurface}`}
        py={{ base: 56, md: 80 }}
      >
        <Container size="lg">
          <Group justify="space-between" align="flex-end" mb="xl" wrap="wrap">
            <Stack gap={4}>
              <Title
                order={2}
                className={classes.brandHeading}
                style={{ letterSpacing: '-0.02em' }}
              >
                Видео наших работ
              </Title>
              <Text size="sm" c="dimmed">
                Реальные объекты, производство в цеху и монтаж в Алматы из нашего
                TikTok
              </Text>
            </Stack>
            <Button
              component="a"
              href={TIKTOK_URL}
              target="_blank"
              rel="noreferrer"
              variant="default"
              size="sm"
              leftSection={<IconBrandTiktok size={16} stroke={1.5} />}
            >
              @royal.banners в TikTok
            </Button>
          </Group>

          <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing="md">
            {WORK_VIDEOS.map((video) => (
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
                  <Group justify="space-between" align="center" mb={6}>
                    <Badge variant="default" size="xs">
                      {video.categoryLabel}
                    </Badge>
                  </Group>
                  <Text fw={500} size="sm" className={classes.brandHeading}>
                    {video.title}
                  </Text>
                </Box>
              </Card>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Process */}
      <Box className={classes.section} py={{ base: 56, md: 80 }}>
        <Container size="lg">
          <Stack gap={4} mb="xl">
            <Title
              order={2}
              className={classes.brandHeading}
              style={{ letterSpacing: '-0.02em' }}
            >
              Этапы работы
            </Title>
            <Text size="sm" c="dimmed">
              Понятный процесс от запроса в WhatsApp до монтажа готовой
              конструкции
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
            {PROCESS_STEPS.map((item) => (
              <Paper key={item.step} p="lg" className={classes.subtleSurface}>
                <Text size="xs" c="dimmed" className={classes.mono} mb="sm">
                  Шаг {item.step}
                </Text>
                <Title order={4} mb={6} className={classes.brandHeading}>
                  {item.title}
                </Title>
                <Text size="sm" c="dimmed" lh={1.55}>
                  {item.desc}
                </Text>
              </Paper>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* WhatsApp Quote Builder & Services Directory */}
      <Box
        id="quote"
        className={`${classes.section} ${classes.subtleSurface}`}
        py={{ base: 56, md: 80 }}
      >
        <Container size="lg">
          <Grid gutter={{ base: 32, md: 40 }}>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Stack gap={4} mb="lg">
                <Title
                  order={2}
                  className={classes.brandHeading}
                  style={{ letterSpacing: '-0.02em' }}
                >
                  Расчет цены в WhatsApp
                </Title>
                <Text size="sm" c="dimmed">
                  Стоимость рассчитывается индивидуально под размеры и материал.
                  Укажите параметры — мы откроем готовое сообщение в WhatsApp.
                </Text>
              </Stack>

              <Paper p="lg" bg="var(--mantine-color-body)">
                <form onSubmit={handleOpenQuoteWhatsApp}>
                  <Stack gap="md">
                    <Select
                      label="Тип конструкции"
                      value={quoteType}
                      onChange={(val) => val && setQuoteType(val)}
                      data={CATEGORIES.map((c) => ({
                        value: c.title,
                        label: c.title,
                      }))}
                    />

                    <TextInput
                      label="Примерные размеры или количество"
                      placeholder="Например: 3 × 1 м или 2 вывески"
                      value={quoteSize}
                      onChange={(e) => setQuoteSize(e.currentTarget.value)}
                    />

                    <Stack gap="xs">
                      <Checkbox
                        label="Нужен выезд на замер и монтаж"
                        size="sm"
                        checked={needMount}
                        onChange={(e) => setNeedMount(e.currentTarget.checked)}
                      />
                      <Checkbox
                        label="Нужна разработка дизайн-макета"
                        size="sm"
                        checked={needDesign}
                        onChange={(e) => setNeedDesign(e.currentTarget.checked)}
                      />
                    </Stack>

                    <Textarea
                      label="Комментарий"
                      placeholder="Подсветка, место установки, желаемые сроки"
                      minRows={2}
                      value={quoteNote}
                      onChange={(e) => setQuoteNote(e.currentTarget.value)}
                    />

                    <Button
                      type="submit"
                      fullWidth
                      size="md"
                      className={classes.primaryCta}
                      leftSection={<IconBrandWhatsapp size={18} stroke={1.5} />}
                    >
                      Уточнить цену в WhatsApp
                    </Button>
                  </Stack>
                </form>
              </Paper>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap={4} mb="lg">
                <Title
                  order={2}
                  className={classes.brandHeading}
                  style={{ letterSpacing: '-0.02em' }}
                >
                  Услуги и сроки
                </Title>
                <Text size="sm" c="dimmed">
                  Актуальные цены уточняйте у менеджера в WhatsApp — подберем
                  материалы под ваш бюджет.
                </Text>
              </Stack>

              <Paper bg="var(--mantine-color-body)" style={{ overflow: 'hidden' }}>
                <Table horizontalSpacing="md" verticalSpacing="sm">
                  <Table.Thead className={classes.tableHeader}>
                    <Table.Tr>
                      <Table.Th>Направление</Table.Th>
                      <Table.Th>Срок</Table.Th>
                      <Table.Th ta="right">Стоимость</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {CATEGORIES.map((cat) => (
                      <Table.Tr key={cat.id}>
                        <Table.Td>
                          <Text fw={500} size="sm" className={classes.brandHeading}>
                            {cat.title}
                          </Text>
                          <Text size="xs" c="dimmed" lineClamp={1}>
                            {cat.shortDesc}
                          </Text>
                        </Table.Td>
                        <Table.Td>
                          <Text size="xs" c="dimmed" className={classes.mono}>
                            {cat.leadTime}
                          </Text>
                        </Table.Td>
                        <Table.Td ta="right">
                          <Button
                            component="a"
                            href={buildWhatsAppUrl(
                              `Здравствуйте! Подскажите, пожалуйста, цену на: ${cat.title}.`
                            )}
                            target="_blank"
                            rel="noreferrer"
                            variant="default"
                            size="xs"
                            leftSection={<IconBrandWhatsapp size={14} stroke={1.5} />}
                          >
                            Узнать цену
                          </Button>
                        </Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Paper>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      {/* FAQ */}
      <Box className={classes.section} py={{ base: 56, md: 80 }}>
        <Container size="md">
          <Stack gap={4} mb="xl">
            <Title
              order={2}
              className={classes.brandHeading}
              style={{ letterSpacing: '-0.02em' }}
            >
              Частые вопросы
            </Title>
            <Text size="sm" c="dimmed">
              Сроки, замер, расчет стоимости и гарантия на конструкции
            </Text>
          </Stack>

          <Accordion variant="separated" radius="sm">
            {FAQ_ITEMS.map((item, idx) => (
              <Accordion.Item key={idx} value={`faq-${idx}`}>
                <Accordion.Control>
                  <Text fw={500} size="sm">
                    {item.q}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Text size="sm" c="dimmed" lh={1.6}>
                    {item.a}
                  </Text>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </Container>
      </Box>

      {/* Contacts */}
      <Box
        id="contacts"
        className={`${classes.section} ${classes.subtleSurface}`}
        py={{ base: 56, md: 80 }}
      >
        <Container size="lg">
          <Grid gutter={{ base: 32, md: 48 }}>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Stack gap="md">
                <Title
                  order={2}
                  className={classes.brandHeading}
                  style={{ letterSpacing: '-0.02em' }}
                >
                  Связаться с нами
                </Title>
                <Text size="sm" c="dimmed" lh={1.6}>
                  Напишите нам в WhatsApp или позвоните напрямую — ответим на
                  вопросы, рассчитаем стоимость и согласуем бесплатный выезд на
                  замер в Алматы.
                </Text>

                <Stack gap="xs" mt="xs">
                  <Anchor
                    href={PHONE_HREF}
                    fw={600}
                    size="xl"
                    className={`${classes.mono} ${classes.brandHeading}`}
                    underline="never"
                  >
                    {PHONE_DISPLAY}
                  </Anchor>
                  <Text size="xs" c="dimmed">
                    Алматы · Пн–Сб, 09:00 – 19:00
                  </Text>
                </Stack>

                <Group gap="xs" mt="xs" wrap="wrap">
                  <Button
                    component="a"
                    href={buildWhatsAppUrl('Здравствуйте! Хочу обсудить заказ в Royal Banners.')}
                    target="_blank"
                    rel="noreferrer"
                    className={classes.primaryCta}
                    size="sm"
                    leftSection={<IconBrandWhatsapp size={16} stroke={1.5} />}
                  >
                    Написать в WhatsApp
                  </Button>
                  <Button
                    component="a"
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noreferrer"
                    variant="default"
                    size="sm"
                    leftSection={<IconBrandTiktok size={16} stroke={1.5} />}
                  >
                    TikTok
                  </Button>
                  <Button
                    component="a"
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    variant="default"
                    size="sm"
                    leftSection={<IconBrandInstagram size={16} stroke={1.5} />}
                  >
                    Instagram
                  </Button>
                </Group>
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 7 }}>
              <Paper p="lg" bg="var(--mantine-color-body)">
                <form onSubmit={handleOpenContactWhatsApp}>
                  <Stack gap="md">
                    <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                      <TextInput
                        label="Ваше имя"
                        placeholder="Как к вам обращаться"
                        value={contactName}
                        onChange={(e) => setContactName(e.currentTarget.value)}
                      />
                      <Select
                        label="Что вас интересует"
                        value={contactService}
                        onChange={(val) => val && setContactService(val)}
                        data={[
                          ...CATEGORIES.map((c) => c.title),
                          'Другое',
                        ]}
                      />
                    </SimpleGrid>

                    <Textarea
                      label="Комментарий к задаче"
                      placeholder="Размеры, адрес объекта, пожелания по срокам"
                      minRows={3}
                      value={contactComment}
                      onChange={(e) => setContactComment(e.currentTarget.value)}
                    />

                    <Group justify="space-between" align="center" wrap="wrap">
                      <Group gap={6}>
                        <IconPhone size={15} stroke={1.5} color="var(--mantine-color-dimmed)" />
                        <Text size="xs" c="dimmed">
                          Заявка откроется в WhatsApp на {PHONE_DISPLAY}
                        </Text>
                      </Group>
                      <Button
                        type="submit"
                        className={classes.primaryCta}
                        leftSection={<IconBrandWhatsapp size={16} stroke={1.5} />}
                      >
                        Отправить в WhatsApp
                      </Button>
                    </Group>
                  </Stack>
                </form>
              </Paper>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box component="footer" className={classes.section} py="xl">
        <Container size="lg">
          <Group justify="space-between" align="center" wrap="wrap" gap="md">
            <Group gap="xs">
              <Box className={classes.brandMark}>
                <img src="/assets/logo.svg" alt="Royal Banners" />
              </Box>
              <Text size="sm" fw={500} className={classes.brandHeading}>
                Royal Banners
              </Text>
              <Text size="xs" c="dimmed">
                © {new Date().getFullYear()} Алматы
              </Text>
            </Group>

            <Group gap="lg">
              <Anchor
                href={TIKTOK_URL}
                target="_blank"
                rel="noreferrer"
                size="xs"
                c="dimmed"
              >
                TikTok
              </Anchor>
              <Anchor
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                size="xs"
                c="dimmed"
              >
                Instagram
              </Anchor>
              <Anchor
                href={buildWhatsAppUrl('Здравствуйте! Хочу узнать цену в Royal Banners.')}
                target="_blank"
                rel="noreferrer"
                size="xs"
                c="dimmed"
              >
                WhatsApp
              </Anchor>
            </Group>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}
