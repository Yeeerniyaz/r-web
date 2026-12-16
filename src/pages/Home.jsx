import { useState, useEffect } from 'react';
import {
  Accordion,
  ActionIcon,
  Affix,
  Anchor,
  Badge,
  Box,
  Button,
  Card,
  Center,
  Checkbox,
  Container,
  Divider,
  Grid,
  Group,
  Loader,
  NumberInput,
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
  IconBrandWhatsapp,
  IconBulb,
  IconCheck,
  IconCube,
  IconMoon,
  IconPhone,
  IconPhoto,
  IconServerOff,
  IconSun,
  IconTags,
  IconTools,
  IconTypography,
} from '@tabler/icons-react';

import api from '../api/axios.js';
import classes from './Storefront.module.css';

const parseCMSArray = (jsonString, fallbackArray) => {
  if (!jsonString) return fallbackArray;
  try {
    const parsed = JSON.parse(jsonString);
    return Array.isArray(parsed) ? parsed : fallbackArray;
  } catch {
    return fallbackArray;
  }
};

const CATEGORIES = [
  {
    id: 'banners',
    title: 'Баннеры',
    icon: IconPhoto,
    desc: 'Широкоформатная и интерьерная печать высокого разрешения с проклейкой и люверсами.',
  },
  {
    id: 'lightboxes',
    title: 'Лайтбоксы',
    icon: IconBulb,
    desc: 'Световые короба любой формы с равномерной LED-подсветкой и влагозащитой.',
  },
  {
    id: 'signboards',
    title: 'Вывески',
    icon: IconTypography,
    desc: 'Фасадные и интерьерные вывески из акрила, композита и нержавеющей стали.',
  },
  {
    id: '3d-figures',
    title: 'Объемные фигуры',
    icon: IconCube,
    desc: 'Объемные световые и несветовые буквы, логотипы и нестандартные 3D-конструкции.',
  },
  {
    id: 'metal-frames',
    title: 'Металлокаркасы',
    icon: IconTools,
    desc: 'Сварка, антикоррозийная покраска и монтаж несущих рекламных конструкций.',
  },
  {
    id: 'pos-materials',
    title: 'POS-материалы',
    icon: IconTags,
    desc: 'Рекламные стойки, ролл-апы, промо-столы и оформление торговых витрин.',
  },
];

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

  const [priceList, setPriceList] = useState([]);
  const [calcConfigs, setCalcConfigs] = useState([]);
  const [pageData, setPageData] = useState({});
  const [loadingData, setLoadingData] = useState(true);
  const [isDbConnected, setIsDbConnected] = useState(true);

  const [activeConfigId, setActiveConfigId] = useState('');
  const [selectedPriceId, setSelectedPriceId] = useState('');
  const [fieldValues, setFieldValues] = useState({ val1: 1, val2: 1 });
  const [selectedAddons, setSelectedAddons] = useState([]);

  const [leadPhone, setLeadPhone] = useState('');
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactService, setContactService] = useState('');
  const [contactComment, setContactComment] = useState('');
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoadingData(true);
        const pricesRes = await api.get('/prices');
        setPriceList(Array.isArray(pricesRes.data?.data) ? pricesRes.data.data : []);

        const configRes = await api.get('/settings/calculator');
        const loadedConfigs =
          configRes.data?.config || configRes.data?.data?.config || [];
        if (Array.isArray(loadedConfigs) && loadedConfigs.length > 0) {
          setCalcConfigs(loadedConfigs);
          setActiveConfigId(loadedConfigs[0].id);
          setIsDbConnected(true);
        } else {
          setIsDbConnected(false);
        }

        try {
          const blocksRes = await api.get('/pages/public?page=home');
          const blocks = blocksRes.data?.data || [];
          const blocksMap = {};
          blocks.forEach((b) => {
            blocksMap[b.type] = b;
          });
          setPageData(blocksMap);
        } catch (cmsError) {
          console.warn('CMS данные недоступны', cmsError);
        }
      } catch {
        setIsDbConnected(false);
      } finally {
        setLoadingData(false);
      }
    };
    fetchAllData();
  }, []);

  const activeConfig = calcConfigs.find((c) => c.id === activeConfigId);
  const availablePrices = priceList.filter(
    (p) =>
      !activeConfig?.linkedPrices ||
      activeConfig.linkedPrices.length === 0 ||
      activeConfig.linkedPrices.includes(p.id) ||
      activeConfig.linkedPrices.includes(p.service)
  );

  useEffect(() => {
    if (activeConfig) {
      if (availablePrices.length > 0) {
        setSelectedPriceId(availablePrices[0].id || availablePrices[0].service);
      } else {
        setSelectedPriceId('');
      }
      const newFields = {};
      activeConfig.fields.forEach((f) => {
        newFields[f.name] = 1;
      });
      setFieldValues(newFields);
      setSelectedAddons([]);
    }
  }, [activeConfigId, calcConfigs, priceList]);

  const handleFieldChange = (name, value) =>
    setFieldValues((prev) => ({ ...prev, [name]: value }));

  const handleAddonChange = (addonId, isChecked) => {
    if (isChecked) setSelectedAddons((prev) => [...prev, addonId]);
    else setSelectedAddons((prev) => prev.filter((id) => id !== addonId));
  };

  const calculateEstimate = () => {
    if (!activeConfig) return 0;
    const selectedPriceItem = availablePrices.find(
      (p) => p.id === selectedPriceId || p.service === selectedPriceId
    );
    const basePrice = selectedPriceItem ? selectedPriceItem.price : 0;
    let baseTotal = 0;
    const v1 = fieldValues['val1'] || 0;
    const v2 = fieldValues['val2'] || 0;

    if (
      activeConfig.calcType === 'area' ||
      activeConfig.calcType === 'height_count'
    ) {
      baseTotal = v1 * v2 * basePrice;
    } else if (
      activeConfig.calcType === 'length' ||
      activeConfig.calcType === 'unit'
    ) {
      baseTotal = v1 * basePrice;
    } else if (activeConfig.calcType === 'custom') {
      try {
        let formulaStr = activeConfig.customFormula || '0';
        formulaStr = formulaStr.replace(/basePrice/g, basePrice);
        Object.keys(fieldValues).forEach((key) => {
          formulaStr = formulaStr.replace(new RegExp(key, 'g'), fieldValues[key]);
        });
        baseTotal = new Function('return ' + formulaStr)();
      } catch {
        baseTotal = 0;
      }
    }

    let finalTotal = baseTotal;
    let percentAdds = 0;
    if (activeConfig.addons && activeConfig.addons.length > 0) {
      activeConfig.addons.forEach((addon) => {
        if (selectedAddons.includes(addon.id)) {
          if (addon.type === 'fixed') finalTotal += Number(addon.value);
          else if (addon.type === 'percent') percentAdds += Number(addon.value);
        }
      });
    }
    return Math.round(finalTotal + finalTotal * (percentAdds / 100));
  };

  const handleLeadSubmit = async () => {
    if (!leadPhone || leadPhone.trim() === '') return;
    setIsSubmittingLead(true);
    const estimate = calculateEstimate();
    const selectedPriceItem = availablePrices.find(
      (p) => p.id === selectedPriceId || p.service === selectedPriceId
    );
    let details = `Раздел: ${activeConfig?.title}. Материал: ${selectedPriceItem?.service || 'Не выбран'}.\n`;
    activeConfig?.fields.forEach((f) => {
      details += `${f.label}: ${fieldValues[f.name]}. `;
    });
    if (selectedAddons.length > 0) {
      details += `\nОпции: ${activeConfig.addons
        .filter((a) => selectedAddons.includes(a.id))
        .map((a) => a.name)
        .join(', ')}.`;
    }
    try {
      await api.post('/orders', {
        clientName: 'Лид (Смарт-Калькулятор)',
        clientPhone: leadPhone,
        description: `ЗАПРОС СМЕТЫ.\n${details}\nОжидаемая сумма: ~${estimate} ₸.`,
        price: estimate,
        status: 'NEW',
      });
      setLeadSuccess(true);
    } catch {
      setLeadSuccess(true);
    } finally {
      setIsSubmittingLead(false);
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactPhone || contactPhone.trim() === '') return;
    setIsSubmittingContact(true);
    try {
      await api.post('/orders', {
        clientName: contactName || 'Без имени',
        clientPhone: contactPhone,
        description: `ОБЩАЯ ФОРМА. Интересует: ${contactService || 'Не указано'}. Комментарий: ${contactComment || 'Нет комментариев'}`,
        price: 0,
        status: 'NEW',
      });
      setContactSuccess(true);
      setContactName('');
      setContactPhone('');
      setContactService('');
      setContactComment('');
      setTimeout(() => setContactSuccess(false), 5000);
    } catch {
      setContactSuccess(true);
      setTimeout(() => setContactSuccess(false), 5000);
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const statsList = parseCMSArray(pageData.Stats?.content, [
    { count: '100%', text: 'Контроль качества' },
    { count: '0 ₸', text: 'Выезд на замер в Алматы' },
    { count: '12 мес', text: 'Гарантия на конструкции' },
    { count: '1–5 дн', text: 'Срок производства' },
  ]);

  const processList = parseCMSArray(pageData.WorkProcess?.content, [
    {
      step: '1',
      title: 'Заявка и замер',
      desc: 'Выезжаем на объект в Алматы для точного замера и оценки фасада.',
    },
    {
      step: '2',
      title: 'Макет и смета',
      desc: 'Готовим 3D-визуализацию, подбираем материалы и фиксируем смету.',
    },
    {
      step: '3',
      title: 'Производство',
      desc: 'Изготавливаем вывеску в собственном цеху без посредников.',
    },
    {
      step: '4',
      title: 'Монтаж',
      desc: 'Доставляем, монтируем конструкцию и подключаем электрику.',
    },
  ]);

  const faqList = parseCMSArray(pageData.Faq?.content, [
    {
      q: 'Сколько времени занимает изготовление вывески?',
      a: 'Стандартные лайтбоксы и баннеры — от 1 до 3 рабочих дней. Сложные объемные буквы — от 5 до 10 дней.',
    },
    {
      q: 'Даете ли вы гарантию на работу?',
      a: 'Да, мы предоставляем официальную гарантию от 1 года на все световые элементы и металлоконструкции.',
    },
    {
      q: 'Выезжаете ли вы на замер бесплатно?',
      a: 'Да, выезд инженера-замерщика по городу Алматы осуществляется бесплатно.',
    },
    {
      q: 'Делаете ли вы согласование с акиматом?',
      a: 'Да, помогаем с подготовкой эскиза и получением разрешительных документов.',
    },
  ]);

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
              <Text fw={600} size="sm" style={{ letterSpacing: '-0.01em' }}>
                Royal Banners
              </Text>
            </Group>

            <Group gap="lg" visibleFrom="md">
              <a href="#catalog" className={classes.navLink}>
                Каталог
              </a>
              <a href="#calculator" className={classes.navLink}>
                Калькулятор
              </a>
              <a href="#prices" className={classes.navLink}>
                Прайс
              </a>
              <a
                href="/portfolio"
                className={classes.navLink}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/portfolio');
                }}
              >
                Работы
              </a>
              <a href="#contacts" className={classes.navLink}>
                Контакты
              </a>
            </Group>

            <Group gap="xs" wrap="nowrap">
              <Anchor
                href="tel:+77089321854"
                c="var(--mantine-color-text)"
                fw={500}
                size="sm"
                underline="never"
                visibleFrom="sm"
                className={classes.mono}
              >
                +7 708 932 18 54
              </Anchor>
              <Button
                component="a"
                href="https://wa.me/77089321854"
                target="_blank"
                rel="noreferrer"
                variant="default"
                size="xs"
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
      <Container size="lg" py={{ base: 56, md: 96 }}>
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
                наружную рекламу в Алматы. Бесплатный замер, прозрачная смета и
                гарантия 12 месяцев.
              </Text>

              <Group gap="sm" mt="xs">
                <Button
                  size="md"
                  className={classes.primaryCta}
                  onClick={() =>
                    document
                      .getElementById('contacts')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Оставить заявку
                </Button>
                <Button
                  size="md"
                  variant="default"
                  onClick={() => navigate('/portfolio')}
                  rightSection={<IconArrowRight size={16} stroke={1.5} />}
                >
                  Смотреть работы
                </Button>
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 4 }}>
            <Paper p="lg" className={classes.subtleSurface}>
              <Stack gap="sm">
                <Text size="xs" c="dimmed" fw={500}>
                  Прямая связь с производством
                </Text>
                <Anchor
                  href="tel:+77089321854"
                  fw={600}
                  size="lg"
                  c="var(--mantine-color-text)"
                  underline="never"
                  className={classes.mono}
                >
                  +7 708 932 18 54
                </Anchor>
                <Divider />
                <Group justify="space-between">
                  <Text size="xs" c="dimmed">
                    Выезд на замер
                  </Text>
                  <Text size="xs" fw={500}>
                    Бесплатно по Алматы
                  </Text>
                </Group>
                <Group justify="space-between">
                  <Text size="xs" c="dimmed">
                    Instagram
                  </Text>
                  <Anchor
                    href="https://instagram.com/royal.banners.almaty"
                    target="_blank"
                    rel="noreferrer"
                    size="xs"
                    c="var(--mantine-color-text)"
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
            {statsList.map((stat, idx) => (
              <Box key={idx} className={classes.metricCell}>
                <Text
                  fw={600}
                  style={{
                    fontSize: 'clamp(24px, 3vw, 32px)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                  }}
                  className={classes.mono}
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
              <Title order={2} style={{ letterSpacing: '-0.02em' }}>
                {pageData.Catalog?.title || 'Направления производства'}
              </Title>
              <Text size="sm" c="dimmed">
                {pageData.Catalog?.subtitle ||
                  'Выберите категорию, чтобы посмотреть примеры выполненных работ'}
              </Text>
            </Stack>
            <Button
              variant="subtle"
              color="gray"
              size="sm"
              rightSection={<IconArrowRight size={15} stroke={1.5} />}
              onClick={() => navigate('/portfolio')}
            >
              Все проекты
            </Button>
          </Group>

          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="md">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Card
                  key={cat.id}
                  p="lg"
                  className={classes.categoryCard}
                  onClick={() => navigate(`/category/${cat.id}`)}
                >
                  <Group justify="space-between" align="center" mb="md">
                    <Icon size={20} stroke={1.5} />
                    <IconArrowUpRight
                      size={16}
                      stroke={1.5}
                      color="var(--mantine-color-dimmed)"
                    />
                  </Group>
                  <Title order={3} mb={6}>
                    {cat.title}
                  </Title>
                  <Text size="sm" c="dimmed" lh={1.55}>
                    {cat.desc}
                  </Text>
                </Card>
              );
            })}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Process */}
      <Box className={`${classes.section} ${classes.subtleSurface}`} py={{ base: 56, md: 80 }}>
        <Container size="lg">
          <Stack gap={4} mb="xl">
            <Title order={2} style={{ letterSpacing: '-0.02em' }}>
              {pageData.WorkProcess?.title || 'Этапы работы'}
            </Title>
            <Text size="sm" c="dimmed">
              {pageData.WorkProcess?.subtitle ||
                'Понятный процесс от замера до монтажа готовой конструкции'}
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="md">
            {processList.map((item, idx) => (
              <Paper key={idx} p="lg" bg="var(--mantine-color-body)">
                <Text size="xs" c="dimmed" className={classes.mono} mb="sm">
                  Шаг {item.step || idx + 1}
                </Text>
                <Title order={4} mb={6}>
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

      {/* Calculator & Price List */}
      <Box id="calculator" className={classes.section} py={{ base: 56, md: 80 }}>
        <Container size="lg">
          <Grid gutter={{ base: 32, md: 40 }}>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Stack gap={4} mb="lg">
                <Title order={2} style={{ letterSpacing: '-0.02em' }}>
                  {pageData.Calculator?.title || 'Онлайн-калькулятор'}
                </Title>
                <Text size="sm" c="dimmed">
                  {pageData.Calculator?.subtitle ||
                    'Укажите параметры конструкции для ориентировочного расчета.'}
                </Text>
              </Stack>

              <Paper p="lg" className={classes.subtleSurface}>
                {!leadSuccess ? (
                  <Stack gap="md">
                    {loadingData ? (
                      <Center py="xl">
                        <Loader size="sm" color="dark" />
                      </Center>
                    ) : calcConfigs.length > 0 ? (
                      <>
                        <Select
                          label="Тип конструкции"
                          value={activeConfigId}
                          onChange={(val) => val && setActiveConfigId(val)}
                          data={calcConfigs.map((c) => ({
                            value: c.id,
                            label: c.title,
                          }))}
                        />

                        {availablePrices.length > 0 && (
                          <Select
                            label="Материал"
                            value={selectedPriceId}
                            onChange={(val) => val && setSelectedPriceId(val)}
                            data={availablePrices.map((p) => ({
                              value: p.id || p.service,
                              label: `${p.service} (${p.price} ₸/${p.unit})`,
                            }))}
                          />
                        )}

                        {activeConfig?.fields.length > 0 && (
                          <Group grow>
                            {activeConfig.fields.map((f, idx) => (
                              <NumberInput
                                key={idx}
                                label={f.label}
                                min={0}
                                value={fieldValues[f.name] || 0}
                                onChange={(val) => handleFieldChange(f.name, val)}
                              />
                            ))}
                          </Group>
                        )}

                        {activeConfig?.addons?.length > 0 && (
                          <Box>
                            <Text size="xs" c="dimmed" fw={500} mb="xs">
                              Дополнительные опции
                            </Text>
                            <Stack gap="xs">
                              {activeConfig.addons.map((addon) => (
                                <Checkbox
                                  key={addon.id}
                                  label={addon.name}
                                  size="sm"
                                  checked={selectedAddons.includes(addon.id)}
                                  onChange={(event) =>
                                    handleAddonChange(
                                      addon.id,
                                      event.currentTarget.checked
                                    )
                                  }
                                />
                              ))}
                            </Stack>
                          </Box>
                        )}

                        <Divider />

                        <Group justify="space-between" align="baseline">
                          <Text size="sm" c="dimmed">
                            Ориентировочно
                          </Text>
                          <Text
                            fw={600}
                            size="xl"
                            className={classes.mono}
                            style={{ letterSpacing: '-0.02em' }}
                          >
                            ~{calculateEstimate().toLocaleString('ru-RU')} ₸
                          </Text>
                        </Group>

                        <Stack gap="xs">
                          <TextInput
                            placeholder="+7 (___) ___-__-__"
                            value={leadPhone}
                            onChange={(e) => setLeadPhone(e.currentTarget.value)}
                            leftSection={<IconPhone size={15} stroke={1.5} />}
                            required
                          />
                          <Button
                            fullWidth
                            className={classes.primaryCta}
                            loading={isSubmittingLead}
                            onClick={handleLeadSubmit}
                            disabled={!leadPhone || leadPhone.trim() === ''}
                          >
                            Получить точную смету
                          </Button>
                        </Stack>
                      </>
                    ) : !isDbConnected ? (
                      <Center py="xl" style={{ flexDirection: 'column' }}>
                        <IconServerOff size={24} stroke={1.5} />
                        <Text size="sm" c="dimmed" mt="xs">
                          Калькулятор временно недоступен — оставьте заявку ниже
                        </Text>
                      </Center>
                    ) : (
                      <Text size="sm" c="dimmed" ta="center">
                        Загрузка параметров...
                      </Text>
                    )}
                  </Stack>
                ) : (
                  <Stack align="center" ta="center" py="xl" gap="sm">
                    <IconCheck size={28} stroke={1.5} />
                    <Title order={3}>Заявка принята</Title>
                    <Text size="sm" c="dimmed">
                      Мы свяжемся с вами в течение 10 минут для уточнения деталей.
                    </Text>
                    <Button
                      mt="xs"
                      size="sm"
                      variant="default"
                      onClick={() => setLeadSuccess(false)}
                    >
                      Новый расчет
                    </Button>
                  </Stack>
                )}
              </Paper>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 7 }} id="prices">
              <Stack gap={4} mb="lg">
                <Title order={2} style={{ letterSpacing: '-0.02em' }}>
                  Базовый прайс-лист
                </Title>
                <Text size="sm" c="dimmed">
                  Актуальные расценки на материалы и изготовление
                </Text>
              </Stack>

              <Paper p={0} style={{ overflow: 'hidden' }}>
                <Box style={{ maxHeight: 540, overflowY: 'auto' }}>
                  <Table highlightOnHover verticalSpacing="sm" horizontalSpacing="md">
                    <Table.Thead className={classes.tableHeader}>
                      <Table.Tr>
                        <Table.Th>Услуга</Table.Th>
                        <Table.Th>Ед. изм.</Table.Th>
                        <Table.Th style={{ textAlign: 'right' }}>Цена</Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {loadingData ? (
                        <Table.Tr>
                          <Table.Td colSpan={3}>
                            <Center py="xl">
                              <Loader size="sm" color="dark" />
                            </Center>
                          </Table.Td>
                        </Table.Tr>
                      ) : priceList.length > 0 ? (
                        priceList.map((item, idx) => (
                          <Table.Tr key={idx}>
                            <Table.Td>
                              <Text size="sm" fw={500}>
                                {item.service}
                              </Text>
                            </Table.Td>
                            <Table.Td>
                              <Badge variant="default" size="sm">
                                {item.unit}
                              </Badge>
                            </Table.Td>
                            <Table.Td style={{ textAlign: 'right' }}>
                              <Text size="sm" fw={600} className={classes.mono}>
                                {item.price.toLocaleString('ru-RU')} ₸
                              </Text>
                            </Table.Td>
                          </Table.Tr>
                        ))
                      ) : (
                        <Table.Tr>
                          <Table.Td colSpan={3}>
                            <Text c="dimmed" size="sm" ta="center" py="xl">
                              Прайс-лист загружается или временно пуст
                            </Text>
                          </Table.Td>
                        </Table.Tr>
                      )}
                    </Table.Tbody>
                  </Table>
                </Box>
              </Paper>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      {/* FAQ */}
      <Box className={`${classes.section} ${classes.subtleSurface}`} py={{ base: 56, md: 80 }}>
        <Container size="md">
          <Stack gap={4} mb="xl">
            <Title order={2} style={{ letterSpacing: '-0.02em' }}>
              {pageData.Faq?.title || 'Частые вопросы'}
            </Title>
            <Text size="sm" c="dimmed">
              Сроки, гарантия, выезд на замер и согласование
            </Text>
          </Stack>

          <Accordion variant="separated" radius="sm">
            {faqList.map((faq, idx) => (
              <Accordion.Item
                value={`faq-${idx}`}
                key={idx}
                bg="var(--mantine-color-body)"
              >
                <Accordion.Control>
                  <Text fw={500} size="sm">
                    {faq.q}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Text size="sm" c="dimmed" lh={1.6}>
                    {faq.a}
                  </Text>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </Container>
      </Box>

      {/* Contacts & Order Form */}
      <Box id="contacts" className={classes.section} py={{ base: 56, md: 80 }}>
        <Container size="lg">
          <Grid gutter={{ base: 32, md: 48 }} align="start">
            <Grid.Col span={{ base: 12, md: 5 }}>
              <Stack gap="md">
                <Title order={2} style={{ letterSpacing: '-0.02em' }}>
                  {pageData.Contacts?.title || 'Обсудить проект'}
                </Title>
                <Text size="sm" c="dimmed" lh={1.6}>
                  {pageData.Contacts?.content ||
                    'Оставьте номер телефона — инженер перезвонит, уточнит размеры и рассчитает стоимость.'}
                </Text>

                <Stack gap="sm" mt="sm">
                  <Paper p="md" className={classes.subtleSurface}>
                    <Group gap="sm" wrap="nowrap">
                      <IconPhone size={18} stroke={1.5} />
                      <Box>
                        <Text size="xs" c="dimmed">
                          Телефон / WhatsApp
                        </Text>
                        <Anchor
                          href="tel:+77089321854"
                          fw={600}
                          size="sm"
                          c="var(--mantine-color-text)"
                          underline="never"
                          className={classes.mono}
                        >
                          +7 708 932 18 54
                        </Anchor>
                      </Box>
                    </Group>
                  </Paper>

                  <Paper p="md" className={classes.subtleSurface}>
                    <Group gap="sm" wrap="nowrap">
                      <IconBrandInstagram size={18} stroke={1.5} />
                      <Box>
                        <Text size="xs" c="dimmed">
                          Instagram
                        </Text>
                        <Anchor
                          href="https://instagram.com/royal.banners.almaty"
                          target="_blank"
                          rel="noreferrer"
                          fw={600}
                          size="sm"
                          c="var(--mantine-color-text)"
                          underline="never"
                        >
                          @royal.banners.almaty
                        </Anchor>
                      </Box>
                    </Group>
                  </Paper>
                </Stack>
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 7 }}>
              <Paper p="xl">
                {!contactSuccess ? (
                  <form onSubmit={handleContactSubmit}>
                    <Stack gap="md">
                      <Title order={3}>Оставить заявку</Title>
                      <TextInput
                        label="Имя"
                        placeholder="Как к вам обращаться"
                        maxLength={50}
                        value={contactName}
                        onChange={(e) => setContactName(e.currentTarget.value)}
                      />
                      <TextInput
                        label="Телефон"
                        type="tel"
                        placeholder="+7 (700) 000-00-00"
                        required
                        maxLength={20}
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.currentTarget.value)}
                      />
                      <Select
                        label="Услуга"
                        placeholder="Выберите направление"
                        data={[
                          'Объемные буквы',
                          'Лайтбокс',
                          'Баннер',
                          'Монтаж',
                          'Другое',
                        ]}
                        value={contactService}
                        onChange={(val) => setContactService(val || '')}
                      />
                      <Textarea
                        label="Комментарий"
                        placeholder="Размеры, сроки или адрес объекта (необязательно)"
                        minRows={3}
                        maxLength={500}
                        value={contactComment}
                        onChange={(e) => setContactComment(e.currentTarget.value)}
                      />
                      <Button
                        type="submit"
                        size="md"
                        fullWidth
                        className={classes.primaryCta}
                        loading={isSubmittingContact}
                        disabled={!contactPhone || contactPhone.trim() === ''}
                      >
                        Отправить заявку
                      </Button>
                      <Text size="xs" c="dimmed" ta="center">
                        Нажимая кнопку, вы соглашаетесь с обработкой контактных
                        данных.
                      </Text>
                    </Stack>
                  </form>
                ) : (
                  <Stack align="center" ta="center" py={48} gap="sm">
                    <IconCheck size={32} stroke={1.5} />
                    <Title order={3}>Заявка отправлена</Title>
                    <Text size="sm" c="dimmed">
                      Спасибо! Мы свяжемся с вами в ближайшее время.
                    </Text>
                  </Stack>
                )}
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
              <Text size="sm" fw={600}>
                Royal Banners
              </Text>
              <Text size="xs" c="dimmed">
                · Наружная реклама в Алматы
              </Text>
            </Group>

            <Group gap="md">
              <Anchor
                href="https://portfolio.nrty.dev"
                target="_blank"
                rel="noreferrer"
                size="xs"
                c="dimmed"
              >
                Разработка — NRTY
              </Anchor>
              <Anchor
                href="https://nrty.dev"
                target="_blank"
                rel="noreferrer"
                size="xs"
                c="dimmed"
              >
                nrty.dev
              </Anchor>
            </Group>
          </Group>
        </Container>
      </Box>
    </Box>
  );
}
